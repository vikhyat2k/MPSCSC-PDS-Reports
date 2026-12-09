const path = require('path');

/**
 * Escapes HTML special characters while preserving UTF-8 characters (including Hindi/Devanagari) and numbers.
 * @param {*} value
 * @returns {string}
 */
function escapeHtml(value) {
    if (value === null || value === undefined) return '';
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

/**
 * Neutralizes spreadsheet formula injection (CWE-1236) for untrusted text cells
 * while preserving numeric values, Dates, formula objects ({ formula }), dash placeholders (-/--),
 * and signed numeric/percentage display strings (e.g. "-3.10%", "+5.20%").
 * @param {*} value
 * @returns {*}
 */
function sanitizeSpreadsheetCell(value) {
    if (value === null || value === undefined) return value;
    if (typeof value === 'number' || typeof value === 'boolean' || value instanceof Date) return value;
    if (typeof value === 'object') return value;

    const str = String(value);
    if (!str) return str;

    // Leading tab, CR, or LF must always be neutralized before trimming checks
    if (/^[\t\r\n]/.test(str)) {
        return `'${str}`;
    }

    const trimmed = str.trim();
    // Preserve dash placeholders ('-', '--', '---')
    if (/^-+$/.test(trimmed)) return str;
    // Preserve pure signed integers, decimals, comma-grouped numbers, and percentages
    if (/^[+-]?(?:\d{1,3}(?:,\d{2,3})*|\d+)(?:\.\d+)?%?$/.test(trimmed)) return str;

    // Formula trigger character (=, +, -, @) after optional space / NBSP
    const leadingNormalized = str.replace(/^[ \u00A0]+/, '');
    if (/^[=+\-@]/.test(leadingNormalized)) {
        return `'${str}`;
    }

    return str;
}

/**
 * Formats and safely quotes a CSV cell, preventing formula injection and quote breakout.
 * @param {*} value
 * @returns {string}
 */
function sanitizeCsvCell(value) {
    const safe = sanitizeSpreadsheetCell(value === null || value === undefined ? '' : String(value));
    const str = safe === null || safe === undefined ? '' : String(safe);
    return `"${str.replace(/"/g, '""')}"`;
}

/**
 * Hardens Puppeteer Page instances used for HTML->PDF or Chart rendering.
 * Blocks local SSRF (localhost, 127.0.0.1, file://, metadata IPs) and arbitrary external calls,
 * while optionally permitting Google Fonts and Chart.js CDN.
 * @param {import('puppeteer').Page} page
 * @param {{ allowGoogleFonts?: boolean, allowScripts?: boolean, allowCdnJs?: boolean }} options
 */
async function configurePdfPageSecurity(page, options = {}) {
    const {
        allowGoogleFonts = false,
        allowScripts = false,
        allowCdnJs = false
    } = options;

    await page.setJavaScriptEnabled(Boolean(allowScripts));
    await page.setRequestInterception(true);

    page.on('request', (req) => {
        if (typeof req.isInterceptResolutionHandled === 'function' && req.isInterceptResolutionHandled()) {
            return;
        }
        const url = req.url() || '';
        if (url === 'about:blank' || url.startsWith('data:')) {
            return req.continue().catch(() => {});
        }
        if (allowGoogleFonts && (
            url.startsWith('https://fonts.googleapis.com/') ||
            url.startsWith('https://fonts.gstatic.com/')
        )) {
            return req.continue().catch(() => {});
        }
        if (allowCdnJs && url.startsWith('https://cdn.jsdelivr.net/npm/chart.js')) {
            return req.continue().catch(() => {});
        }
        return req.abort().catch(() => {});
    });
}

/**
 * Validates environment variable key names and rejects CR/LF/NUL injection in values.
 * @param {string} key
 * @param {*} value
 * @returns {string}
 */
function assertSafeEnvKeyValue(key, value) {
    if (typeof key !== 'string' || !/^[A-Z0-9_]{1,64}$/.test(key)) {
        const err = new Error(`Invalid environment variable key: ${String(key)}`);
        err.statusCode = 400;
        throw err;
    }
    const strVal = value === null || value === undefined ? '' : String(value);
    if (/[\r\n\0]/.test(strVal)) {
        const err = new Error(`Invalid characters detected for configuration key ${key}`);
        err.statusCode = 400;
        throw err;
    }
    return strVal;
}

/**
 * Allows only http:// or https:// URLs; returns sanitized href or empty string.
 * @param {*} url
 * @returns {string}
 */
function sanitizeHttpUrl(url) {
    if (typeof url !== 'string') return '';
    const trimmed = url.trim();
    if (!trimmed) return '';
    try {
        const parsed = new URL(trimmed);
        if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
            return parsed.href;
        }
    } catch (_) {}
    return '';
}

