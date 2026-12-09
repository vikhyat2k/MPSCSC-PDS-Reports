/**
 * Shared Client-Side Security Module (XSS Escaping, CSV Sanitization, URL Validation, Fetch Auth + CSRF Wrapper)
 * Loaded early in <head> across index.html, directory.html, and supervision.html.
 */
(function (global) {
    'use strict';

    function pdsEscapeHtml(value) {
        if (value === null || value === undefined) return '';
        return String(value)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function pdsSanitizeHttpUrl(url, allowSameOriginRelative) {
        if (typeof url !== 'string') return '';
        const trimmed = url.trim();
        if (!trimmed || /[\r\n\0]/.test(trimmed)) return '';
        if (allowSameOriginRelative && !trimmed.startsWith('//') && !trimmed.startsWith('\\\\')) {
            if (trimmed.startsWith('/')) {
                if (trimmed.startsWith('/\\')) return '';
                return trimmed;
            }
            if (!/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)) {
                return trimmed;
            }
        }
        try {
            const parsed = new URL(trimmed);
            if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
                return parsed.href;
            }
        } catch (_) {}
        return '';
    }

    function pdsSanitizeTelHref(phone) {
        if (!phone) return '';
        const cleaned = String(phone).replace(/[^\d+]/g, '');
        return /\d/.test(cleaned) ? cleaned : '';
    }

    function pdsSanitizeSpreadsheetCell(value) {
        if (value === null || value === undefined) return '';
        if (typeof value === 'number' || typeof value === 'boolean') return String(value);
        const str = String(value);
        if (!str) return str;
        if (/^[\t\r\n]/.test(str)) {
            return "'" + str;
        }
        const trimmed = str.trim();
        if (/^-+$/.test(trimmed)) return str;
        if (/^[+-]?(?:\d{1,3}(?:,\d{2,3})*|\d+)(?:\.\d+)?%?$/.test(trimmed)) return str;
        const leadingNormalized = str.replace(/^[ \u00A0]+/, '');
        if (/^[=+\-@]/.test(leadingNormalized)) {
            return "'" + str;
        }
        return str;
    }

    function pdsSanitizeCsvCell(value) {
        const safe = pdsSanitizeSpreadsheetCell(value === null || value === undefined ? '' : String(value));
        return '"' + String(safe).replace(/"/g, '""') + '"';
    }

    function isProtectedPath(pathname) {
        return (
            pathname === '/api' || pathname.startsWith('/api/') ||
            pathname === '/captcha' || pathname.startsWith('/captcha/') ||
            pathname === '/stock-position' || pathname.startsWith('/stock-position/')
        );
    }

    let _csrfToken = null;
    let _csrfInFlight = null;

    async function fetchCsrfToken(forceRefresh) {
        if (!forceRefresh && _csrfToken) return _csrfToken;
        if (_csrfInFlight && !forceRefresh) return _csrfInFlight;

        const baseFetch = global.__pdsOriginalFetch || global.fetch.bind(global);
        _csrfInFlight = (async function () {
            try {
                const res = await baseFetch('/api/auth/csrf', {
                    method: 'GET',
                    credentials: 'same-origin',
                    headers: { 'Accept': 'application/json' }
                });
                if (res.ok) {
                    const data = await res.json().catch(() => ({}));
                    if (data && typeof data.csrfToken === 'string' && data.csrfToken) {
                        _csrfToken = data.csrfToken;
                        return _csrfToken;
                    }
                }
                return null;
            } catch (_) {
                return null;
            } finally {
                _csrfInFlight = null;
            }
        })();

        return _csrfInFlight;
    }

    function pdsClearCsrfCache() {
        _csrfToken = null;
    }

    function buildFetchArgs(input, init, csrfToken, isSameOrigin) {
        const nextInit = init ? Object.assign({}, init) : {};
        if (isSameOrigin && !nextInit.credentials) {
            nextInit.credentials = 'same-origin';
        }
        if (csrfToken) {
            const headers = new Headers(
                nextInit.headers || (typeof Request !== 'undefined' && input instanceof Request ? input.headers : undefined)
            );
            if (!headers.has('X-CSRF-Token')) {
                headers.set('X-CSRF-Token', csrfToken);
            }
            nextInit.headers = headers;
        }
        return [input, nextInit];
    }

    function pdsSecurityInstall() {
        if (global.__pdsSecurityInstalled) return;
        const originalFetch = global.fetch.bind(global);
        global.__pdsOriginalFetch = originalFetch;
        global.__pdsSecurityInstalled = true;

        global.fetch = async function (input, init) {
            const rawUrl = typeof input === 'string'
                ? input
                : (input && typeof input.url === 'string' ? input.url : '');

            let parsedUrl = null;
            try {
                parsedUrl = new URL(rawUrl, global.location.href);
            } catch (_) {}

            const isSameOrigin = Boolean(parsedUrl && parsedUrl.origin === global.location.origin);
            const method = (
                (init && init.method) ||
                (typeof Request !== 'undefined' && input instanceof Request && input.method) ||
                'GET'
            ).toUpperCase();

            const needsCsrf = Boolean(
                isSameOrigin &&
                parsedUrl &&
                isProtectedPath(parsedUrl.pathname) &&
                !['GET', 'HEAD', 'OPTIONS'].includes(method) &&
                parsedUrl.pathname !== '/api/auth/login'
            );

            let tokenToUse = null;
            if (needsCsrf) {
                const providedHeaders = new Headers(
                    (init && init.headers) ||
                    (typeof Request !== 'undefined' && input instanceof Request ? input.headers : undefined)
                );
                if (!providedHeaders.has('X-CSRF-Token')) {
                    tokenToUse = await fetchCsrfToken(false);
                }
            }

            let [reqInput, reqInit] = buildFetchArgs(input, init, tokenToUse, isSameOrigin);
            let response = await originalFetch(reqInput, reqInit);

            if (response.status === 403 && needsCsrf && (!init || !(typeof ReadableStream !== 'undefined' && init.body instanceof ReadableStream))) {
                let errCode = '';
                try {
                    const cloned = response.clone();
                    const errJson = await cloned.json();
                    errCode = errJson && errJson.code ? errJson.code : '';
                } catch (_) {}

                if (errCode === 'CSRF_INVALID') {
                    pdsClearCsrfCache();
                    const freshToken = await fetchCsrfToken(true);
                    if (freshToken) {
                        const retryInit = init ? Object.assign({}, init) : {};
                        const retryHeaders = new Headers(
                            retryInit.headers ||
                            (typeof Request !== 'undefined' && input instanceof Request ? input.headers : undefined)
                        );
                        retryHeaders.set('X-CSRF-Token', freshToken);
                        retryInit.headers = retryHeaders;
                        if (isSameOrigin && !retryInit.credentials) {
                            retryInit.credentials = 'same-origin';
                        }
                        response = await originalFetch(input, retryInit);
                    }
                }
            }

            if (
                response.status === 401 &&
                isSameOrigin &&
                parsedUrl &&
                !parsedUrl.pathname.startsWith('/api/auth/login') &&
                !parsedUrl.pathname.startsWith('/api/auth/csrf')
            ) {
                pdsClearCsrfCache();
                if (!global.location.pathname.endsWith('/login.html') && global.location.pathname !== '/login.html') {
                    global.location.href = '/login.html';
                }
            }

            return response;
        };
    }

    global.pdsEscapeHtml = pdsEscapeHtml;
    global.pdsSanitizeHttpUrl = pdsSanitizeHttpUrl;
    global.pdsSanitizeTelHref = pdsSanitizeTelHref;
    global.pdsSanitizeSpreadsheetCell = pdsSanitizeSpreadsheetCell;
    global.pdsSanitizeCsvCell = pdsSanitizeCsvCell;
    global.pdsGetCsrfToken = fetchCsrfToken;
    global.pdsClearCsrfCache = pdsClearCsrfCache;
    global.pdsSecurityInstall = pdsSecurityInstall;

    pdsSecurityInstall();
})(typeof window !== 'undefined' ? window : globalThis);
