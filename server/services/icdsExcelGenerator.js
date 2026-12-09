const ExcelJS = require('exceljs');
const path = require('path');
const fs = require('fs');
const { v4: uuidv4 } = require('uuid');
const { sanitizeSpreadsheetCell } = require('../utils/security');

class ICDSExcelGenerator {
    getMonthNameHindi(month) {
        const months = ['जनवरी', 'फरवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'];
        return months[parseInt(month) - 1] || month;
    }

    async generateReport(processedResult, month, year) {
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('ICDS Monthly Report');
        const monthName = this.getMonthNameHindi(month);

        // Title rows
        worksheet.addRow(['म०प्र० स्टेट सिविल सप्लाईज़ कार्पो लि० जिला कार्यालय बैतूल']);
        worksheet.addRow([`ICDS (आंगनवाड़ी) खाद्यान्न माह ${monthName} ${year} आवंटन / उठाव / रिसिविंग`]);
        worksheet.addRow([]);

        // Column header row — 21 data columns (no shop-count)
        worksheet.addRow([
            'क्र.सं.', 'प्रदाय केंद्र का नाम', 'विकासखंड', 'सेक्टर का नाम व सेक्टर क्रमांक',
            'गेहूं आवंटन (Qt.)', 'गेहूं उठाव (Qt.)', 'गेहूं उठाव %', 'गेहूं प्राप्ति (Qt.)', 'गेहूं प्राप्ति %',
            'चावल आवंटन (Qt.)', 'चावल उठाव (Qt.)', 'चावल उठाव %', 'चावल प्राप्ति (Qt.)', 'चावल प्राप्ति %',
            'नमक आवंटन (Qt.)', 'नमक उठाव (Qt.)', 'नमक उठाव %', 'नमक प्राप्ति (Qt.)', 'नमक प्राप्ति %',
            'परिवहनकर्ता का नाम', 'मोबाइल नंबर'
        ]);
        worksheet.addRow([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21]);

        const sectors = (processedResult && processedResult.sectors) ? processedResult.sectors : [];

        // Per-sector grain aggregation — use sector-level totals directly from data processor
        let totWA=0, totWD=0, totWR=0, totRA=0, totRD=0, totRR=0, totSA=0, totSD=0, totSR=0;

        sectors.forEach((sector, i) => {
            let wA = sector.wheatAllotted !== undefined ? sector.wheatAllotted : 0;
            let wD = sector.wheatDispatched !== undefined ? sector.wheatDispatched : 0;
            let wR = sector.wheatReceived !== undefined ? sector.wheatReceived : 0;

            let rA = sector.riceAllotted !== undefined ? sector.riceAllotted : 0;
            let rD = sector.riceDispatched !== undefined ? sector.riceDispatched : 0;
            let rR = sector.riceReceived !== undefined ? sector.riceReceived : 0;

            let sA = sector.fsaltAllotted !== undefined ? sector.fsaltAllotted : 0;
            let sD = sector.fsaltDispatched !== undefined ? sector.fsaltDispatched : 0;
            let sR = sector.fsaltReceived !== undefined ? sector.fsaltReceived : 0;

            // Fallback to summing shops if sector-level metrics are missing
            if (wA === 0 && wD === 0 && rA === 0 && rD === 0 && (sector.shops && sector.shops.length > 0)) {
                (sector.shops || []).forEach(shop => {
                    wA += shop.wheatAllotted    || 0;
                    wD += shop.wheatDispatched  || 0;
                    wR += shop.wheatReceived    || 0;
                    rA += shop.riceAllotted     || 0;
                    rD += shop.riceDispatched   || 0;
                    rR += shop.riceReceived     || 0;
                    sA += shop.fsaltAllotted    || 0;
                    sD += shop.fsaltDispatched  || 0;
                    sR += shop.fsaltReceived    || 0;
                });
            }

            totWA+=wA; totWD+=wD; totWR+=wR;
            totRA+=rA; totRD+=rD; totRR+=rR;
            totSA+=sA; totSD+=sD; totSR+=sR;

            const pct = (a, b) => b > 0 ? parseFloat(((a / b) * 100).toFixed(2)) + '%' : '0.00%';

            worksheet.addRow([
                i + 1,
                sanitizeSpreadsheetCell(sector.block || 'बैतूल'),
                sanitizeSpreadsheetCell(sector.block || ''),
                sanitizeSpreadsheetCell(sector.sectorName || ''),
                parseFloat(wA.toFixed(2)), parseFloat(wD.toFixed(2)), pct(wD, wA), parseFloat(wR.toFixed(2)), pct(wR, wA),
                parseFloat(rA.toFixed(2)), parseFloat(rD.toFixed(2)), pct(rD, rA), parseFloat(rR.toFixed(2)), pct(rR, rA),
                parseFloat(sA.toFixed(2)), parseFloat(sD.toFixed(2)), pct(sD, sA), parseFloat(sR.toFixed(2)), pct(sR, sA),
                sanitizeSpreadsheetCell(sector.transporter || ''),
                sanitizeSpreadsheetCell(sector.mobileNumber || '')
            ]);
        });

        // Totals row
        worksheet.addRow([]);
        const pct = (a, b) => b > 0 ? parseFloat(((a / b) * 100).toFixed(2)) + '%' : '0.00%';
        worksheet.addRow([
            '', 'योग', '', '',
            parseFloat(totWA.toFixed(2)), parseFloat(totWD.toFixed(2)), pct(totWD, totWA), parseFloat(totWR.toFixed(2)), pct(totWR, totWA),
            parseFloat(totRA.toFixed(2)), parseFloat(totRD.toFixed(2)), pct(totRD, totRA), parseFloat(totRR.toFixed(2)), pct(totRR, totRA),
            parseFloat(totSA.toFixed(2)), parseFloat(totSD.toFixed(2)), pct(totSD, totSA), parseFloat(totSR.toFixed(2)), pct(totSR, totSA),
            '', ''
        ]);

        const reportsDir = path.join(__dirname, '../../reports');
        if (!fs.existsSync(reportsDir)) {
            fs.mkdirSync(reportsDir, { recursive: true });
        }

        const monthNameStr = this.getMonthName(month);
        const filename = `ICDS_Report_${monthNameStr}_${year}_${uuidv4().substring(0,8)}.xlsx`;
        const filepath = path.join(reportsDir, filename);
        await workbook.xlsx.writeFile(filepath);
        return { filename, filepath };
    }

    getMonthName(monthInput) {
        const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
        if (!monthInput) return 'Month';
        const m = parseInt(monthInput, 10);
        if (!isNaN(m) && m >= 1 && m <= 12) return months[m - 1];
        const str = String(monthInput).trim();
        const found = months.find(name => name.toLowerCase() === str.toLowerCase() || name.toLowerCase().startsWith(str.toLowerCase()));
        return found || str;
    }
}

module.exports = ICDSExcelGenerator;