function isValidUrlScheme(url) {
    return Boolean(sanitizeHttpUrl(url));
}

/**
 * Strips non-phone characters for safe tel: href generation.
 * @param {*} phone
 * @returns {string}
 */
function sanitizeTelHref(phone) {
    if (!phone) return '';
    const cleaned = String(phone).replace(/[^\d+]/g, '');
    return /\d/.test(cleaned) ? cleaned : '';
}

/**
 * Extracts actual email address from SMTP headers like `"Display <spoof@mp.gov.in>" <attacker@gmail.com>`.
 * Strips quoted strings first and prefers the last bracketed `<addr@domain>`.
 * @param {string} senderHeader
 * @returns {string}
 */
function extractEmailAddress(senderHeader) {
    if (!senderHeader || typeof senderHeader !== 'string') return '';
    const withoutQuotedNames = senderHeader.replace(/"(?:[^"\\]|\\.)*"/g, ' ');
    const bracketMatches = [...withoutQuotedNames.matchAll(/<([^<>@\s]+@[^<>@\s]+)>/g)];
    if (bracketMatches.length > 0) {
        return bracketMatches[bracketMatches.length - 1][1].trim().toLowerCase();
    }
    const bareMatch = withoutQuotedNames.match(/([a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+)/);
    return bareMatch ? bareMatch[1].trim().toLowerCase() : '';
}

/**
 * Validates Google Sheets URL or raw spreadsheet ID to prevent SSRF/path traversal.
 * @param {string} sheetUrlOrId
 * @returns {string|null}
 */
function extractGoogleSheetId(sheetUrlOrId) {
    if (typeof sheetUrlOrId !== 'string') return null;
    const trimmed = sheetUrlOrId.trim();
    if (!trimmed) return null;

    const urlMatch = trimmed.match(/^https:\/\/docs\.google\.com\/spreadsheets\/d\/([a-zA-Z0-9-_]{15,100})(?:\/|[?#]|$)/i);
    if (urlMatch) return urlMatch[1];

    if (/^[a-zA-Z0-9-_]{15,100}$/.test(trimmed)) return trimmed;

    return null;
}

/**
 * Checks whether URL points specifically to scm.mp.gov.in.
 * @param {string} targetUrl
 * @returns {boolean}
 */
function isScmPortalUrl(targetUrl) {
    if (typeof targetUrl !== 'string' || !targetUrl.trim()) return false;
    try {
        const parsed = new URL(targetUrl.trim());
        return parsed.hostname.toLowerCase() === 'scm.mp.gov.in';
    } catch (_) {
        return false;
    }
}

/**
 * Escapes arbitrary strings before embedding inside inline `<script>` JSON literals.
 * @param {*} obj
 * @returns {string}
 */
function safeJsonForScript(obj) {
    return JSON.stringify(obj)
        .replace(/</g, '\\u003c')
        .replace(/>/g, '\\u003e')
        .replace(/&/g, '\\u0026')
        .replace(/\u2028/g, '\\u2028')
        .replace(/\u2029/g, '\\u2029');
}

/**
 * Resolves a child path inside baseDir and ensures it cannot escape baseDir.
 * @param {string} baseDir
 * @param {string} filename
 * @returns {string}
 */
function resolveSafeChildPath(baseDir, filename) {
    const resolvedBase = path.resolve(baseDir);
    const resolvedTarget = path.resolve(resolvedBase, path.basename(filename));
    if (!resolvedTarget.startsWith(resolvedBase + path.sep)) {
        throw new Error('Unsafe path traversal blocked');
    }
    return resolvedTarget;
}

module.exports = {
    escapeHtml,
    sanitizeSpreadsheetCell,
    sanitizeCsvCell,
    configurePdfPageSecurity,
    assertSafeEnvKeyValue,
    sanitizeHttpUrl,
    isValidUrlScheme,
    sanitizeTelHref,
    extractEmailAddress,
    extractGoogleSheetId,
    isScmPortalUrl,
    safeJsonForScript,
    resolveSafeChildPath
};
