/**
 * ══════════════════════════════════════════════════════════════════════
 * PDS LIFTING & DISTRIBUTION SUPERVISION SOP (20932 / 07.12.2026)
 * Full Interactive DM Betul -> RM Narmadapuram Workflow & A4 Print Studio
 * ══════════════════════════════════════════════════════════════════════
 */
(function () {
    'use strict';

    if (window.__sop20932Initialized) return;
    window.__sop20932Initialized = true;

    const STORAGE_KEY = 'mpscsc_pds_sop_20932_betul_v3';
    const DEFAULT_CYCLE = 'दिसम्बर 2026 (आवंटन: जन–मार्च 2027)';

    const BETUL_ISSUE_CENTERS = [
        'प्रदायकेन्द्र बैतूल (कोठीबाजार)',
        'प्रदायकेन्द्र आमला',
        'प्रदायकेन्द्र मुलताई',
        'प्रदायकेन्द्र भैंसदेही',
        'प्रदायकेन्द्र शाहपुर',
        'प्रदायकेन्द्र घोड़ाडोंगरी',
        'प्रदायकेन्द्र चिचोली',
        'प्रदायकेन्द्र आठनेर',
        'प्रदायकेन्द्र प्रभात पट्टन',
        'प्रदायकेन्द्र भीमपुर'
    ];

    const OFFICIAL_SOP_POINTS = [
        {
            id: 1,
            title: 'आगामी 3 माह का स्टॉक आकलन एवं CSMS / भौतिक भंडार सुधार',
            window: 'प्रत्येक माह पूर्व तैयारी (सतत)',
            tab: 'stock_demand',
            dmRole: 'बैतूल के प्रत्येक प्रदायकेन्द्र पर 3 माह के आवंटन अनुसार उपलब्धता व CSMS बनाम भौतिक स्टॉक दर्ज कर अंतर होने पर WLC सुधार हेतु RM को प्रेषित करना।',
            rmRole: 'DM से प्राप्त CSMS-भौतिक अंतर की समीक्षा कर क्षेत्रीय प्रबंधक WLC से संपर्क कर सुधार करवाना एवं अनुमोदन दर्ज करना।'
        },
        {
            id: 2,
            title: 'माह की 1 से 5 तारीख तक 3 माह की कमी की मांग प्रेषण',
            window: 'प्रत्येक माह की 1 से 5 तारीख',
            tab: 'stock_demand',
            dmRole: 'आगामी 3 माह (उदा. जन–मार्च 27) की प्रदायकेन्द्रवार कमी मांग पत्र क्र. सहित ऑनलाइन RM के अनुमोदन हेतु प्रेषित करना।',
            rmRole: 'DM की कमी मांग का अनुमोदन कर माह की 1 से 5 तारीख तक मुख्यालय वितरण शाखा को समेकित मांग प्रेषित करना।'
        },
        {
            id: 3,
            title: 'माह की 6 से 10 तारीख तक अंतर-जिला परिवहन आदेश अनुसरण',
            window: 'प्रत्येक माह की 6 से 10 तारीख',
            tab: 'movement_fifo',
            dmRole: 'मुख्यालय से जारी अंतर-जिला परिवहन आदेशों का विवरण, प्रभारी अधिकारी व कार्ययोजना दर्ज कर RM को सूचित करना।',
            rmRole: 'अंतर-जिला परिवहन आदेशों की संभागीय समीक्षा, अनुमोदन एवं समयबद्ध उठाव की मॉनिटरिंग करना।'
        },
        {
            id: 4,
            title: 'जिले के भीतर परिवहन, 13 माह अन्नदूत उपलब्धता एवं FIFO पद्धति',
            window: 'सतत एवं उपार्जन अवधि',
            tab: 'movement_fifo',
            dmRole: 'मुख्यमंत्री अन्नदूत योजना अंतर्गत 13 माह की आवश्यकता व FIFO बैच सत्यापित कर अंतर-प्रदायकेन्द्र परिवहन प्रस्ताव RM स्वीकृति हेतु भेजना।',
            rmRole: 'पूर्व से अधिकृत प्राधिकारी के रूप में DM के अंतर-प्रदायकेन्द्र FIFO प्रस्ताव पर स्वीकृति आदेश जारी करना अथवा सुधार हेतु वापस भेजना।'
        },
        {
            id: 5,
            title: 'मुख्यालय परिवहन आदेश विरुद्ध CSMS पर प्रेषित/प्राप्त स्थिति निगरानी',
            window: 'नियमित (साप्ताहिक / पाक्षिक)',
            tab: 'csms_quality',
            dmRole: 'प्रत्येक आदेश की प्रेषित व प्राप्त मात्रा तथा CSMS पोर्टल प्रविष्टि की स्थिति ऑनलाइन दर्ज कर RM सत्यापन हेतु भेजना।',
            rmRole: 'CSMS प्रविष्टियों का सत्यापन/अनुमोदन करना एवं लंबित प्रविष्टियां अपने स्तर से पूर्ण करवाना।'
        },
        {
            id: 6,
            title: 'न्यूनतम दूरी-न्यूनतम व्यय स्टेक चयन एवं स्टेक चयन समिति गुणवत्ता निरीक्षण',
            window: 'प्रत्येक अंतर-जिला प्रेषण पूर्व',
            tab: 'csms_quality',
            dmRole: 'न्यूनतम दूरी-न्यूनतम व्यय से स्टेक चयन, समिति सदस्यों के नाम व FAQ गुणवत्ता निरीक्षण प्रमाणन दर्ज कर RM अनुमोदन हेतु भेजना।',
            rmRole: 'स्टेक चयन समिति की गुणवत्ता रिपोर्ट व न्यूनतम व्यय अनुपालन का अनुमोदन करना ताकि प्राप्तकर्ता जिले में विवाद न हो।'
        },
        {
            id: 7,
            title: 'संभागान्तर्गत जिलों की मासिक समीक्षा एवं कार्यवाही विवरण प्रेषण',
            window: 'प्रतिमाह (मासिक समीक्षा बैठक)',
            tab: 'review_action',
            dmRole: 'माह में जिले से प्रेषित एवं प्राप्त कुल खाद्यान्न के CSMS मिलान आंकड़े दर्ज कर RM की मासिक समीक्षा हेतु पुष्टि भेजना।',
            rmRole: 'जिलेवार पुष्टि का अनुमोदन कर संभागीय समीक्षा बैठक का कार्यवाही विवरण मुख्यालय को उपलब्ध कराना।'
        },
        {
            id: 8,
            title: 'समय-सीमा में प्रेषण न करने पर DM कार्यवाही एवं अवधि विस्तार अनुरोध',
            window: 'आवश्यकतानुसार (नियत अवधि पर)',
            tab: 'review_action',
            dmRole: 'विशेष परिस्थिति में विलंबित आदेश की परिवहन अवधि बढ़ाने हेतु सकारण रिक्वेस्ट ऑनलाइन RM को प्रेषित करना।',
            rmRole: 'DM की रिक्वेस्ट पर अपना अभिमत/स्पष्टीकरण दर्ज कर मुख्यालय अग्रेषित करना अथवा समय-सीमा उल्लंघन पर DM के विरुद्ध कार्यवाही प्रस्तावित करना।'
        },
        {
            id: 9,
            title: 'विलंबित परिवहनकर्ताओं के विरुद्ध DM कार्यवाही की समीक्षा एवं RM स्तर कार्यवाही',
            window: 'परिवहन अवधि समाप्ति उपरांत',
            tab: 'review_action',
            dmRole: 'विलंबित परिवहनकर्ताओं को जारी नोटिस, शास्ति (₹) व कार्यवाही का विवरण ऑनलाइन दर्ज कर RM समीक्षा हेतु भेजना।',
            rmRole: 'DM की कार्यवाही का अनुमोदन करना; यदि DM ने कार्यवाही नहीं की है तो प्रदत्त अधिकारों अंतर्गत RM स्तर से स्वतः कार्यवाही दर्ज करना।'
        }
    ];

    function getFallbackInitialState() {
        return {
            role: (typeof SupervState !== 'undefined' && SupervState.mode === 'rm') ? 'RM' : 'DM',
            selectedDistrict: 'बैतूल',
            cycle: DEFAULT_CYCLE,
            activeTab: 'stock_demand',
            inboxFilter: 'pending',
            syncStatus: 'local',
            printConfig: {
                reportType: 'full_sop',
                recipient: 'RM',
                letterNo: 'क्रमांक/मप्रस्टेटसिसका/बैतूल/2026-27/___',
                letterDate: '2026-12-09',
                officerName: '',
                includeCopyTo: true
            },
            approvals: [],
            stockCenters: BETUL_ISSUE_CENTERS.map((center, idx) => ({
                id: `ic-${idx + 1}`,
                district: 'बैतूल',
                center,
                commodity: idx % 2 === 0 ? 'गेहूँ' : 'चावल',
                alloc3m: 2000,
                csmsStock: 1800,
                physicalStock: 1800,
                wlcStatus: 'मिलान पूर्ण',
                demandSubmittedByDM: false,
                rmApproved: false,
                rmRemark: ''
            })),
            dmDemandLetter: { letterNo: 'DM/BTL/PDS/2026/104', date: '2026-12-03', sentToRM: false, rmApproved: false, rmRemark: '' },
            hqDemandLetter: { sent: false, letterNo: '', date: '2026-12-04', remarks: '' },
            movementOrders: [],
            intraDistrictTransfers: [],
            monthlyReview: {
                meetingDate: '2026-12-28',
                venue: 'क्षेत्रीय कार्यालय सभागार, नर्मदापुरम (एवं VC)',
                dmSubmissions: {
                    'बैतूल': { dispatched: 210, received: 730, inTransit: 250, note: 'दिसम्बर माह के CSMS मिलान आंकड़े सत्यापित।', submitted: false, rmApproved: false, rmRemark: '' }
                },
                minutesText: 'संभागान्तर्गत जिलों में 3 माह अग्रिम उपलब्धता, CSMS प्रविष्टि शत-प्रतिशत पूर्ण करने एवं विलंबित परिवहनकर्ताओं पर अनुबंध अनुसार शास्ति अधिरोपित करने के निर्देश दिए गए।',
                sentToHQ: false,
                hqLetterNo: ''
            },
            extensionRequests: [],
            transporterActions: []
        };
    }

    let state = loadLocalState();

    function normalizeBetulOnlyState(obj) {
        const base = getFallbackInitialState();
        const merged = { ...base, ...obj, selectedDistrict: 'बैतूल', printConfig: { ...base.printConfig, ...((obj && obj.printConfig) || {}) } };
        merged.stockCenters = (merged.stockCenters || []).filter(c => c.district === 'बैतूल');
        merged.intraDistrictTransfers = (merged.intraDistrictTransfers || []).filter(t => t.district === 'बैतूल');
        merged.transporterActions = (merged.transporterActions || []).filter(t => t.district === 'बैतूल');
        if (merged.monthlyReview && merged.monthlyReview.dmSubmissions) {
            merged.monthlyReview.dmSubmissions = { 'बैतूल': merged.monthlyReview.dmSubmissions['बैतूल'] || base.monthlyReview.dmSubmissions['बैतूल'] };
        }
        return merged;
    }

    function loadLocalState() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed && parsed.approvals && parsed.stockCenters) {
                    return normalizeBetulOnlyState(parsed);
                }
            }
        } catch (_) {}
        return getFallbackInitialState();
    }

    function saveLocalState() {
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
    }

    async function loadFromBackend(cycleOverride) {
        const cycle = cycleOverride || state.cycle || DEFAULT_CYCLE;
        try {
            const res = await fetch(`/api/supervision/sop20932/state?cycle=${encodeURIComponent(cycle)}`);
            const ct = res.headers.get('content-type') || '';
            if (!res.ok || !ct.includes('application/json')) throw new Error(`HTTP ${res.status}`);
            const data = await res.json();
            if (data && data.success && data.state) {
                const uiRole = state.role;
                const uiTab = state.activeTab;
                const uiFilter = state.inboxFilter;
                state = normalizeBetulOnlyState({
                    ...data.state,
                    role: uiRole,
                    activeTab: uiTab,
                    inboxFilter: uiFilter,
                    syncStatus: 'online'
                });
                saveLocalState();
            }
        } catch (err) {
            console.warn('SOP 20932 backend unavailable, using offline fallback:', err.message);
            state.syncStatus = 'offline';
        }
        renderAll();
    }

    async function persistStateToBackend() {
        saveLocalState();
        try {
            const res = await fetch('/api/supervision/sop20932/state', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(state)
            });
            if (res.ok) {
                const data = await res.json();
                if (data && data.success && data.state) {
                    state.syncStatus = 'online';
                    return;
                }
            }
            state.syncStatus = 'offline';
        } catch (_) {
            state.syncStatus = 'offline';
        }
    }

    function esc(str) {
        if (typeof escapeHtml === 'function') return escapeHtml(str);
        return String(str ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function formatDateDDMMYYYY(val) {
        if (!val) return '';
        const s = String(val).trim();
        const m = s.match(/^(\d{4})-(\d{2})-(\d{2})(?:[\sT]+(\d{2}:\d{2}))?/);
        if (!m) return s;
        return m[4] ? `${m[3]}/${m[2]}/${m[1]} ${m[4]}` : `${m[3]}/${m[2]}/${m[1]}`;
    }

    function nowStamp() {
        const d = new Date();
        const pad = n => String(n).padStart(2, '0');
        return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
    }

    function ensureOrderQualityDetails(o) {
        const existing = (o && o.qualityDetails && typeof o.qualityDetails === 'object') ? o.qualityDetails : {};
        const pA = existing.partA || {};
        const pB = existing.partB || {};
        return {
            partA: {
                warehouseName: pA.warehouseName || '',
                cropYear: pA.cropYear || '',
                fifoFollowed: pA.fifoFollowed !== undefined ? !!pA.fifoFollowed : true,
                fifoBypassReason: pA.fifoBypassReason || '',
                dsoName: pA.dsoName || '',
                dmName: pA.dmName || '',
                mpwlcManagerName: pA.mpwlcManagerName || '',
                rmRepName: pA.rmRepName || '',
                allFourSigned: !!pA.allFourSigned,
                intimationDate: pA.intimationDate || '',
                stackReplacements: Array.isArray(pA.stackReplacements) ? pA.stackReplacements : [],
                dispatchedFromApprovedStack: pA.dispatchedFromApprovedStack !== undefined ? !!pA.dispatchedFromApprovedStack : true,
                accountabilityNote: pA.accountabilityNote || '',
                hqProposalRef: pA.hqProposalRef || '',
                millerActionStatus: pA.millerActionStatus || 'लागू नहीं',
                agencyRecoveryStatus: pA.agencyRecoveryStatus || 'लागू नहीं',
                agencyRecoveryAmount: Number(pA.agencyRecoveryAmount) || 0,
                stackFormatAttachment: pA.stackFormatAttachment || null
            },
            partB: {
                transportMode: pB.transportMode || 'LRT',
                qualityOutcome: pB.qualityOutcome || 'FAQ मानक',
                unloadedSeparately: !!pB.unloadedSeparately,
                sample1ReportDate: pB.sample1ReportDate || '',
                sample1EmailToSenderDate: pB.sample1EmailToSenderDate || '',
                sample2DistrictDepositRef: pB.sample2DistrictDepositRef || '',
                millerName: pB.millerName || '',
                lotNo: pB.lotNo || '',
                millerReplacedFaq: !!pB.millerReplacedFaq,
                upgradedByReceiver: !!pB.upgradedByReceiver,
                storageAgencyName: pB.storageAgencyName || '',
                upgradationBillAmount: Number(pB.upgradationBillAmount) || 0,
                recoverySentToSenderDate: pB.recoverySentToSenderDate || '',
                retestCommitteeDate: pB.retestCommitteeDate || '',
                retestPassed: !!pB.retestPassed,
                jtcDccProposalRef: pB.jtcDccProposalRef || '',
                jtcDccProposalDate: pB.jtcDccProposalDate || '',
                hqDisposalStatus: pB.hqDisposalStatus || 'लागू नहीं',
                lossAmount: Number(pB.lossAmount) || 0,
                recoveryOrderRef: pB.recoveryOrderRef || '',
                analysisAttachment: pB.analysisAttachment || null
            }
        };
    }

    function readFileAsBase64(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = () => reject(new Error('फ़ाइल पढ़ने में त्रुटि'));
            reader.readAsDataURL(file);
        });
    }

    async function uploadSopAttachment(orderId, docType, file) {
        if (!file) return null;
        if (file.size > 3.5 * 1024 * 1024) {
            throw new Error('फ़ाइल आकार 3.5 MB से कम होना चाहिए');
        }
        const dataBase64 = await readFileAsBase64(file);
        const res = await fetch('/api/supervision/sop20932/upload', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ orderId, docType, fileName: file.name, mimeType: file.type, dataBase64 })
        });
        const data = await res.json();
        if (!res.ok || !data.success) throw new Error(data.error || 'अपलोड विफल');
        return data.attachment;
    }

    function toast(msg, type = 'success') {
        const box = document.getElementById('sop20932ToastContainer');
        if (!box) return;
        const colors = {
            success: 'background:#064e3b; border:1px solid #10b981; color:#d1fae5;',
            info: 'background:#0c4a6e; border:1px solid #38bdf8; color:#e0f2fe;',
            warn: 'background:#78350f; border:1px solid #f59e0b; color:#fef3c7;',
            danger: 'background:#881337; border:1px solid #f43f5e; color:#ffe4e6;'
        };
        const el = document.createElement('div');
        el.style.cssText = `${colors[type] || colors.success} padding:10px 14px; border-radius:10px; font-size:12px; font-weight:600; box-shadow:0 8px 20px rgba(0,0,0,0.35);`;
        el.textContent = msg;
        box.appendChild(el);
        setTimeout(() => el.remove(), 3200);
    }

    function upsertApproval(payload) {
        const idx = state.approvals.findIndex(a => a.refType === payload.refType && a.refId === payload.refId);
        const record = {
            id: idx >= 0 ? state.approvals[idx].id : 'apr-' + Date.now() + '-' + Math.floor(Math.random() * 99),
            pointNo: payload.pointNo,
            pointLabel: payload.pointLabel,
            district: payload.district || state.selectedDistrict,
            title: payload.title,
            summary: payload.summary,
            submittedAt: nowStamp(),
            status: 'RM अनुमोदन लंबित',
            dmNote: payload.dmNote || '',
            rmRemark: '',
            rmOrderNo: '',
            refType: payload.refType,
            refId: payload.refId
        };
        if (idx >= 0) state.approvals[idx] = record;
        else state.approvals.unshift(record);
    }

    function applyRmDecisionLocal(apr, decision, remark, orderNo) {
        apr.rmRemark = remark;
        apr.rmOrderNo = orderNo || apr.rmOrderNo;
        if (decision === 'approve') apr.status = 'RM स्वीकृत';
        else if (decision === 'return') apr.status = 'सुधार हेतु वापस';
        else if (decision === 'special') apr.status = 'विशेष कार्यवाही';

        if (apr.refType === 'stock') {
            const item = state.stockCenters.find(c => c.id === apr.refId);
            if (item) {
                if (decision === 'approve') { item.csmsStock = item.physicalStock; item.wlcStatus = 'RM स्वीकृत (WLC सुधार पूर्ण)'; item.rmApproved = true; }
                else if (decision === 'return') { item.wlcStatus = 'सुधार हेतु वापस (RM)'; item.rmApproved = false; }
                item.rmRemark = remark;
            }
        } else if (apr.refType === 'dm_demand') {
            state.dmDemandLetter.rmApproved = decision === 'approve';
            state.dmDemandLetter.rmRemark = remark;
            if (decision === 'return') state.dmDemandLetter.sentToRM = false;
        } else if (apr.refType === 'intra') {
            const item = state.intraDistrictTransfers.find(t => t.id === apr.refId);
            if (item) {
                item.rmApproval = decision === 'approve' ? 'RM स्वीकृत' : 'सुधार हेतु वापस';
                item.approvalOrderNo = decision === 'approve' ? (orderNo || `RM/NRM/FIFO/2026/${Math.floor(100 + Math.random() * 899)}`) : '';
                item.rmRemark = remark;
            }
        } else if (apr.refType === 'order_csms') {
            const ord = state.movementOrders.find(o => o.id === apr.refId);
            if (ord) {
                ord.rmCsmsApproved = decision === 'approve';
                if (decision === 'approve') { ord.csmsDispatchEntered = true; ord.csmsReceiptEntered = true; }
            }
        } else if (apr.refType === 'order_quality') {
            const ord = state.movementOrders.find(o => o.id === apr.refId);
            if (ord) {
                ord.rmQualityApproved = decision === 'approve';
                if (decision === 'return') ord.stackCommitteeVerified = false;
            }
        } else if (apr.refType === 'monthly_review') {
            const sub = state.monthlyReview.dmSubmissions && state.monthlyReview.dmSubmissions[apr.district];
            if (sub) {
                sub.rmApproved = decision === 'approve';
                sub.rmRemark = remark;
                if (decision === 'return') sub.submitted = false;
            }
        } else if (apr.refType === 'extension') {
            const ext = state.extensionRequests.find(e => e.id === apr.refId);
            if (ext) {
                ext.rmOpinion = remark;
                if (decision === 'approve') ext.status = 'RM अभिमत सहित HQ अग्रेषित';
                else if (decision === 'return') ext.status = 'सुधार हेतु वापस';
                else if (decision === 'special') ext.status = 'DM के विरुद्ध कार्यवाही प्रस्तावित';
            }
        } else if (apr.refType === 'transporter') {
            const tr = state.transporterActions.find(t => t.id === apr.refId);
            if (tr) {
                if (decision === 'approve') tr.rmReviewStatus = 'RM स्वीकृत (समीक्षा पूर्ण)';
                else if (decision === 'return') tr.rmReviewStatus = 'सुधार हेतु वापस';
                else if (decision === 'special') {
                    tr.rmReviewStatus = 'RM स्तर से स्वतः कार्यवाही';
                    tr.rmDirectAction = remark || 'RM द्वारा ₹50,000 शास्ति व अंतिम चेतावनी जारी';
                }
            }
        }
    }

    function computePointStatuses() {
        const dist = state.selectedDistrict;
        const scopedCenters = state.role === 'DM' ? state.stockCenters.filter(c => c.district === dist) : state.stockCenters;
        const scopedOrders = state.role === 'DM'
            ? state.movementOrders.filter(o => o.fromDistrict === dist || o.toDistrict === dist)
            : state.movementOrders;
        const scopedIntra = state.role === 'DM' ? state.intraDistrictTransfers.filter(t => t.district === dist) : state.intraDistrictTransfers;
        const scopedExt = state.role === 'DM' ? state.extensionRequests.filter(e => e.district === dist) : state.extensionRequests;
        const scopedTrans = state.role === 'DM' ? state.transporterActions.filter(t => t.district === dist) : state.transporterActions;

        const wlcPending = scopedCenters.filter(c => (Number(c.csmsStock) - Number(c.physicalStock)) !== 0 && !c.rmApproved).length;
        const p1 = wlcPending === 0 ? 'पूर्ण' : `${wlcPending} WLC लंबित`;
        const p2 = state.role === 'DM'
            ? (state.dmDemandLetter.rmApproved ? 'पूर्ण' : (state.dmDemandLetter.sentToRM ? 'RM अनुमोदन लंबित' : 'DM प्रेषण शेष'))
            : (state.hqDemandLetter.sent ? 'पूर्ण' : 'HQ प्रेषण लंबित');
        const delayedOrd = scopedOrders.filter(o => o.status === 'विलंबित').length;
        const p3 = delayedOrd === 0 ? 'पूर्ण' : `${delayedOrd} विलंबित`;
        const intraPending = scopedIntra.filter(t => t.rmApproval !== 'RM स्वीकृत').length;
        const p4 = intraPending === 0 ? 'पूर्ण' : `${intraPending} स्वीकृति लंबित`;
        const csmsPending = scopedOrders.filter(o => !o.csmsDispatchEntered || !o.csmsReceiptEntered || !o.rmCsmsApproved).length;
        const p5 = csmsPending === 0 ? 'पूर्ण' : `${csmsPending} CSMS लंबित`;
        const qualPending = scopedOrders.filter(o => !o.stackCommitteeVerified || !o.rmQualityApproved).length;
        const p6 = qualPending === 0 ? 'पूर्ण' : `${qualPending} अनुमोदन लंबित`;
        const p7 = state.role === 'DM'
            ? (state.monthlyReview.dmSubmissions?.[dist]?.rmApproved ? 'पूर्ण' : (state.monthlyReview.dmSubmissions?.[dist]?.submitted ? 'RM अनुमोदन लंबित' : 'DM पुष्टि शेष'))
            : (state.monthlyReview.sentToHQ ? 'पूर्ण' : 'कार्यवाही विवरण लंबित');
        const extPending = scopedExt.filter(e => e.status === 'RM अनुमोदन लंबित').length;
        const p8 = extPending === 0 ? 'पूर्ण' : `${extPending} प्रकरण लंबित`;
        const transPending = scopedTrans.filter(t => t.rmReviewStatus !== 'RM स्वीकृत (समीक्षा पूर्ण)' && !t.rmDirectAction).length;
        const p9 = transPending === 0 ? 'पूर्ण' : `${transPending} समीक्षा लंबित`;

        return { 1: p1, 2: p2, 3: p3, 4: p4, 5: p5, 6: p6, 7: p7, 8: p8, 9: p9 };
    }

    function renderToolbarAndBanner() {
        const isDM = state.role === 'DM';
        const pendingForRM = state.approvals.filter(a => a.status === 'RM अनुमोदन लंबित').length;
        const returnedToDM = state.approvals.filter(a => a.district === state.selectedDistrict && a.status === 'सुधार हेतु वापस').length;
        const syncBadge = state.syncStatus === 'online'
            ? '<span class="sop20932-pill" style="background:rgba(16,185,129,0.16); color:#34d399; border:1px solid rgba(16,185,129,0.35);">● सर्वर सिंक सक्रिय</span>'
            : '<span class="sop20932-pill" style="background:rgba(245,158,11,0.16); color:#fbbf24; border:1px solid rgba(245,158,11,0.35);">● ऑफलाइन बैकअप मोड</span>';

        return `
            <div class="sop20932-card">
                <div class="sop20932-toolbar">
                    <div>
                        <div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px;">
                            <span style="font-size:16px; font-weight:800; color:var(--text-main);">📦 पीडीएस उठाव एवं वितरण पर्यवेक्षण SOP (20932)</span>
                            <span class="sop20932-pill" style="background:rgba(234,88,12,0.18); color:#fb923c; border:1px solid rgba(249,115,22,0.35);">पत्र क्र. वितरण/20932/2026-27/494 · दिनांक 07/12/2026</span>
                            ${syncBadge}
                        </div>
                        <div style="font-size:12px; color:var(--text-muted); margin-top:4px;">
                            ${isDM
                                ? `जिला प्रबंधक (DM ${esc(state.selectedDistrict)}) — प्रदायकेन्द्र ऑनलाइन प्रविष्टि एवं RM अनुमोदन प्रेषण`
                                : `क्षेत्रीय प्रबंधक (RM नर्मदापुरम संभाग) — संभागीय अनुमोदन इनबॉक्स (${pendingForRM} लंबित)`}
                            ${returnedToDM > 0 && isDM ? ` · <strong style="color:#fb7185;">${returnedToDM} प्रविष्टि सुधार हेतु वापस</strong>` : ''}
                        </div>
                    </div>
                    <div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px;">
                        <select id="sop-select-district" class="sop20932-input">
                            <option value="बैतूल" selected>जिला: बैतूल (DM बैतूल)</option>
                        </select>
                        <select id="sop-select-cycle" class="sop20932-input">
                            <option value="दिसम्बर 2026 (आवंटन: जन–मार्च 2027)" ${state.cycle === 'दिसम्बर 2026 (आवंटन: जन–मार्च 2027)' ? 'selected' : ''}>दिसम्बर 2026 (जन–मार्च 27)</option>
                            <option value="जनवरी 2027 (आवंटन: फर–अप्रैल 2027)" ${state.cycle === 'जनवरी 2027 (आवंटन: फर–अप्रैल 2027)' ? 'selected' : ''}>जनवरी 2027 (फर–अप्रैल 27)</option>
                            <option value="फरवरी 2027 (आवंटन: मार्च–मई 2027)" ${state.cycle === 'फरवरी 2027 (आवंटन: मार्च–मई 2027)' ? 'selected' : ''}>फरवरी 2027 (मार्च–मई 27)</option>
                        </select>
                        <button type="button" id="sop-btn-ref" class="sop20932-btn sop20932-btn-ghost">📜 मूल SOP (494)</button>
                        <button type="button" id="sop-btn-switch-role" class="sop20932-btn ${isDM ? 'sop20932-btn-sky' : 'sop20932-btn-orange'}">
                            ${isDM ? `🏛️ RM अनुमोदन (${pendingForRM}) →` : '← 🏢 DM बैतूल स्क्रीन'}
                        </button>
                        <button type="button" id="sop-btn-export" class="sop20932-btn sop20932-btn-ghost" title="JSON एक्सपोर्ट">⬇️</button>
                        <button type="button" id="sop-btn-reset" class="sop20932-btn sop20932-btn-ghost" title="प्रारंभिक डेटा रीसेट">🔄</button>
                    </div>
                </div>
            </div>

            <div class="sop20932-grid-3">
                <div class="sop20932-card" style="border-left:4px solid #f59e0b; padding:12px 14px;">
                    <div style="font-size:12px; font-weight:700; color:#fbbf24;">📅 माह की 1 से 5 तारीख (कमी मांग प्रेषण)</div>
                    <div style="font-size:11.5px; color:var(--text-muted); margin-top:4px;">DM द्वारा प्रदायकेन्द्रवार 3-माह स्टॉक व WLC अंतर दर्ज कर कमी मांग RM को भेजना; RM द्वारा अनुमोदन कर मुख्यालय प्रेषण (बिंदु 1–2)।</div>
                </div>
                <div class="sop20932-card" style="border-left:4px solid #38bdf8; padding:12px 14px;">
                    <div style="font-size:12px; font-weight:700; color:#38bdf8;">🚚 माह की 6 से 10 तारीख (अंतर-जिला आदेश)</div>
                    <div style="font-size:11.5px; color:var(--text-muted); margin-top:4px;">मुख्यालय अंतर-जिला परिवहन आदेश व 13-माह अन्नदूत FIFO अंतर-प्रदायकेन्द्र प्रस्ताव DM द्वारा दर्ज एवं RM द्वारा स्वीकृत (बिंदु 3–4)।</div>
                </div>
                <div class="sop20932-card" style="border-left:4px solid #10b981; padding:12px 14px;">
                    <div style="font-size:12px; font-weight:700; color:#34d399;">🛡️ CSMS, स्टेक गुणवत्ता, समीक्षा व कार्यवाही</div>
                    <div style="font-size:11.5px; color:var(--text-muted); margin-top:4px;">DM द्वारा CSMS प्रविष्टि, स्टेक चयन समिति प्रमाणन, मासिक पुष्टि, अवधि विस्तार व परिवहनकर्ता कार्यवाही और RM निर्णय (बिंदु 5–9)।</div>
                </div>
            </div>
        `;
    }

    function renderKPIs() {
        const statuses = computePointStatuses();
        const completedCount = Object.values(statuses).filter(v => v === 'पूर्ण').length;
        const scopedApprovals = state.role === 'DM'
            ? state.approvals.filter(a => a.district === state.selectedDistrict)
            : state.approvals;
        const pendingCount = scopedApprovals.filter(a => a.status === 'RM अनुमोदन लंबित').length;
        const approvedCount = scopedApprovals.filter(a => a.status === 'RM स्वीकृत').length;
        const returnedCount = scopedApprovals.filter(a => a.status === 'सुधार हेतु वापस').length;
        const scopedCenters = state.role === 'DM'
            ? state.stockCenters.filter(c => c.district === state.selectedDistrict)
            : state.stockCenters;
        const totalShortfall = scopedCenters.reduce((acc, c) => acc + Math.max(0, Number(c.alloc3m) - Number(c.physicalStock)), 0);

        return `
            <div class="sop20932-grid-4">
                <div class="sop20932-card" style="border-left:4px solid #10b981; padding:12px 14px;">
                    <div style="font-size:11px; color:var(--text-muted);">SOP बिंदु अनुपालन (${state.role})</div>
                    <div style="display:flex; justify-content:space-between; align-items:baseline; margin-top:4px;">
                        <span style="font-size:22px; font-weight:800; color:#34d399;">${completedCount} / 9</span>
                        <span style="font-size:11px; color:var(--text-muted);">${Math.round((completedCount / 9) * 100)}% पूर्ण</span>
                    </div>
                </div>
                <div class="sop20932-card" style="border-left:4px solid #f43f5e; padding:12px 14px;">
                    <div style="font-size:11px; color:var(--text-muted);">RM अनुमोदन हेतु लंबित</div>
                    <div style="display:flex; justify-content:space-between; align-items:baseline; margin-top:4px;">
                        <span style="font-size:22px; font-weight:800; color:#fb7185;">${pendingCount}</span>
                        <span style="font-size:11px; color:#fbbf24;">${returnedCount} सुधार हेतु वापस</span>
                    </div>
                </div>
                <div class="sop20932-card" style="border-left:4px solid #0ea5e9; padding:12px 14px;">
                    <div style="font-size:11px; color:var(--text-muted);">RM द्वारा स्वीकृत प्रविष्टियां</div>
                    <div style="display:flex; justify-content:space-between; align-items:baseline; margin-top:4px;">
                        <span style="font-size:22px; font-weight:800; color:#38bdf8;">${approvedCount}</span>
                        <span style="font-size:11px; color:var(--text-muted);">कुल ${scopedApprovals.length} प्रेषित</span>
                    </div>
                </div>
                <div class="sop20932-card" style="border-left:4px solid #f59e0b; padding:12px 14px;">
                    <div style="font-size:11px; color:var(--text-muted);">3-माह कुल कमी (${state.role === 'DM' ? esc(state.selectedDistrict) : 'संभाग'})</div>
                    <div style="display:flex; justify-content:space-between; align-items:baseline; margin-top:4px;">
                        <span style="font-size:22px; font-weight:800; color:#fbbf24;">${totalShortfall.toLocaleString('en-IN')} MT</span>
                        <span style="font-size:11px; color:var(--text-muted);">${scopedCenters.length} प्रदायकेन्द्र</span>
                    </div>
                </div>
            </div>
        `;
    }

    function renderTabsBar() {
        const pendingCount = state.approvals.filter(a => a.status === 'RM अनुमोदन लंबित').length;
        const tabs = [
            { id: 'approval_inbox', label: state.role === 'DM' ? `RM को प्रेषित स्थिति (${pendingCount})` : `RM अनुमोदन इनबॉक्स (${pendingCount})` },
            { id: 'overview', label: 'अवलोकन (9 बिंदु)' },
            { id: 'stock_demand', label: 'बिंदु 1–2: स्टॉक व मांग' },
            { id: 'movement_fifo', label: 'बिंदु 3–4: आदेश व FIFO' },
            { id: 'csms_quality', label: 'बिंदु 5–6: CSMS व गुणवत्ता' },
            { id: 'review_action', label: 'बिंदु 7–9: समीक्षा व कार्यवाही' },
            { id: 'print_center', label: '🖨️ प्रिंट / PDF (RM/HO)' }
        ];
        return `
            <div class="sop20932-tabs">
                ${tabs.map(t => `<button type="button" data-sop-tab="${t.id}" class="sop20932-tab-btn ${state.activeTab === t.id ? 'active' : ''}">${t.label}</button>`).join('')}
            </div>
        `;
    }

    function renderApprovalInboxTab() {
        const isDM = state.role === 'DM';
        let list = isDM ? state.approvals.filter(a => a.district === state.selectedDistrict) : state.approvals;
        if (state.inboxFilter === 'pending') list = list.filter(a => a.status === 'RM अनुमोदन लंबित');
        else if (state.inboxFilter === 'approved') list = list.filter(a => a.status === 'RM स्वीकृत');
        else if (state.inboxFilter === 'returned') list = list.filter(a => a.status === 'सुधार हेतु वापस' || a.status === 'विशेष कार्यवाही');

        const cards = list.map(a => {
            const stColor = a.status === 'RM स्वीकृत' ? 'background:rgba(16,185,129,0.16); color:#34d399; border:1px solid rgba(16,185,129,0.4);'
                : (a.status === 'सुधार हेतु वापस' || a.status === 'विशेष कार्यवाही') ? 'background:rgba(244,63,94,0.16); color:#fb7185; border:1px solid rgba(244,63,94,0.4);'
                : 'background:rgba(245,158,11,0.16); color:#fbbf24; border:1px solid rgba(245,158,11,0.4);';
            const specialBtn = !isDM && a.status === 'RM अनुमोदन लंबित' && (a.pointNo === 8 || a.pointNo === 9)
                ? `<button type="button" data-sop-action="rm-decide" data-decision="special" data-id="${esc(a.id)}" class="sop20932-btn sop20932-btn-rose">${a.pointNo === 8 ? 'DM पर कार्यवाही प्रस्तावित' : 'RM स्तर स्वतः कार्यवाही'}</button>`
                : '';
            return `
                <div class="sop20932-card">
                    <div style="display:flex; flex-wrap:wrap; justify-content:space-between; gap:8px; border-bottom:1px solid rgba(71,85,105,0.4); padding-bottom:10px;">
                        <div>
                            <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center;">
                                <span class="sop20932-pill" style="background:rgba(234,88,12,0.18); color:#fb923c;">${esc(a.pointLabel)}</span>
                                <span class="sop20932-pill" style="background:rgba(14,165,233,0.15); color:#38bdf8;">जिला: ${esc(a.district)}</span>
                                <span style="font-size:11px; color:var(--text-muted);">प्रेषित: ${esc(formatDateDDMMYYYY(a.submittedAt))}</span>
                            </div>
                            <div style="font-size:14px; font-weight:700; color:var(--text-main); margin-top:6px;">${esc(a.title)}</div>
                            <div style="font-size:12px; color:#67e8f9; margin-top:2px;">${esc(a.summary)}</div>
                        </div>
                        <span class="sop20932-pill" style="${stColor}">${esc(a.status)}</span>
                    </div>
                    <div style="margin-top:8px; font-size:12px; line-height:1.5;">
                        <div><strong style="color:#fb923c;">DM विवरण:</strong> ${esc(a.dmNote)}</div>
                        ${a.rmRemark ? `<div style="color:#38bdf8; margin-top:4px;"><strong>RM अभिमत / आदेश:</strong> ${esc(a.rmRemark)} ${a.rmOrderNo ? `(आदेश क्र. ${esc(a.rmOrderNo)})` : ''}</div>` : ''}
                    </div>
                    ${!isDM && a.status === 'RM अनुमोदन लंबित' ? `
                        <div style="display:flex; flex-wrap:wrap; gap:8px; margin-top:12px; padding-top:10px; border-top:1px solid rgba(71,85,105,0.4);">
                            <input type="text" id="rm-remark-${esc(a.id)}" class="sop20932-input" style="flex:1; min-width:210px;" placeholder="RM अभिमत / अनुमोदन टीप दर्ज करें..." />
                            <input type="text" id="rm-order-${esc(a.id)}" class="sop20932-input" style="width:170px;" placeholder="आदेश / पत्र क्र. (वैकल्पिक)" />
                            <button type="button" data-sop-action="rm-decide" data-decision="approve" data-id="${esc(a.id)}" class="sop20932-btn sop20932-btn-emerald">✓ स्वीकृत करें</button>
                            <button type="button" data-sop-action="rm-decide" data-decision="return" data-id="${esc(a.id)}" class="sop20932-btn sop20932-btn-ghost">↩ वापस भेजें</button>
                            ${specialBtn}
                        </div>
                    ` : ''}
                    ${isDM && a.status === 'सुधार हेतु वापस' ? `
                        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-top:10px; padding:8px 12px; border-radius:8px; background:rgba(245,158,11,0.12); border:1px solid rgba(245,158,11,0.35); font-size:12px;">
                            <span style="color:#fde68a;">RM ने सुधार हेतु वापस भेजा है। विवरण अद्यतन कर पुनः प्रेषित करें।</span>
                            <button type="button" data-sop-action="dm-resubmit" data-id="${esc(a.id)}" class="sop20932-btn sop20932-btn-orange">पुनः RM को भेजें</button>
                        </div>
                    ` : ''}
                </div>
            `;
        }).join('');

        return `
            <div class="sop20932-card">
                <div class="sop20932-toolbar">
                    <div>
                        <div style="font-size:14px; font-weight:700; color:var(--text-main);">${isDM ? `DM ${esc(state.selectedDistrict)} द्वारा RM अनुमोदन हेतु प्रेषित प्रविष्टियां` : 'RM अनुमोदन इनबॉक्स — सभी 9 SOP बिंदुओं की DM प्रविष्टियां'}</div>
                        <div style="font-size:12px; color:var(--text-muted);">${isDM ? 'आपकी प्रत्येक ऑनलाइन प्रविष्टि की लाइव अनुमोदन स्थिति व RM टीप यहाँ देखें।' : 'DM बैतूल एवं संभाग के जिलों से प्राप्त प्रत्येक SOP प्रविष्टि पर यहीं से अनुमोदन या वापसी दर्ज करें।'}</div>
                    </div>
                    <div style="display:flex; flex-wrap:wrap; gap:6px;">
                        ${[
                            { k: 'pending', l: 'लंबित' },
                            { k: 'approved', l: 'स्वीकृत' },
                            { k: 'returned', l: 'वापस / कार्यवाही' },
                            { k: 'all', l: 'सभी' }
                        ].map(f => `<button type="button" data-inbox-filter="${f.k}" class="sop20932-tab-btn ${state.inboxFilter === f.k ? 'active' : ''}">${f.l}</button>`).join('')}
                    </div>
                </div>
            </div>
            ${cards || '<div class="sop20932-card" style="text-align:center; padding:26px; color:var(--text-muted);">इस फ़िल्टर में कोई प्रविष्टि उपलब्ध नहीं है।</div>'}
        `;
    }

    function renderOverviewTab() {
        const statuses = computePointStatuses();
        return OFFICIAL_SOP_POINTS.map(pt => {
            const st = statuses[pt.id];
            const isDone = st === 'पूर्ण';
            return `
                <div class="sop20932-card">
                    <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-start; gap:10px;">
                        <div>
                            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                                <span class="sop20932-pill" style="background:rgba(234,88,12,0.18); color:#fb923c;">बिंदु 0${pt.id}</span>
                                <strong style="font-size:14px; color:var(--text-main);">${esc(pt.title)}</strong>
                            </div>
                            <div style="font-size:11.5px; color:#fbbf24; margin-top:4px;">समय-सीमा: ${esc(pt.window)}</div>
                        </div>
                        <div style="display:flex; align-items:center; gap:8px;">
                            <span class="sop20932-pill" style="${isDone ? 'background:rgba(16,185,129,0.16); color:#34d399;' : 'background:rgba(245,158,11,0.16); color:#fbbf24;'}">${esc(st)}</span>
                            <button type="button" data-sop-goto="${pt.tab}" class="sop20932-btn sop20932-btn-orange">प्रविष्टि / समीक्षा →</button>
                        </div>
                    </div>
                    <div class="sop20932-grid-2" style="margin-top:10px;">
                        <div class="sop20932-card-inner" style="${state.role === 'DM' ? 'border-color:rgba(249,115,22,0.5);' : ''}">
                            <div style="font-size:11px; font-weight:700; color:#fb923c;">DM बैतूल (ऑनलाइन प्रविष्टि):</div>
                            <div style="font-size:12px; color:var(--text-muted); margin-top:3px;">${esc(pt.dmRole)}</div>
                        </div>
                        <div class="sop20932-card-inner" style="${state.role === 'RM' ? 'border-color:rgba(14,165,233,0.5);' : ''}">
                            <div style="font-size:11px; font-weight:700; color:#38bdf8;">RM नर्मदापुरम (अनुमोदन व पर्यवेक्षण):</div>
                            <div style="font-size:12px; color:var(--text-muted); margin-top:3px;">${esc(pt.rmRole)}</div>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    function renderStockDemandTab() {
        const isDM = state.role === 'DM';
        const rows = isDM ? state.stockCenters.filter(c => c.district === state.selectedDistrict) : state.stockCenters;
        const totalAlloc = rows.reduce((a, b) => a + Number(b.alloc3m || 0), 0);
        const totalPhys = rows.reduce((a, b) => a + Number(b.physicalStock || 0), 0);
        const totalShort = rows.reduce((a, b) => a + Math.max(0, Number(b.alloc3m) - Number(b.physicalStock)), 0);

        const trHtml = rows.map(c => {
            const diff = Number(c.csmsStock) - Number(c.physicalStock);
            const short = Math.max(0, Number(c.alloc3m) - Number(c.physicalStock));
            return `
                <tr>
                    ${!isDM ? `<td style="font-weight:700; color:#38bdf8;">${esc(c.district)}</td>` : ''}
                    <td><strong>${esc(c.center)}</strong><div style="font-size:11px; color:var(--text-muted);">${esc(c.commodity)}</div></td>
                    <td style="text-align:right;">${isDM ? `<input type="number" data-stock-field="alloc3m" data-id="${esc(c.id)}" value="${c.alloc3m}" class="sop20932-input" style="width:82px; text-align:right;">` : c.alloc3m}</td>
                    <td style="text-align:right; color:#67e8f9;">${isDM ? `<input type="number" data-stock-field="csmsStock" data-id="${esc(c.id)}" value="${c.csmsStock}" class="sop20932-input" style="width:82px; text-align:right;">` : c.csmsStock}</td>
                    <td style="text-align:right; color:#34d399;">${isDM ? `<input type="number" data-stock-field="physicalStock" data-id="${esc(c.id)}" value="${c.physicalStock}" class="sop20932-input" style="width:82px; text-align:right;">` : c.physicalStock}</td>
                    <td style="text-align:right; font-weight:700; color:${diff !== 0 ? '#fb7185' : 'var(--text-muted)'};">${diff > 0 ? `+${diff}` : diff}</td>
                    <td style="text-align:right; font-weight:700; color:${short > 0 ? '#fbbf24' : '#34d399'};">${short}</td>
                    <td>
                        <span class="sop20932-pill" style="${c.wlcStatus?.includes('पूर्ण') ? 'background:rgba(16,185,129,0.16); color:#34d399;' : 'background:rgba(244,63,94,0.16); color:#fb7185;'}">${esc(c.wlcStatus)}</span>
                        ${c.rmRemark ? `<div style="font-size:10.5px; color:#38bdf8; margin-top:3px;">RM: ${esc(c.rmRemark)}</div>` : ''}
                        ${isDM && diff !== 0 && !c.rmApproved ? `<button type="button" data-sop-action="dm-flag-wlc" data-id="${esc(c.id)}" class="sop20932-btn sop20932-btn-orange" style="margin-top:4px; padding:3px 8px; font-size:10.5px;">WLC सुधार RM को भेजें</button>` : ''}
                        ${!isDM && diff !== 0 && !c.rmApproved ? `<button type="button" data-sop-action="rm-fix-wlc" data-id="${esc(c.id)}" class="sop20932-btn sop20932-btn-sky" style="margin-top:4px; padding:3px 8px; font-size:10.5px;">WLC सुधार स्वीकृत करें</button>` : ''}
                    </td>
                </tr>
            `;
        }).join('');

        const demandBox = isDM ? `
            <div class="sop20932-card" style="border-color:rgba(249,115,22,0.4);">
                <div class="sop20932-toolbar">
                    <div>
                        <strong style="color:#fb923c; font-size:13.5px;">बिंदु 02 (DM बैतूल): आगामी 3 माह की कमी मांग RM अनुमोदन हेतु प्रेषित करें (1–5 तारीख)</strong>
                        <div style="font-size:12px; color:var(--text-muted);">कुल ${rows.length} प्रदायकेन्द्रों की 3-माह कमी: <strong style="color:#fbbf24;">${totalShort} MT</strong></div>
                    </div>
                    <span class="sop20932-pill" style="background:rgba(245,158,11,0.16); color:#fbbf24;">
                        ${state.dmDemandLetter.rmApproved ? 'RM द्वारा स्वीकृत' : state.dmDemandLetter.sentToRM ? 'RM अनुमोदन लंबित' : 'प्रेषण शेष'}
                    </span>
                </div>
                <div class="sop20932-grid-3" style="margin-top:12px; align-items:end;">
                    <div>
                        <label style="font-size:11px; color:var(--text-muted); display:block;">DM मांग पत्र क्रमांक</label>
                        <input id="inp-dm-demand-letter" type="text" value="${esc(state.dmDemandLetter.letterNo)}" class="sop20932-input" style="width:100%; margin-top:4px;">
                    </div>
                    <div>
                        <label style="font-size:11px; color:var(--text-muted); display:block;">प्रेषण दिनांक</label>
                        <input id="inp-dm-demand-date" type="date" value="${esc(state.dmDemandLetter.date)}" class="sop20932-input" style="width:100%; margin-top:4px;">
                    </div>
                    <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
                        <span style="font-size:11.5px; color:#38bdf8;">${state.dmDemandLetter.rmRemark ? `RM टीप: ${esc(state.dmDemandLetter.rmRemark)}` : ''}</span>
                        <button type="button" id="btn-dm-send-demand-rm" class="sop20932-btn sop20932-btn-orange">RM अनुमोदन हेतु भेजें</button>
                    </div>
                </div>
            </div>
        ` : `
            <div class="sop20932-card" style="border-color:rgba(14,165,233,0.4);">
                <div class="sop20932-toolbar">
                    <div>
                        <strong style="color:#38bdf8; font-size:13.5px;">बिंदु 02 (RM स्तर): मुख्यालय वितरण शाखा को समेकित कमी मांग प्रेषण (1–5 तारीख)</strong>
                        <div style="font-size:12px; color:var(--text-muted);">संभाग की कुल 3-माह कमी: <strong style="color:#fbbf24;">${totalShort} MT</strong></div>
                    </div>
                    <span class="sop20932-pill" style="${state.hqDemandLetter.sent ? 'background:rgba(16,185,129,0.16); color:#34d399;' : 'background:rgba(245,158,11,0.16); color:#fbbf24;'}">
                        ${state.hqDemandLetter.sent ? `मुख्यालय प्रेषित (${esc(state.hqDemandLetter.letterNo)})` : 'HQ प्रेषण लंबित'}
                    </span>
                </div>
                <div class="sop20932-grid-4" style="margin-top:12px; align-items:end;">
                    <div>
                        <label style="font-size:11px; color:var(--text-muted); display:block;">RM मांग पत्र क्र.</label>
                        <input id="inp-hq-letter" type="text" placeholder="RM/NRM/PDS/2026/412" value="${esc(state.hqDemandLetter.letterNo)}" class="sop20932-input" style="width:100%; margin-top:4px;">
                    </div>
                    <div>
                        <label style="font-size:11px; color:var(--text-muted); display:block;">प्रेषण दिनांक</label>
                        <input id="inp-hq-date" type="date" value="${esc(state.hqDemandLetter.date)}" class="sop20932-input" style="width:100%; margin-top:4px;">
                    </div>
                    <div>
                        <label style="font-size:11px; color:var(--text-muted); display:block;">मुख्यालय टीप</label>
                        <input id="inp-hq-remarks" type="text" value="${esc(state.hqDemandLetter.remarks)}" class="sop20932-input" style="width:100%; margin-top:4px;">
                    </div>
                    <button type="button" id="btn-rm-send-hq-demand" class="sop20932-btn sop20932-btn-sky">मुख्यालय प्रेषित करें</button>
                </div>
            </div>
        `;

        return `
            <div class="sop20932-card">
                <div class="sop20932-toolbar">
                    <div>
                        <div style="font-size:14px; font-weight:700; color:var(--text-main);">बिंदु 1 एवं 2: प्रदायकेन्द्रवार 3-माह स्टॉक, CSMS–भौतिक मिलान एवं कमी मांग</div>
                        <div style="font-size:12px; color:var(--text-muted);">${isDM ? 'बैतूल के 10 प्रदायकेन्द्रों का स्टॉक ऑनलाइन अद्यतन करें; अंतर होने पर WLC सुधार RM को भेजें।' : 'संभाग के प्रदायकेन्द्रों का CSMS-भौतिक अंतर सत्यापित कर WLC सुधार स्वीकृत करें।'}</div>
                    </div>
                    ${isDM ? '<button type="button" id="btn-open-add-center" class="sop20932-btn sop20932-btn-orange">+ प्रदायकेन्द्र जोड़ें</button>' : ''}
                </div>
                <div class="sop20932-table-wrap">
                    <table class="sop20932-table">
                        <thead>
                            <tr>
                                ${!isDM ? '<th>जिला</th>' : ''}
                                <th>प्रदायकेन्द्र / जिंस</th>
                                <th style="text-align:right;">3-माह आवंटन (MT)</th>
                                <th style="text-align:right;">CSMS स्टॉक</th>
                                <th style="text-align:right;">भौतिक स्टॉक</th>
                                <th style="text-align:right;">अंतर</th>
                                <th style="text-align:right;">कमी मांग</th>
                                <th>WLC / RM अनुमोदन</th>
                            </tr>
                        </thead>
                        <tbody>${trHtml}</tbody>
                        <tfoot>
                            <tr style="font-weight:700;">
                                <td colspan="${isDM ? 1 : 2}">कुल योग</td>
                                <td style="text-align:right;">${totalAlloc}</td>
                                <td></td>
                                <td style="text-align:right; color:#34d399;">${totalPhys}</td>
                                <td></td>
                                <td style="text-align:right; color:#fbbf24;">${totalShort} MT</td>
                                <td></td>
                            </tr>
                        </tfoot>
                    </table>
                </div>
            </div>
            ${demandBox}
        `;
    }

    function renderMovementFifoTab() {
        const isDM = state.role === 'DM';
        const orders = isDM ? state.movementOrders.filter(o => o.fromDistrict === state.selectedDistrict || o.toDistrict === state.selectedDistrict) : state.movementOrders;
        const intra = isDM ? state.intraDistrictTransfers.filter(t => t.district === state.selectedDistrict) : state.intraDistrictTransfers;

        const orderRows = orders.map(o => {
            const pct = o.orderedQty > 0 ? Math.min(100, Math.round((o.receivedQty / o.orderedQty) * 100)) : 0;
            return `
                <tr>
                    <td><strong>${esc(o.orderNo)}</strong><div style="font-size:11px; color:var(--text-muted);">जारी: ${esc(formatDateDDMMYYYY(o.issueDate))} | अंतिम: ${esc(formatDateDDMMYYYY(o.dueDate))}</div></td>
                    <td><strong style="color:#fb923c;">${esc(o.fromDistrict)}</strong> → <strong style="color:#34d399;">${esc(o.toDistrict)}</strong><div style="font-size:11px; color:var(--text-muted);">${esc(o.commodity)} | ${esc(o.transporter)}</div></td>
                    <td style="text-align:right;">${o.orderedQty} MT</td>
                    <td style="text-align:right; color:#67e8f9;">${o.dispatchedQty} MT</td>
                    <td style="text-align:right; color:#34d399;">${o.receivedQty} MT</td>
                    <td>${pct}%</td>
                    <td><span class="sop20932-pill" style="${o.status === 'विलंबित' ? 'background:rgba(244,63,94,0.16); color:#fb7185;' : 'background:rgba(14,165,233,0.16); color:#38bdf8;'}">${esc(o.status)}</span></td>
                </tr>
            `;
        }).join('');

        const intraRows = intra.map(t => `
            <tr>
                ${!isDM ? `<td style="font-weight:700; color:#38bdf8;">${esc(t.district)}</td>` : ''}
                <td><strong>${esc(t.fromCenter)}</strong> → <strong style="color:#34d399;">${esc(t.toCenter)}</strong><div style="font-size:11px; color:var(--text-muted);">${esc(t.commodity)} | ${t.qty} MT</div></td>
                <td style="color:#67e8f9;">${esc(t.cropYear)}</td>
                <td><span class="sop20932-pill" style="background:rgba(16,185,129,0.16); color:#34d399;">✓ 13 माह + FIFO</span></td>
                <td>
                    <span class="sop20932-pill" style="${t.rmApproval === 'RM स्वीकृत' ? 'background:rgba(16,185,129,0.16); color:#34d399;' : 'background:rgba(245,158,11,0.16); color:#fbbf24;'}">${esc(t.rmApproval)}</span>
                    ${t.approvalOrderNo ? `<div style="font-size:10.5px; color:var(--text-muted);">आदेश: ${esc(t.approvalOrderNo)}</div>` : ''}
                </td>
                <td>
                    ${!isDM && t.rmApproval !== 'RM स्वीकृत'
                        ? `<button type="button" data-sop-action="rm-approve-intra" data-id="${esc(t.id)}" class="sop20932-btn sop20932-btn-sky" style="padding:4px 9px; font-size:11px;">RM स्वीकृति जारी करें</button>`
                        : (t.rmApproval === 'RM स्वीकृत' ? '<span style="color:#34d399;">अधिकृत</span>' : '<span style="color:var(--text-muted);">RM अनुमोदन प्रतीक्षित</span>')}
                </td>
            </tr>
        `).join('');

        return `
            <div class="sop20932-card">
                <div class="sop20932-toolbar">
                    <div>
                        <div style="font-size:14px; font-weight:700; color:var(--text-main);">बिंदु 03: मुख्यालय अंतर-जिला परिवहन आदेश (माह की 6 से 10 तारीख)</div>
                        <div style="font-size:12px; color:var(--text-muted);">मुख्यालय वितरण शाखा से प्राप्त आदेश दर्ज करें; यह सीधे RM पर्यवेक्षण स्क्रीन पर दिखता है।</div>
                    </div>
                    <button type="button" id="btn-open-add-order" class="sop20932-btn sop20932-btn-orange">+ मुख्यालय आदेश दर्ज करें</button>
                </div>
                <div class="sop20932-table-wrap">
                    <table class="sop20932-table">
                        <thead><tr><th>आदेश क्र. / तिथि</th><th>प्रेषण → प्राप्ति जिला</th><th style="text-align:right;">आदेशित</th><th style="text-align:right;">प्रेषित</th><th style="text-align:right;">प्राप्त</th><th>प्रगति</th><th>स्थिति</th></tr></thead>
                        <tbody>${orderRows || '<tr><td colspan="7" style="text-align:center; color:var(--text-muted);">कोई आदेश दर्ज नहीं है।</td></tr>'}</tbody>
                    </table>
                </div>
            </div>
            <div class="sop20932-card">
                <div class="sop20932-toolbar">
                    <div>
                        <div style="font-size:14px; font-weight:700; color:var(--text-main);">बिंदु 04: मुख्यमंत्री अन्नदूत (13 माह उपलब्धता) एवं FIFO अंतर-प्रदायकेन्द्र परिवहन</div>
                        <div style="font-size:12px; color:var(--text-muted);">DM बैतूल का प्रस्ताव सीधे RM अनुमोदन इनबॉक्स में स्वीकृति हेतु पहुँचता है।</div>
                    </div>
                    ${isDM ? '<button type="button" id="btn-open-add-intra" class="sop20932-btn sop20932-btn-emerald">+ अंतर-प्रदायकेन्द्र प्रस्ताव भेजें</button>' : ''}
                </div>
                <div class="sop20932-table-wrap">
                    <table class="sop20932-table">
                        <thead><tr>${!isDM ? '<th>जिला</th>' : ''}<th>प्रेषण → प्राप्ति / मात्रा</th><th>उपार्जन वर्ष (FIFO)</th><th>13-माह अनुपालन</th><th>RM अनुमोदन स्थिति</th><th>कार्यवाही</th></tr></thead>
                        <tbody>${intraRows || '<tr><td colspan="6" style="text-align:center; color:var(--text-muted);">कोई प्रस्ताव दर्ज नहीं है।</td></tr>'}</tbody>
                    </table>
                </div>
            </div>
        `;
    }

    function renderCsmsQualityTab() {
        const isDM = state.role === 'DM';
        const orders = isDM ? state.movementOrders.filter(o => o.fromDistrict === state.selectedDistrict || o.toDistrict === state.selectedDistrict) : state.movementOrders;

        const cards = orders.map(o => `
            <div class="sop20932-card">
                <div class="sop20932-toolbar" style="border-bottom:1px solid rgba(71,85,105,0.4); padding-bottom:10px;">
                    <div>
                        <span class="sop20932-pill" style="background:rgba(14,165,233,0.18); color:#38bdf8;">${esc(o.orderNo)}</span>
                        <strong style="margin-left:8px; color:var(--text-main);">${esc(o.fromDistrict)} → ${esc(o.toDistrict)} (${esc(o.commodity)} - ${o.orderedQty} MT)</strong>
                    </div>
                    <div style="display:flex; gap:6px;">
                        <span class="sop20932-pill" style="${o.rmCsmsApproved ? 'background:rgba(16,185,129,0.16); color:#34d399;' : 'background:rgba(245,158,11,0.16); color:#fbbf24;'}">CSMS: ${o.rmCsmsApproved ? 'RM सत्यापित' : 'लंबित'}</span>
                        <span class="sop20932-pill" style="${o.rmQualityApproved ? 'background:rgba(16,185,129,0.16); color:#34d399;' : 'background:rgba(245,158,11,0.16); color:#fbbf24;'}">गुणवत्ता: ${o.rmQualityApproved ? 'RM स्वीकृत' : 'लंबित'}</span>
                    </div>
                </div>
                <div class="sop20932-grid-2" style="margin-top:12px;">
                    <div class="sop20932-card-inner">
                        <strong style="font-size:12.5px; color:#38bdf8;">बिंदु 05: CSMS पोर्टल प्रेषण/प्राप्ति प्रविष्टि</strong>
                        <div class="sop20932-grid-2" style="margin-top:8px;">
                            <div>
                                <label style="font-size:11px; color:var(--text-muted); display:block;">प्रेषित मात्रा (MT)</label>
                                <input type="number" data-mo-qty="dispatchedQty" data-id="${esc(o.id)}" value="${o.dispatchedQty}" class="sop20932-input" style="width:100%; margin-top:3px;">
                            </div>
                            <div>
                                <label style="font-size:11px; color:var(--text-muted); display:block;">प्राप्त मात्रा (MT)</label>
                                <input type="number" data-mo-qty="receivedQty" data-id="${esc(o.id)}" value="${o.receivedQty}" class="sop20932-input" style="width:100%; margin-top:3px;">
                            </div>
                        </div>
                        <div style="display:flex; gap:14px; flex-wrap:wrap; margin-top:10px; font-size:12px;">
                            <label style="display:flex; align-items:center; gap:6px; cursor:pointer;"><input type="checkbox" data-mo-check="csmsDispatchEntered" data-id="${esc(o.id)}" ${o.csmsDispatchEntered ? 'checked' : ''}> CSMS प्रेषण दर्ज</label>
                            <label style="display:flex; align-items:center; gap:6px; cursor:pointer;"><input type="checkbox" data-mo-check="csmsReceiptEntered" data-id="${esc(o.id)}" ${o.csmsReceiptEntered ? 'checked' : ''}> CSMS प्राप्ति दर्ज</label>
                        </div>
                        <div style="margin-top:10px;">
                            ${isDM
                                ? `<button type="button" data-sop-action="dm-submit-csms" data-id="${esc(o.id)}" class="sop20932-btn sop20932-btn-orange">CSMS रिपोर्ट RM को भेजें</button>`
                                : `<button type="button" data-sop-action="rm-force-csms" data-id="${esc(o.id)}" class="sop20932-btn sop20932-btn-sky">RM द्वारा CSMS सत्यापित करें</button>`}
                        </div>
                    </div>
                    <div class="sop20932-card-inner">
                        <strong style="font-size:12.5px; color:#fbbf24;">बिंदु 06: गुणवत्ता नियंत्रण (परिपत्र 423 / 06.01.2023) व स्टेक समिति</strong>
                        ${(() => {
                            const qd = ensureOrderQualityDetails(o);
                            const outColor = qd.partB.qualityOutcome === 'Beyond FSSAI' ? '#fb7185' : qd.partB.qualityOutcome === 'BRL' ? '#fbbf24' : '#34d399';
                            const outBg = qd.partB.qualityOutcome === 'Beyond FSSAI' ? 'rgba(244,63,94,0.16)' : qd.partB.qualityOutcome === 'BRL' ? 'rgba(245,158,11,0.16)' : 'rgba(16,185,129,0.16)';
                            return `
                        <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:6px;">
                            <span class="sop20932-pill" style="background:rgba(56,189,248,0.15); color:#38bdf8;">माध्यम: ${esc(qd.partB.transportMode)}</span>
                            <span class="sop20932-pill" style="background:${outBg}; color:${outColor};">गुणवत्ता: ${esc(qd.partB.qualityOutcome)}</span>
                            <span class="sop20932-pill" style="${qd.partA.allFourSigned ? 'background:rgba(16,185,129,0.16); color:#34d399;' : 'background:rgba(148,163,184,0.16); color:#cbd5e1;'}">4-सदस्य हस्ताक्षर: ${qd.partA.allFourSigned ? 'पूर्ण' : 'शेष'}</span>
                            ${qd.partA.stackFormatAttachment ? `<a href="${esc(qd.partA.stackFormatAttachment.url)}" target="_blank" class="sop20932-pill" style="background:rgba(16,185,129,0.16); color:#34d399; text-decoration:none;">📎 स्टेक प्रपत्र</a>` : ''}
                            ${qd.partB.analysisAttachment ? `<a href="${esc(qd.partB.analysisAttachment.url)}" target="_blank" class="sop20932-pill" style="background:rgba(245,158,11,0.16); color:#fbbf24; text-decoration:none;">📎 एनालिसिस रिपोर्ट</a>` : ''}
                        </div>`;
                        })()}
                        <div class="sop20932-grid-2" style="margin-top:8px;">
                            <div>
                                <label style="font-size:11px; color:var(--text-muted); display:block;">स्टेक क्रमांक / FAQ</label>
                                <input type="text" data-mo-text="stackNo" data-id="${esc(o.id)}" value="${esc(o.stackNo)}" class="sop20932-input" style="width:100%; margin-top:3px;">
                            </div>
                            <div>
                                <label style="font-size:11px; color:var(--text-muted); display:block;">न्यूनतम दूरी (किमी)</label>
                                <input type="number" data-mo-text="distanceKm" data-id="${esc(o.id)}" value="${esc(o.distanceKm || 0)}" class="sop20932-input" style="width:100%; margin-top:3px;">
                            </div>
                        </div>
                        <div style="margin-top:8px;">
                            <label style="font-size:11px; color:var(--text-muted); display:block;">स्टेक चयन समिति सदस्य (4 सदस्य सारांश)</label>
                            <input type="text" data-mo-text="committeeMembers" data-id="${esc(o.id)}" value="${esc(o.committeeMembers || '')}" class="sop20932-input" style="width:100%; margin-top:3px;">
                        </div>
                        <div style="display:flex; gap:14px; flex-wrap:wrap; margin-top:10px; font-size:12px;">
                            <label style="display:flex; align-items:center; gap:6px; cursor:pointer;"><input type="checkbox" data-mo-check="minDistanceVerified" data-id="${esc(o.id)}" ${o.minDistanceVerified ? 'checked' : ''}> न्यूनतम दूरी सत्यापित</label>
                            <label style="display:flex; align-items:center; gap:6px; cursor:pointer;"><input type="checkbox" data-mo-check="stackCommitteeVerified" data-id="${esc(o.id)}" ${o.stackCommitteeVerified ? 'checked' : ''}> समिति FAQ प्रमाणित</label>
                        </div>
                        <div style="margin-top:10px; display:flex; gap:8px; flex-wrap:wrap;">
                            <button type="button" data-sop-action="open-quality-423" data-id="${esc(o.id)}" onclick="event.stopPropagation(); if(window.Sop20932Module){window.Sop20932Module.openQuality423('${esc(o.id)}');}" class="sop20932-btn sop20932-btn-slate">📋 परिपत्र 423 (भाग A व B) विवरण</button>
                            ${isDM
                                ? `<button type="button" data-sop-action="dm-submit-quality" data-id="${esc(o.id)}" class="sop20932-btn sop20932-btn-orange">गुणवत्ता प्रमाणन RM को भेजें</button>`
                                : `<button type="button" data-sop-action="rm-approve-quality" data-id="${esc(o.id)}" class="sop20932-btn sop20932-btn-emerald">गुणवत्ता निरीक्षण स्वीकृत करें</button>`}
                        </div>
                    </div>
                </div>
            </div>
        `).join('');

        return cards || '<div class="sop20932-card" style="text-align:center; padding:24px; color:var(--text-muted);">कोई आदेश उपलब्ध नहीं है।</div>';
    }

    function renderReviewActionTab() {
        const isDM = state.role === 'DM';
        const dist = state.selectedDistrict;
        const myMon = state.monthlyReview.dmSubmissions?.[dist] || { dispatched: 0, received: 0, inTransit: 0, note: '', submitted: false, rmApproved: false, rmRemark: '' };
        const extList = isDM ? state.extensionRequests.filter(e => e.district === dist) : state.extensionRequests;
        const transList = isDM ? state.transporterActions.filter(t => t.district === dist) : state.transporterActions;

        const monthlyDistRows = Object.entries(state.monthlyReview.dmSubmissions || {}).map(([dName, s]) => `
            <div class="sop20932-card-inner" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
                <div><strong>${esc(dName)}</strong> <span style="font-size:11px; color:var(--text-muted);">प्रेषित: ${s.dispatched} MT | प्राप्त: ${s.received} MT | मार्गस्थ: ${s.inTransit} MT</span></div>
                <span class="sop20932-pill" style="${s.rmApproved ? 'background:rgba(16,185,129,0.16); color:#34d399;' : 'background:rgba(245,158,11,0.16); color:#fbbf24;'}">${s.rmApproved ? '✓ RM स्वीकृत' : s.submitted ? 'RM अनुमोदन लंबित' : 'DM प्रविष्टि शेष'}</span>
            </div>
        `).join('');

        const extCards = extList.map(e => `
            <div class="sop20932-card-inner">
                <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px;">
                    <div>
                        <span class="sop20932-pill" style="background:rgba(234,88,12,0.18); color:#fb923c;">${esc(e.district)}</span>
                        <strong style="margin-left:6px;">आदेश क्र. ${esc(e.orderNo)}</strong>
                        <div style="font-size:11.5px; color:var(--text-muted); margin-top:4px;">मूल तिथि: ${esc(formatDateDDMMYYYY(e.originalDueDate))} → प्रस्तावित विस्तार: <strong style="color:#fbbf24;">${esc(formatDateDDMMYYYY(e.requestedDate))}</strong></div>
                        <div style="font-size:12px; margin-top:4px;"><strong>DM कारण:</strong> ${esc(e.reason)}</div>
                        ${e.rmOpinion ? `<div style="font-size:12px; color:#38bdf8; margin-top:4px;"><strong>RM अभिमत/कार्यवाही:</strong> ${esc(e.rmOpinion)}</div>` : ''}
                    </div>
                    <span class="sop20932-pill" style="background:rgba(245,158,11,0.16); color:#fbbf24;">${esc(e.status)}</span>
                </div>
                ${!isDM && e.status === 'RM अनुमोदन लंबित' ? `
                    <div style="display:flex; flex-wrap:wrap; gap:8px; margin-top:10px; padding-top:8px; border-top:1px solid rgba(71,85,105,0.4);">
                        <input type="text" id="rm-opinion-${esc(e.id)}" class="sop20932-input" style="flex:1; min-width:200px;" placeholder="RM अभिमत / स्पष्टीकरण दर्ज करें..." />
                        <button type="button" data-sop-action="rm-forward-ext" data-id="${esc(e.id)}" class="sop20932-btn sop20932-btn-sky">अभिमत सहित HQ अग्रेषित</button>
                        <button type="button" data-sop-action="rm-action-dm" data-id="${esc(e.id)}" class="sop20932-btn sop20932-btn-rose">DM पर कार्यवाही प्रस्तावित</button>
                    </div>
                ` : ''}
            </div>
        `).join('');

        const transRows = transList.map(t => `
            <tr>
                ${!isDM ? `<td style="font-weight:700; color:#38bdf8;">${esc(t.district)}</td>` : ''}
                <td><strong>${esc(t.transporter)}</strong><div style="font-size:11px; color:var(--text-muted);">आदेश: ${esc(t.orderNo)} | विलंब: ${t.delayDays} दिवस</div></td>
                <td><span class="sop20932-pill" style="${t.dmActionStatus === 'कार्यवाही नहीं की गई' ? 'background:rgba(244,63,94,0.16); color:#fb7185;' : 'background:rgba(16,185,129,0.16); color:#34d399;'}">${esc(t.dmActionStatus)}</span><div style="font-size:11px; color:var(--text-muted); margin-top:3px;">शास्ति: ₹${Number(t.dmPenaltyAmount || 0).toLocaleString('en-IN')}</div></td>
                <td>${esc(t.dmNote)}</td>
                <td>
                    <div style="font-weight:600; color:${t.rmReviewStatus.includes('स्वीकृत') || t.rmDirectAction ? '#34d399' : '#fbbf24'};">${esc(t.rmDirectAction ? `RM कार्यवाही: ${t.rmDirectAction}` : t.rmReviewStatus)}</div>
                    ${!isDM && !t.rmDirectAction && !t.rmReviewStatus.includes('स्वीकृत')
                        ? (t.dmActionStatus === 'कार्यवाही नहीं की गई'
                            ? `<button type="button" data-sop-action="rm-direct-transporter" data-id="${esc(t.id)}" class="sop20932-btn sop20932-btn-rose" style="margin-top:4px; padding:4px 8px; font-size:11px;">RM स्तर से स्वतः कार्यवाही</button>`
                            : `<button type="button" data-sop-action="rm-approve-transporter" data-id="${esc(t.id)}" class="sop20932-btn sop20932-btn-sky" style="margin-top:4px; padding:4px 8px; font-size:11px;">DM कार्यवाही मान्य</button>`)
                        : ''}
                </td>
            </tr>
        `).join('');

        return `
            <div class="sop20932-card">
                <div class="sop20932-toolbar">
                    <div>
                        <div style="font-size:14px; font-weight:700; color:var(--text-main);">बिंदु 07: मासिक समीक्षा — DM प्रेषित/प्राप्त पुष्टि एवं RM कार्यवाही विवरण</div>
                        <div style="font-size:12px; color:var(--text-muted);">DM माह के आंकड़े पुष्ट कर RM को भेजें; RM कार्यवाही विवरण मुख्यालय प्रेषित करेंगे।</div>
                    </div>
                    <span class="sop20932-pill" style="${state.monthlyReview.sentToHQ ? 'background:rgba(16,185,129,0.16); color:#34d399;' : 'background:rgba(245,158,11,0.16); color:#fbbf24;'}">
                        ${state.monthlyReview.sentToHQ ? `मुख्यालय प्रेषित (${esc(state.monthlyReview.hqLetterNo)})` : 'कार्यवाही विवरण लंबित'}
                    </span>
                </div>
                <div class="sop20932-grid-2" style="margin-top:12px;">
                    ${isDM ? `
                        <div class="sop20932-card-inner">
                            <strong style="font-size:12.5px; color:#fb923c;">DM ${esc(dist)} — मासिक खाद्यान्न मिलान प्रविष्टि</strong>
                            <div class="sop20932-grid-3" style="margin-top:8px;">
                                <div><label style="font-size:11px; color:var(--text-muted);">कुल प्रेषित (MT)</label><input id="inp-dm-mon-disp" type="number" value="${myMon.dispatched}" class="sop20932-input" style="width:100%; margin-top:3px;"></div>
                                <div><label style="font-size:11px; color:var(--text-muted);">कुल प्राप्त (MT)</label><input id="inp-dm-mon-recv" type="number" value="${myMon.received}" class="sop20932-input" style="width:100%; margin-top:3px;"></div>
                                <div><label style="font-size:11px; color:var(--text-muted);">मार्गस्थ (MT)</label><input id="inp-dm-mon-tran" type="number" value="${myMon.inTransit}" class="sop20932-input" style="width:100%; margin-top:3px;"></div>
                            </div>
                            <div style="margin-top:8px;"><label style="font-size:11px; color:var(--text-muted);">DM सत्यापन टीप</label><input id="inp-dm-mon-note" type="text" value="${esc(myMon.note)}" class="sop20932-input" style="width:100%; margin-top:3px;"></div>
                            <div style="display:flex; justify-content:space-between; align-items:center; margin-top:10px;">
                                <span style="font-size:11.5px; color:${myMon.rmApproved ? '#34d399' : '#fbbf24'};">${myMon.rmApproved ? 'RM द्वारा स्वीकृत' : myMon.submitted ? 'RM अनुमोदन लंबित' : 'प्रेषण शेष'}</span>
                                <button type="button" id="btn-dm-submit-monthly" class="sop20932-btn sop20932-btn-orange">मासिक पुष्टि RM को भेजें</button>
                            </div>
                        </div>
                    ` : `<div style="display:flex; flex-direction:column; gap:8px;">${monthlyDistRows}</div>`}
                    <div class="sop20932-card-inner">
                        <div class="sop20932-grid-2">
                            <div><label style="font-size:11px; color:var(--text-muted);">समीक्षा बैठक दिनांक</label><input id="inp-rev-date" type="date" value="${esc(state.monthlyReview.meetingDate)}" ${isDM ? 'disabled' : ''} class="sop20932-input" style="width:100%; margin-top:3px;"></div>
                            <div><label style="font-size:11px; color:var(--text-muted);">मुख्यालय प्रेषण पत्र क्र.</label><input id="inp-rev-letter" type="text" value="${esc(state.monthlyReview.hqLetterNo)}" ${isDM ? 'disabled' : ''} class="sop20932-input" style="width:100%; margin-top:3px;" placeholder="RM/NRM/REV/2026/..."></div>
                        </div>
                        <div style="margin-top:8px;"><label style="font-size:11px; color:var(--text-muted);">संभागीय समीक्षा कार्यवाही विवरण (Minutes)</label><textarea id="inp-rev-minutes" rows="3" ${isDM ? 'disabled' : ''} class="sop20932-input" style="width:100%; margin-top:3px;">${esc(state.monthlyReview.minutesText)}</textarea></div>
                        ${!isDM ? '<button type="button" id="btn-rm-send-minutes" class="sop20932-btn sop20932-btn-sky" style="margin-top:8px;">कार्यवाही विवरण मुख्यालय को प्रेषित करें</button>' : '<div style="font-size:11px; color:var(--text-muted); margin-top:6px;">* कार्यवाही विवरण का संपादन व मुख्यालय प्रेषण RM स्तर से किया जाता है।</div>'}
                    </div>
                </div>
            </div>

            <div class="sop20932-card">
                <div class="sop20932-toolbar">
                    <div>
                        <div style="font-size:14px; font-weight:700; color:var(--text-main);">बिंदु 08: परिवहन अवधि विस्तार अनुरोध एवं समय-सीमा उल्लंघन कार्यवाही</div>
                        <div style="font-size:12px; color:var(--text-muted);">DM बैतूल की अवधि विस्तार रिक्वेस्ट सीधे RM अनुमोदन इनबॉक्स में पहुँचती है।</div>
                    </div>
                    ${isDM ? '<button type="button" id="btn-open-add-ext" class="sop20932-btn sop20932-btn-orange">+ अवधि विस्तार रिक्वेस्ट भेजें</button>' : ''}
                </div>
                <div style="display:flex; flex-direction:column; gap:10px; margin-top:12px;">${extCards || '<div style="text-align:center; padding:16px; color:var(--text-muted);">कोई अवधि विस्तार प्रकरण लंबित नहीं है।</div>'}</div>
            </div>

            <div class="sop20932-card">
                <div class="sop20932-toolbar">
                    <div>
                        <div style="font-size:14px; font-weight:700; color:var(--text-main);">बिंदु 09: विलंबित परिवहनकर्ताओं के विरुद्ध कार्यवाही समीक्षा (DM → RM)</div>
                        <div style="font-size:12px; color:var(--text-muted);">DM कार्यवाही RM अनुमोदन हेतु दिखती है; कार्यवाही न होने पर RM स्वतः कार्यवाही दर्ज कर सकते हैं।</div>
                    </div>
                    ${isDM ? '<button type="button" id="btn-open-add-trans" class="sop20932-btn sop20932-btn-rose">+ परिवहनकर्ता कार्यवाही दर्ज करें</button>' : ''}
                </div>
                <div class="sop20932-table-wrap">
                    <table class="sop20932-table">
                        <thead><tr>${!isDM ? '<th>जिला</th>' : ''}<th>परिवहनकर्ता / आदेश</th><th>DM कार्यवाही व शास्ति</th><th>विवरण</th><th>RM अनुमोदन / स्वतः कार्यवाही</th></tr></thead>
                        <tbody>${transRows || '<tr><td colspan="5" style="text-align:center; color:var(--text-muted);">कोई प्रकरण दर्ज नहीं है।</td></tr>'}</tbody>
                    </table>
                </div>
            </div>
        `;
    }

    function buildOfficialDocumentHtml() {
        const cfg = state.printConfig || getFallbackInitialState().printConfig;
        const isDM = state.role === 'DM';
        const dist = state.selectedDistrict;
        const officeTitle = isDM ? `जिला कार्यालय, ${dist}` : 'क्षेत्रीय कार्यालय, नर्मदापुरम संभाग';
        const senderDesig = isDM
            ? `जिला प्रबंधक<br/>म.प्र. स्टेट सिविल सप्लाईज कॉर्पोरेशन लि., जिला ${dist}`
            : 'क्षेत्रीय प्रबंधक<br/>म.प्र. स्टेट सिविल सप्लाईज कॉर्पोरेशन लि., नर्मदापुरम संभाग';

        const recipientHtml = cfg.recipient === 'HO'
            ? '<strong>महाप्रबंधक (वितरण),</strong><br/>म.प्र. स्टेट सिविल सप्लाईज कॉर्पोरेशन लि.,<br/>मुख्यालय भोपाल।'
            : '<strong>क्षेत्रीय प्रबंधक,</strong><br/>म.प्र. स्टेट सिविल सप्लाईज कॉर्पोरेशन लि.,<br/>क्षेत्रीय कार्यालय नर्मदापुरम संभाग (म.प्र.)';

        const statuses = computePointStatuses();
        const scopedCenters = isDM ? state.stockCenters.filter(c => c.district === dist) : state.stockCenters;
        const scopedOrders = isDM ? state.movementOrders.filter(o => o.fromDistrict === dist || o.toDistrict === dist) : state.movementOrders;
        const scopedIntra = isDM ? state.intraDistrictTransfers.filter(t => t.district === dist) : state.intraDistrictTransfers;
        const scopedExt = isDM ? state.extensionRequests.filter(e => e.district === dist) : state.extensionRequests;
        const scopedTrans = isDM ? state.transporterActions.filter(t => t.district === dist) : state.transporterActions;

        const subjects = {
            full_sop: `सार्वजनिक वितरण प्रणाली अंतर्गत खाद्यान्न उठाव एवं वितरण पर्यवेक्षण SOP (20932) का संपूर्ण 9-बिंदु अनुपालन प्रतिवेदन (${state.cycle})।`,
            stock_demand: `आगामी 3 माह (${state.cycle}) के आवंटन अनुसार प्रदायकेन्द्रवार स्टॉक, CSMS–भौतिक मिलान एवं कमी की मांग प्रेषण बाबत (बिंदु 1–2)।`,
            fifo_proposal: `मुख्यमंत्री अन्नदूत योजना (13 माह उपलब्धता) एवं FIFO पद्धति अनुसार जिले के भीतर अंतर-प्रदायकेन्द्र खाद्यान्न परिवहन प्रस्ताव / स्वीकृति (बिंदु 4)।`,
            csms_quality: `मुख्यालय परिवहन आदेशों के विरुद्ध CSMS पोर्टल प्रविष्टि एवं स्टेक चयन समिति गुणवत्ता निरीक्षण प्रमाणन प्रतिवेदन (बिंदु 5–6)।`,
            monthly_review: `संभागान्तर्गत जिलों की मासिक समीक्षा बैठक — खाद्यान्न प्रेषित/प्राप्त पुष्टि एवं कार्यवाही विवरण प्रेषण बाबत (बिंदु 7)।`,
            extension_transporter: `परिवहन अवधि विस्तार अनुरोध एवं विलंबित परिवहनकर्ताओं के विरुद्ध की गई कार्यवाही का प्रतिवेदन (बिंदु 8–9)।`
        };

        let bodyContent = '';

        if (cfg.reportType === 'full_sop') {
            const totalShortfall = scopedCenters.reduce((a, b) => a + Math.max(0, Number(b.alloc3m) - Number(b.physicalStock)), 0);
            const sopRows = OFFICIAL_SOP_POINTS.map(p => {
                let detail = '';
                if (p.id === 1) detail = `कुल प्रदायकेन्द्र: ${scopedCenters.length} | CSMS–भौतिक अंतर: ${scopedCenters.filter(c => c.csmsStock !== c.physicalStock).length} केंद्र`;
                else if (p.id === 2) detail = `कुल 3-माह कमी: ${totalShortfall} MT | पत्र क्र.: ${isDM ? (state.dmDemandLetter.letterNo || '-') : (state.hqDemandLetter.letterNo || '-')}`;
                else if (p.id === 3) detail = `सक्रिय मुख्यालय आदेश: ${scopedOrders.length} | विलंबित: ${scopedOrders.filter(o => o.status === 'विलंबित').length}`;
                else if (p.id === 4) detail = `13-माह FIFO प्रस्ताव: ${scopedIntra.length} | RM स्वीकृत: ${scopedIntra.filter(t => t.rmApproval === 'RM स्वीकृत').length}`;
                else if (p.id === 5) detail = `CSMS प्रेषण पूर्ण: ${scopedOrders.filter(o => o.csmsDispatchEntered).length}/${scopedOrders.length} | प्राप्ति पूर्ण: ${scopedOrders.filter(o => o.csmsReceiptEntered).length}/${scopedOrders.length}`;
                else if (p.id === 6) detail = `स्टेक चयन समिति FAQ प्रमाणित: ${scopedOrders.filter(o => o.stackCommitteeVerified).length}/${scopedOrders.length}`;
                else if (p.id === 7) detail = `मासिक समीक्षा दिनांक: ${formatDateDDMMYYYY(state.monthlyReview.meetingDate)} | मुख्यालय प्रेषण: ${state.monthlyReview.sentToHQ ? 'हाँ' : 'लंबित'}`;
                else if (p.id === 8) detail = `अवधि विस्तार प्रकरण: ${scopedExt.length} | लंबित: ${scopedExt.filter(e => e.status === 'RM अनुमोदन लंबित').length}`;
                else if (p.id === 9) detail = `विलंबित परिवहनकर्ता प्रकरण: ${scopedTrans.length} | कुल शास्ति: ₹${scopedTrans.reduce((a, b) => a + Number(b.dmPenaltyAmount || 0), 0).toLocaleString('en-IN')}`;
                return `<tr><td style="text-align:center;font-weight:700;">0${p.id}</td><td><strong>${esc(p.title)}</strong><br/><span style="color:#475569;font-size:10.5px;">समय-सीमा: ${esc(p.window)}</span></td><td>${esc(detail)}</td><td style="font-weight:700;color:${statuses[p.id] === 'पूर्ण' ? '#047857' : '#b45309'};">${esc(statuses[p.id])}</td></tr>`;
            }).join('');

            const stockMini = scopedCenters.map((c, idx) => `<tr><td style="text-align:center;">${idx + 1}</td><td>${esc(c.center)} (${esc(c.commodity)})</td><td style="text-align:right;">${c.alloc3m}</td><td style="text-align:right;">${c.csmsStock}</td><td style="text-align:right;">${c.physicalStock}</td><td style="text-align:right;">${c.csmsStock - c.physicalStock}</td><td style="text-align:right;font-weight:700;">${Math.max(0, c.alloc3m - c.physicalStock)}</td><td>${esc(c.wlcStatus)}</td></tr>`).join('');

            bodyContent = `
                <p style="margin:8px 0 10px;font-size:12px;line-height:1.6;">उपरोक्त विषयान्तर्गत मुख्यालय के संदर्भित परिपत्र क्र. वितरण/20932/2026-27/494 दिनांक 07/12/2026 के निर्देशानुसार माह <strong>${esc(state.cycle)}</strong> हेतु ${esc(officeTitle)} का बिंदुवार पीडीएस SOP अनुपालन प्रतिवेदन निम्नानुसार सादर प्रेषित है:—</p>
                <h4 style="margin:10px 0 6px;font-size:12.5px;font-weight:700;">भाग-अ: 9-बिंदु पीडीएस SOP अनुपालन सारणी</h4>
                <table><thead><tr><th style="width:42px;">क्र.</th><th>SOP बिंदु एवं समय-सीमा</th><th>भरा गया अद्यतन विवरण</th><th style="width:110px;">वर्तमान स्थिति</th></tr></thead><tbody>${sopRows}</tbody></table>
                <h4 style="margin:14px 0 6px;font-size:12.5px;font-weight:700;">भाग-ब: प्रदायकेन्द्रवार 3-माह स्टॉक एवं कमी विवरण (MT में)</h4>
                <table><thead><tr><th style="width:32px;">क्र.</th><th>प्रदायकेन्द्र / जिंस</th><th>3-माह आवंटन</th><th>CSMS स्टॉक</th><th>भौतिक स्टॉक</th><th>अंतर</th><th>कमी मांग</th><th>WLC स्थिति</th></tr></thead><tbody>${stockMini}</tbody></table>
            `;
        } else if (cfg.reportType === 'stock_demand') {
            const totalAlloc = scopedCenters.reduce((a, b) => a + Number(b.alloc3m || 0), 0);
            const totalCsms = scopedCenters.reduce((a, b) => a + Number(b.csmsStock || 0), 0);
            const totalPhys = scopedCenters.reduce((a, b) => a + Number(b.physicalStock || 0), 0);
            const totalShort = scopedCenters.reduce((a, b) => a + Math.max(0, Number(b.alloc3m) - Number(b.physicalStock)), 0);
            const rows = scopedCenters.map((c, idx) => `<tr><td style="text-align:center;">${idx + 1}</td>${!isDM ? `<td>${esc(c.district)}</td>` : ''}<td>${esc(c.center)}</td><td style="text-align:center;">${esc(c.commodity)}</td><td style="text-align:right;">${c.alloc3m}</td><td style="text-align:right;">${c.csmsStock}</td><td style="text-align:right;">${c.physicalStock}</td><td style="text-align:right;">${c.csmsStock - c.physicalStock}</td><td style="text-align:right;font-weight:700;">${Math.max(0, c.alloc3m - c.physicalStock)}</td><td>${esc(c.wlcStatus)}</td></tr>`).join('');
            bodyContent = `
                <p style="margin:8px 0 10px;font-size:12px;line-height:1.6;">संदर्भित SOP के बिंदु क्रमांक 01 एवं 02 के अनुपालन में आगामी 3 माह (<strong>${esc(state.cycle)}</strong>) के आवंटन अनुसार प्रदायकेन्द्रवार उपलब्ध वास्तविक भौतिक स्टॉक, CSMS पोर्टल स्टॉक से अंतर तथा कमी की मांग (माह की 1 से 5 तारीख के अंतर्गत) निम्नानुसार सादर प्रेषित है:—</p>
                <table><thead><tr><th>क्र.</th>${!isDM ? '<th>जिला</th>' : ''}<th>प्रदायकेन्द्र</th><th>जिंस</th><th>3-माह आवंटन (MT)</th><th>CSMS स्टॉक</th><th>भौतिक स्टॉक</th><th>अंतर</th><th>कमी मांग (MT)</th><th>WLC स्थिति</th></tr></thead><tbody>${rows}</tbody><tfoot><tr style="font-weight:700;background:#f8fafc;"><td colspan="${isDM ? 3 : 4}" style="text-align:right;">कुल योग (MT)</td><td style="text-align:right;">${totalAlloc}</td><td style="text-align:right;">${totalCsms}</td><td style="text-align:right;">${totalPhys}</td><td style="text-align:right;">${totalCsms - totalPhys}</td><td style="text-align:right;">${totalShort}</td><td></td></tr></tfoot></table>
            `;
        } else if (cfg.reportType === 'fifo_proposal') {
            const rows = scopedIntra.map((t, idx) => `<tr><td style="text-align:center;">${idx + 1}</td><td>${esc(t.district)}</td><td>${esc(t.fromCenter)}</td><td>${esc(t.toCenter)}</td><td style="text-align:center;">${esc(t.commodity)}</td><td style="text-align:right;font-weight:700;">${t.qty} MT</td><td>${esc(t.cropYear)}</td><td>${esc(t.rmApproval)} ${t.approvalOrderNo ? `(${esc(t.approvalOrderNo)})` : ''}</td></tr>`).join('');
            bodyContent = `
                <p style="margin:8px 0 10px;font-size:12px;line-height:1.6;">संदर्भित SOP के बिंदु क्रमांक 04 एवं शासन की मुख्यमंत्री अन्नदूत योजना अंतर्गत जिले के प्रदायकेन्द्रों में 13 माह की खाद्यान्न उपलब्धता सुनिश्चित करते हुए फीफो (FIFO) पद्धति के अनुसार जिले के भीतर एक प्रदायकेन्द्र से दूसरे प्रदायकेन्द्र में खाद्यान्न परिवहन का प्रस्ताव / स्वीकृति विवरण निम्नानुसार है:—</p>
                <table><thead><tr><th>क्र.</th><th>जिला</th><th>प्रेषण प्रदायकेन्द्र</th><th>प्राप्ति प्रदायकेन्द्र</th><th>जिंस</th><th>मात्रा</th><th>उपार्जन वर्ष (FIFO)</th><th>RM स्वीकृति / आदेश क्र.</th></tr></thead><tbody>${rows || '<tr><td colspan="8" style="text-align:center;">कोई प्रस्ताव दर्ज नहीं है।</td></tr>'}</tbody></table>
            `;
        } else if (cfg.reportType === 'csms_quality') {
            const rows = scopedOrders.map((o, idx) => {
                const qd = ensureOrderQualityDetails(o);
                const extra = [
                    qd.partA.warehouseName ? `गोदाम: ${qd.partA.warehouseName}` : '',
                    qd.partA.cropYear ? `वर्ष: ${qd.partA.cropYear}` : '',
                    `माध्यम: ${qd.partB.transportMode} | परिणाम: ${qd.partB.qualityOutcome}`,
                    qd.partB.qualityOutcome === 'BRL' && qd.partB.upgradationBillAmount > 0 ? `अपग्रेडेशन व्यय: ₹${qd.partB.upgradationBillAmount}` : '',
                    qd.partB.qualityOutcome === 'Beyond FSSAI' && qd.partB.jtcDccProposalRef ? `JTC/DCC: ${qd.partB.jtcDccProposalRef}` : ''
                ].filter(Boolean).join('<br/>');
                return `<tr><td style="text-align:center;">${idx + 1}</td><td><strong>${esc(o.orderNo)}</strong><br/>अंतिम: ${esc(formatDateDDMMYYYY(o.dueDate))}</td><td>${esc(o.fromDistrict)} → ${esc(o.toDistrict)}<br/>(${esc(o.commodity)})</td><td style="text-align:right;">${o.orderedQty} / ${o.dispatchedQty} / ${o.receivedQty}</td><td>प्रेषण: ${o.csmsDispatchEntered ? 'दर्ज' : 'लंबित'}<br/>प्राप्ति: ${o.csmsReceiptEntered ? 'दर्ज' : 'लंबित'}</td><td>${esc(o.stackNo)}<br/>दूरी: ${o.distanceKm || '-'} किमी</td><td>${esc(o.committeeMembers || '-')}<br/><strong>${o.stackCommitteeVerified ? 'FAQ मानक प्रमाणित' : 'लंबित'}</strong>${extra ? `<br/><span style="font-size:10.5px;">${extra}</span>` : ''}</td></tr>`;
            }).join('');
            bodyContent = `
                <p style="margin:8px 0 10px;font-size:12px;line-height:1.6;">संदर्भित SOP के बिंदु क्रमांक 05 एवं 06 के अनुपालन में मुख्यालय द्वारा जारी अंतर-जिला परिवहन आदेशों की CSMS ऑनलाइन प्रविष्टि, न्यूनतम दूरी-न्यूनतम व्यय अनुपालन एवं स्टेक चयन समिति द्वारा किए गए गुणवत्ता निरीक्षण का प्रमाणित प्रतिवेदन निम्नानुसार है:—</p>
                <table><thead><tr><th>क्र.</th><th>आदेश क्र. / समय-सीमा</th><th>जिला (प्रेषण → प्राप्ति)</th><th>आदेशित/प्रेषित/प्राप्त (MT)</th><th>CSMS स्थिति</th><th>स्टेक व न्यूनतम दूरी</th><th>स्टेक चयन समिति व FAQ प्रमाणन</th></tr></thead><tbody>${rows || '<tr><td colspan="7" style="text-align:center;">कोई आदेश उपलब्ध नहीं है।</td></tr>'}</tbody></table>
            `;
        } else if (cfg.reportType === 'monthly_review') {
            const rows = Object.entries(state.monthlyReview.dmSubmissions || {}).map(([dName, s], idx) => `<tr><td style="text-align:center;">${idx + 1}</td><td style="font-weight:700;">${esc(dName)}</td><td style="text-align:right;">${s.dispatched} MT</td><td style="text-align:right;">${s.received} MT</td><td style="text-align:right;">${s.inTransit} MT</td><td>${esc(s.note)}</td><td>${s.rmApproved ? 'RM सत्यापित' : s.submitted ? 'DM द्वारा पुष्ट' : 'लंबित'}</td></tr>`).join('');
            bodyContent = `
                <p style="margin:8px 0 10px;font-size:12px;line-height:1.6;">संदर्भित SOP के बिंदु क्रमांक 07 के अनुपालन में माह <strong>${esc(state.cycle)}</strong> हेतु दिनांक <strong>${esc(formatDateDDMMYYYY(state.monthlyReview.meetingDate))}</strong> को आयोजित मासिक समीक्षा बैठक (स्थान: ${esc(state.monthlyReview.venue)}) में जिलेवार प्रेषित एवं प्राप्त खाद्यान्न की पुष्टि एवं कार्यवाही विवरण निम्नानुसार सादर प्रेषित है:—</p>
                <table><thead><tr><th>क्र.</th><th>जिला</th><th>कुल प्रेषित</th><th>कुल प्राप्त</th><th>मार्गस्थ</th><th>DM सत्यापन टीप</th><th>पुष्टि स्थिति</th></tr></thead><tbody>${rows}</tbody></table>
                <div style="margin-top:12px;padding:10px;border:1px solid #334155;background:#f8fafc;font-size:12px;"><strong>समीक्षा बैठक कार्यवाही विवरण (Minutes of Meeting):</strong><br/><div style="margin-top:4px;line-height:1.6;">${esc(state.monthlyReview.minutesText)}</div></div>
            `;
        } else if (cfg.reportType === 'extension_transporter') {
            const extRows = scopedExt.map((e, idx) => `<tr><td style="text-align:center;">${idx + 1}</td><td>${esc(e.district)}</td><td><strong>${esc(e.orderNo)}</strong></td><td>${esc(formatDateDDMMYYYY(e.originalDueDate))} → ${esc(formatDateDDMMYYYY(e.requestedDate))}</td><td>${esc(e.reason)}</td><td>${esc(e.status)} ${e.rmOpinion ? `<br/><em>RM अभिमत: ${esc(e.rmOpinion)}</em>` : ''}</td></tr>`).join('');
            const trRows = scopedTrans.map((t, idx) => `<tr><td style="text-align:center;">${idx + 1}</td><td>${esc(t.district)}</td><td><strong>${esc(t.transporter)}</strong><br/>आदेश: ${esc(t.orderNo)}</td><td style="text-align:center;">${t.delayDays} दिवस</td><td>${esc(t.dmActionStatus)} (शास्ति: ₹${Number(t.dmPenaltyAmount || 0).toLocaleString('en-IN')})<br/>${esc(t.dmNote)}</td><td>${esc(t.rmDirectAction ? `RM स्वतः कार्यवाही: ${t.rmDirectAction}` : t.rmReviewStatus)}</td></tr>`).join('');
            bodyContent = `
                <p style="margin:8px 0 10px;font-size:12px;line-height:1.6;">संदर्भित SOP के बिंदु क्रमांक 08 एवं 09 के अनुपालन में परिवहन अवधि विस्तार अनुरोध तथा समय-सीमा में कार्य न करने वाले परिवहनकर्ताओं के विरुद्ध की गई कार्यवाही का प्रतिवेदन निम्नानुसार सादर प्रेषित है:—</p>
                <h4 style="margin:10px 0 6px;font-size:12.5px;font-weight:700;">1. परिवहन अवधि विस्तार अनुरोध / समय-सीमा उल्लंघन विवरण (बिंदु 08)</h4>
                <table><thead><tr><th>क्र.</th><th>जिला</th><th>आदेश क्र.</th><th>मूल → प्रस्तावित तिथि</th><th>विशेष परिस्थिति का कारण</th><th>RM अभिमत / स्थिति</th></tr></thead><tbody>${extRows || '<tr><td colspan="6" style="text-align:center;">कोई अवधि विस्तार प्रकरण नहीं।</td></tr>'}</tbody></table>
                <h4 style="margin:14px 0 6px;font-size:12.5px;font-weight:700;">2. विलंबित परिवहनकर्ताओं के विरुद्ध कार्यवाही विवरण (बिंदु 09)</h4>
                <table><thead><tr><th>क्र.</th><th>जिला</th><th>परिवहनकर्ता / आदेश</th><th>विलंब</th><th>DM द्वारा की गई कार्यवाही व शास्ति</th><th>RM समीक्षा / स्वतः कार्यवाही</th></tr></thead><tbody>${trRows || '<tr><td colspan="6" style="text-align:center;">कोई परिवहनकर्ता प्रकरण नहीं।</td></tr>'}</tbody></table>
            `;
        }

        const copyToHtml = cfg.includeCopyTo ? `
            <div class="avoid-break" style="margin-top:20px;border-top:1px dashed #64748b;padding-top:10px;font-size:11.5px;">
                <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
                    <span><strong>पृ. क्रमांक:</strong> ${esc(cfg.letterNo)}</span>
                    <span><strong>दिनांक:</strong> ${esc(formatDateDDMMYYYY(cfg.letterDate))}</span>
                </div>
                <strong>प्रतिलिपि:— सूचनार्थ एवं आवश्यक कार्यवाही हेतु:</strong>
                <ol style="margin:4px 0 0 18px;padding:0;line-height:1.5;">
                    ${cfg.recipient === 'RM'
                        ? `<li>महाप्रबंधक (वितरण), म.प्र. स्टेट सिविल सप्लाईज कॉर्पोरेशन लि., मुख्यालय भोपाल।</li><li>समस्त प्रदायकेन्द्र प्रभारी, जिला ${esc(dist)}।</li>`
                        : '<li>महाप्रबंधक (वितरण), म.प्र. स्टेट सिविल सप्लाईज कॉर्पोरेशन लि., मुख्यालय भोपाल।</li><li>तकनीकी निर्देशक, एनआईसी भोपाल (CSMS पोर्टल अद्यतन हेतु)।</li><li>जिला प्रबंधक, जिला कार्यालय बैतूल।</li>'}
                </ol>
            </div>
        ` : '';

        return `
            <div style="max-width:820px;margin:0 auto;padding:18px 22px;background:#ffffff;color:#0f172a;">
                <div style="text-align:center;border-bottom:2px solid #0f172a;padding-bottom:8px;">
                    <div style="font-size:17px;font-weight:800;letter-spacing:0.2px;">मध्यप्रदेश स्टेट सिविल सप्लाईज कॉर्पोरेशन लि.</div>
                    <div style="font-size:13.5px;font-weight:700;margin-top:2px;">${esc(officeTitle)}</div>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;font-size:12px;">
                    <div><strong>${esc(cfg.letterNo)}</strong></div>
                    <div><strong>दिनांक:</strong> ${esc(formatDateDDMMYYYY(cfg.letterDate))}</div>
                </div>
                <div style="margin-top:12px;font-size:12px;line-height:1.5;">
                    <div>प्रति,</div>
                    <div style="margin-left:28px;margin-top:2px;">${recipientHtml}</div>
                </div>
                <div style="margin-top:12px;font-size:12px;line-height:1.55;">
                    <div><strong>विषय:—</strong> ${esc(subjects[cfg.reportType] || subjects.full_sop)}</div>
                    <div style="margin-top:4px;"><strong>संदर्भ:—</strong> मुख्यालय भोपाल का पत्र क्रमांक/वितरण/20932/2026-27/494, दिनांक 07/12/2026।</div>
                </div>
                <div style="margin-top:10px;">${bodyContent}</div>
                <div class="avoid-break" style="margin-top:34px;display:flex;justify-content:flex-end;align-items:flex-end;">
                    <div style="text-align:center;min-width:240px;font-size:12px;line-height:1.5;">
                        <div style="height:36px;"></div>
                        <div style="border-top:1px solid #334155;padding-top:4px;font-weight:700;">
                            ${cfg.officerName ? `(${esc(cfg.officerName)})<br/>` : ''}
                            ${senderDesig}
                        </div>
                    </div>
                </div>
                ${copyToHtml}
            </div>
        `;
    }

    function renderPrintCenterTab() {
        const cfg = state.printConfig || getFallbackInitialState().printConfig;
        const previewHtml = buildOfficialDocumentHtml();
        return `
            <div class="sop20932-card">
                <div class="sop20932-toolbar" style="border-bottom:1px solid rgba(71,85,105,0.4); padding-bottom:10px;">
                    <div>
                        <div style="font-size:14px; font-weight:700; color:var(--text-main);">प्रिंट एवं PDF प्रतिवेदन केंद्र (RM / मुख्यालय को हस्ताक्षर उपरांत प्रेषण हेतु)</div>
                        <div style="font-size:12px; color:var(--text-muted);">संपूर्ण SOP अथवा कोई भी विशिष्ट रिपोर्ट सफेद A4 शासकीय पत्र प्रारूप में प्रिंट या PDF के रूप में सेव करें।</div>
                    </div>
                    <div style="display:flex; flex-wrap:wrap; gap:8px;">
                        <button type="button" id="btn-print-official-pdf" class="sop20932-btn sop20932-btn-orange">🖨️ प्रिंट / PDF सेव करें (A4)</button>
                        <button type="button" id="btn-download-printable-html" class="sop20932-btn sop20932-btn-emerald">⬇️ प्रिंट फाइल डाउनलोड (.html)</button>
                    </div>
                </div>
                <div class="sop20932-grid-3" style="margin-top:12px;">
                    <div>
                        <label style="font-size:11px; color:var(--text-muted); display:block;">प्रतिवेदन का प्रकार चुनें</label>
                        <select id="sel-print-report-type" class="sop20932-input" style="width:100%; margin-top:4px;">
                            <option value="full_sop" ${cfg.reportType === 'full_sop' ? 'selected' : ''}>1. संपूर्ण 9-बिंदु भरा हुआ SOP प्रतिवेदन</option>
                            <option value="stock_demand" ${cfg.reportType === 'stock_demand' ? 'selected' : ''}>2. 3-माह स्टॉक, WLC व कमी मांग पत्र (बिंदु 1–2)</option>
                            <option value="fifo_proposal" ${cfg.reportType === 'fifo_proposal' ? 'selected' : ''}>3. 13-माह अन्नदूत FIFO परिवहन प्रस्ताव (बिंदु 4)</option>
                            <option value="csms_quality" ${cfg.reportType === 'csms_quality' ? 'selected' : ''}>4. CSMS व स्टेक चयन समिति गुणवत्ता रिपोर्ट (बिंदु 5–6)</option>
                            <option value="monthly_review" ${cfg.reportType === 'monthly_review' ? 'selected' : ''}>5. मासिक समीक्षा पुष्टि / कार्यवाही विवरण (बिंदु 7)</option>
                            <option value="extension_transporter" ${cfg.reportType === 'extension_transporter' ? 'selected' : ''}>6. अवधि विस्तार एवं परिवहनकर्ता कार्यवाही (बिंदु 8–9)</option>
                        </select>
                    </div>
                    <div>
                        <label style="font-size:11px; color:var(--text-muted); display:block;">प्रेषित किया जाना है (प्रति)</label>
                        <select id="sel-print-recipient" class="sop20932-input" style="width:100%; margin-top:4px;">
                            <option value="RM" ${cfg.recipient === 'RM' ? 'selected' : ''}>क्षेत्रीय प्रबंधक (RM नर्मदापुरम)</option>
                            <option value="HO" ${cfg.recipient === 'HO' ? 'selected' : ''}>महाप्रबंधक (वितरण), मुख्यालय भोपाल</option>
                        </select>
                    </div>
                    <div>
                        <label style="font-size:11px; color:var(--text-muted); display:block;">पत्र क्रमांक</label>
                        <input id="inp-print-letter-no" type="text" value="${esc(cfg.letterNo)}" class="sop20932-input" style="width:100%; margin-top:4px;">
                    </div>
                    <div>
                        <label style="font-size:11px; color:var(--text-muted); display:block;">पत्र दिनांक</label>
                        <input id="inp-print-letter-date" type="date" value="${esc(cfg.letterDate)}" class="sop20932-input" style="width:100%; margin-top:4px;">
                    </div>
                    <div>
                        <label style="font-size:11px; color:var(--text-muted); display:block;">हस्ताक्षरकर्ता का नाम (वैकल्पिक)</label>
                        <input id="inp-print-officer" type="text" value="${esc(cfg.officerName)}" placeholder="उदा. श्री विख्यात हिंडोलिया" class="sop20932-input" style="width:100%; margin-top:4px;">
                    </div>
                    <div style="display:flex; align-items:flex-end;">
                        <label style="display:flex; align-items:center; gap:8px; font-size:12px; cursor:pointer; color:var(--text-main);">
                            <input id="chk-print-copyto" type="checkbox" ${cfg.includeCopyTo ? 'checked' : ''}> पृष्ठांकन / प्रतिलिपि शामिल करें
                        </label>
                    </div>
                </div>
            </div>
            <div class="sop20932-card" style="overflow-x:auto; background:#0f172a;">
                <div class="a4-paper" style="max-width:820px; min-width:680px; margin:0 auto; border-radius:6px; box-shadow:0 12px 32px rgba(0,0,0,0.45);">
                    ${previewHtml}
                </div>
            </div>
        `;
    }

    function renderAll() {
        const root = document.getElementById('sop20932Root');
        if (!root) return;

        let tabHtml = '';
        if (state.activeTab === 'approval_inbox') tabHtml = renderApprovalInboxTab();
        else if (state.activeTab === 'overview') tabHtml = renderOverviewTab();
        else if (state.activeTab === 'stock_demand') tabHtml = renderStockDemandTab();
        else if (state.activeTab === 'movement_fifo') tabHtml = renderMovementFifoTab();
        else if (state.activeTab === 'csms_quality') tabHtml = renderCsmsQualityTab();
        else if (state.activeTab === 'review_action') tabHtml = renderReviewActionTab();
        else if (state.activeTab === 'print_center') tabHtml = renderPrintCenterTab();

        root.innerHTML = `
            ${renderToolbarAndBanner()}
            ${renderKPIs()}
            ${renderTabsBar()}
            <div id="sop20932TabBody" style="display:flex; flex-direction:column; gap:14px;">${tabHtml}</div>
        `;
    }

    function ensureSopModalElement() {
        let modal = document.getElementById('modalSop20932');
        if (!modal) {
            modal = document.createElement('div');
            modal.className = 'superv-modal-overlay';
            modal.id = 'modalSop20932';
            modal.innerHTML = `
                <div class="superv-modal-box" style="max-width:780px;">
                    <div class="superv-modal-header">
                        <h3 style="margin:0; font-size:16px; color:var(--text-main);" id="sop20932ModalTitle">विवरण</h3>
                        <button type="button" class="btn btn-secondary btn-sm" id="sop20932ModalCloseBtn">✕ बंद करें</button>
                    </div>
                    <div class="superv-modal-body" id="sop20932ModalBody" style="padding:20px;"></div>
                </div>
            `;
            document.body.appendChild(modal);
        } else if (modal.parentElement !== document.body) {
            document.body.appendChild(modal);
        }
        bindModalListeners(modal);
        return modal;
    }

    function openSopModal(title, html) {
        const modal = ensureSopModalElement();
        const titleEl = document.getElementById('sop20932ModalTitle');
        const bodyEl = document.getElementById('sop20932ModalBody');
        if (!titleEl || !bodyEl || !modal) return;
        titleEl.textContent = title;
        bodyEl.innerHTML = html;
        modal.classList.add('open');
        modal.style.position = 'fixed';
        modal.style.inset = '0';
        modal.style.display = 'flex';
        modal.style.alignItems = 'center';
        modal.style.justifyContent = 'center';
        modal.style.background = 'rgba(4, 8, 15, 0.88)';
        modal.style.opacity = '1';
        modal.style.pointerEvents = 'auto';
        modal.style.zIndex = '99999';
    }

    function closeSopModal() {
        const modal = document.getElementById('modalSop20932');
        if (modal) {
            modal.classList.remove('open');
            modal.style.display = 'none';
            modal.style.opacity = '';
            modal.style.pointerEvents = '';
        }
    }

    function openQuality423Modal(orderId) {
        const o = state.movementOrders.find(x => String(x.id) === String(orderId));
        if (!o) {
            toast('आदेश विवरण नहीं मिला, कृपया पेज रीफ़्रेश करें।', 'warn');
            return;
        }
        try {
            const qd = ensureOrderQualityDetails(o);
            const pA = qd.partA;
            const pB = qd.partB;
            const replRows = (pA.stackReplacements || []).map((r, i) => `
                <div style="font-size:11.5px; padding:6px 8px; border-radius:6px; background:rgba(15,23,42,0.55); border:1px solid rgba(71,85,105,0.4);">
                    <strong>#${i + 1} (${esc(formatDateDDMMYYYY(r.date))}):</strong> ${esc(r.oldStackNo)} → <strong>${esc(r.newStackNo)}</strong> | कारण: ${esc(r.reason)} | पुनः हस्ताक्षर: ${r.reSigned ? 'हाँ' : 'नहीं'}
                </div>
            `).join('');
            openSopModal(`परिपत्र 423 (06/01/2023) गुणवत्ता विवरण — ${esc(o.orderNo)} (${esc(o.fromDistrict)} → ${esc(o.toDistrict)})`, `
                <form id="sop-form-quality-423" data-order-id="${esc(o.id)}" style="display:flex; flex-direction:column; gap:14px;">
                    <div style="padding:12px; border-radius:10px; background:rgba(14,165,233,0.08); border:1px solid rgba(56,189,248,0.35);">
                        <div style="font-weight:700; color:#38bdf8; margin-bottom:8px;">भाग A — प्रेषणकर्ता जिला प्रक्रिया (कंडिका A.1–7 एवं बिंदु 5.i–vi)</div>
                        <div class="sop20932-grid-3">
                            <div><label style="font-size:11px; color:var(--text-muted);">वेयरहाउस / गोदाम का नाम</label><input name="warehouseName" value="${esc(pA.warehouseName)}" class="sop20932-input" style="width:100%; margin-top:3px;"></div>
                            <div><label style="font-size:11px; color:var(--text-muted);">उपार्जन वर्ष</label><input name="cropYear" value="${esc(pA.cropYear)}" placeholder="RMS/KMS 2025-26" class="sop20932-input" style="width:100%; margin-top:3px;"></div>
                            <div><label style="font-size:11px; color:var(--text-muted);">चयनित स्टेक नं.</label><input name="stackNo" value="${esc(o.stackNo)}" class="sop20932-input" style="width:100%; margin-top:3px;"></div>
                        </div>
                        <div class="sop20932-grid-2" style="margin-top:8px;">
                            <div><label style="font-size:11px; color:var(--text-muted);">1. जिला आपूर्ति अधिकारी/नियंत्रक (नोडल)</label><input name="dsoName" value="${esc(pA.dsoName)}" class="sop20932-input" style="width:100%; margin-top:3px;"></div>
                            <div><label style="font-size:11px; color:var(--text-muted);">2. संबंधित जिला प्रबंधक (DM)</label><input name="dmName" value="${esc(pA.dmName)}" class="sop20932-input" style="width:100%; margin-top:3px;"></div>
                            <div><label style="font-size:11px; color:var(--text-muted);">3. ब्रांच मैनेजर, मप्रवेलॉका (MPWLC/CWC)</label><input name="mpwlcManagerName" value="${esc(pA.mpwlcManagerName)}" class="sop20932-input" style="width:100%; margin-top:3px;"></div>
                            <div><label style="font-size:11px; color:var(--text-muted);">4. क्षेत्रीय प्रबंधक (RM) प्रतिनिधि</label><input name="rmRepName" value="${esc(pA.rmRepName)}" class="sop20932-input" style="width:100%; margin-top:3px;"></div>
                        </div>
                        <div style="display:flex; gap:14px; flex-wrap:wrap; margin-top:10px; font-size:12px;">
                            <label style="display:flex; align-items:center; gap:6px;"><input type="checkbox" name="fifoFollowed" ${pA.fifoFollowed ? 'checked' : ''}> FIFO पालन किया गया</label>
                            <label style="display:flex; align-items:center; gap:6px;"><input type="checkbox" name="allFourSigned" ${pA.allFourSigned ? 'checked' : ''}> सभी 4 सदस्यों के अनिवार्य हस्ताक्षर पूर्ण</label>
                        </div>
                        <div class="sop20932-grid-2" style="margin-top:8px;">
                            <div><label style="font-size:11px; color:var(--text-muted);">FIFO अपवाद कारण (केवल BRL होने पर)</label><input name="fifoBypassReason" value="${esc(pA.fifoBypassReason)}" class="sop20932-input" style="width:100%; margin-top:3px;"></div>
                            <div><label style="font-size:11px; color:var(--text-muted);">प्रदायकेन्द्र / QI / MPWLC लिखित सूचना दिनांक</label><input name="intimationDate" type="date" value="${esc(pA.intimationDate)}" class="sop20932-input" style="width:100%; margin-top:3px;"></div>
                        </div>
                        <div style="margin-top:10px; padding:8px; border-radius:8px; background:rgba(15,23,42,0.45); border:1px dashed rgba(56,189,248,0.35);">
                            <label style="font-size:11px; color:#38bdf8; display:block; font-weight:700;">📎 हस्ताक्षरित स्टेक चयन प्रपत्र (PDF/Image अपलोड करें, अधिकतम 3.5 MB)</label>
                            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap; margin-top:6px;">
                                <input type="file" accept=".pdf,image/*" data-sop-upload="stack_format" data-order-id="${esc(o.id)}" style="font-size:11.5px; color:var(--text-main);">
                                <span id="lbl-upload-stack_format" style="font-size:11.5px; color:#34d399;">${pA.stackFormatAttachment && pA.stackFormatAttachment.url ? `<a href="${esc(pA.stackFormatAttachment.url)}" target="_blank" style="color:#34d399;">✓ ${esc(pA.stackFormatAttachment.originalName || 'फ़ाइल देखें')}</a>` : 'कोई फ़ाइल संलग्न नहीं'}</span>
                            </div>
                        </div>
                        <div style="margin-top:10px; padding:8px; border-radius:8px; background:rgba(15,23,42,0.4); border:1px solid rgba(71,85,105,0.4);">
                            <div style="font-size:11.5px; font-weight:700; color:#fbbf24; margin-bottom:6px;">कंडिका A.7: स्टेक परिवर्तन / पुनः चयन लॉग (यदि अपरिहार्य कारण से स्टेक बदला गया हो)</div>
                            <div style="display:flex; flex-direction:column; gap:4px; margin-bottom:6px;">${replRows || '<span style="font-size:11px; color:var(--text-muted);">कोई स्टेक परिवर्तन दर्ज नहीं।</span>'}</div>
                            <div class="sop20932-grid-3">
                                <input name="replOldStack" placeholder="पुराना स्टेक नं." class="sop20932-input">
                                <input name="replNewStack" placeholder="नया स्टेक नं." class="sop20932-input">
                                <input name="replReason" placeholder="अपरिहार्य कारण" class="sop20932-input">
                            </div>
                            <label style="display:flex; align-items:center; gap:6px; margin-top:6px; font-size:11.5px;"><input type="checkbox" name="replReSigned"> नए स्टेक पर समिति के पुनः हस्ताक्षर पूर्ण</label>
                        </div>
                        <div style="margin-top:10px; padding:8px; border-radius:8px; background:rgba(244,63,94,0.07); border:1px solid rgba(244,63,94,0.3);">
                            <div style="font-size:11.5px; font-weight:700; color:#fb7185; margin-bottom:6px;">बिंदु 5.i–vi: प्राप्तकर्ता शिकायत पर प्रेषक DM की कार्यवाही</div>
                            <label style="display:flex; align-items:center; gap:6px; font-size:12px; margin-bottom:6px;"><input type="checkbox" name="dispatchedFromApprovedStack" ${pA.dispatchedFromApprovedStack ? 'checked' : ''}> परिवहन चयनित स्टेक सूची के अनुसार ही हुआ</label>
                            <div class="sop20932-grid-2">
                                <input name="hqProposalRef" value="${esc(pA.hqProposalRef)}" placeholder="कर्मचारी उत्तरदायित्व / HQ प्रस्ताव क्र." class="sop20932-input">
                                <input name="accountabilityNote" value="${esc(pA.accountabilityNote)}" placeholder="उत्तरदायित्व / मिलिंग नीति टीप" class="sop20932-input">
                                <select name="millerActionStatus" class="sop20932-input">
                                    <option value="लागू नहीं" ${pA.millerActionStatus === 'लागू नहीं' ? 'selected' : ''}>मिलर कार्यवाही: लागू नहीं</option>
                                    <option value="मिलर से FAQ प्रतिस्थापन प्रक्रियाधीन" ${pA.millerActionStatus === 'मिलर से FAQ प्रतिस्थापन प्रक्रियाधीन' ? 'selected' : ''}>मिलर से FAQ प्रतिस्थापन प्रक्रियाधीन</option>
                                    <option value="मिलिंग नीति अंतर्गत कार्यवाही प्रस्तावित" ${pA.millerActionStatus === 'मिलिंग नीति अंतर्गत कार्यवाही प्रस्तावित' ? 'selected' : ''}>मिलिंग नीति अंतर्गत कार्यवाही प्रस्तावित</option>
                                </select>
                                <input name="agencyRecoveryAmount" type="number" min="0" value="${pA.agencyRecoveryAmount || 0}" placeholder="भंडारण एजेंसी वसूली राशि (₹)" class="sop20932-input">
                            </div>
                            <input name="agencyRecoveryStatus" value="${esc(pA.agencyRecoveryStatus)}" placeholder="भंडारण एजेंसी / वेयरहाउस देयक वसूली स्थिति" class="sop20932-input" style="width:100%; margin-top:6px;">
                        </div>
                    </div>

                    <div style="padding:12px; border-radius:10px; background:rgba(245,158,11,0.08); border:1px solid rgba(245,158,11,0.35);">
                        <div style="font-weight:700; color:#fbbf24; margin-bottom:8px;">भाग B — प्राप्तकर्ता जिला प्रक्रिया (कंडिका B.1–3 एवं बिंदु 4.I–VII)</div>
                        <div class="sop20932-grid-2">
                            <div><label style="font-size:11px; color:var(--text-muted);">परिवहन माध्यम</label><select name="transportMode" class="sop20932-input" style="width:100%; margin-top:3px;"><option value="LRT" ${pB.transportMode === 'LRT' ? 'selected' : ''}>LRT (ट्रक द्वारा)</option><option value="रैक" ${pB.transportMode === 'रैक' ? 'selected' : ''}>रैक द्वारा (DM स्वयं परीक्षण)</option></select></div>
                            <div><label style="font-size:11px; color:var(--text-muted);">गुणवत्ता परीक्षण परिणाम</label><select name="qualityOutcome" class="sop20932-input" style="width:100%; margin-top:3px;"><option value="FAQ मानक" ${pB.qualityOutcome === 'FAQ मानक' ? 'selected' : ''}>FAQ मानक (स्वीकृत)</option><option value="BRL" ${pB.qualityOutcome === 'BRL' ? 'selected' : ''}>BRL (निम्न गुणवत्ता - अपग्रेडेशन/प्रतिस्थापन)</option><option value="Beyond FSSAI" ${pB.qualityOutcome === 'Beyond FSSAI' ? 'selected' : ''}>Beyond FSSAI (JTC / DCC प्रस्ताव)</option></select></div>
                        </div>
                        <label style="display:flex; align-items:center; gap:6px; margin-top:8px; font-size:12px;"><input type="checkbox" name="unloadedSeparately" ${pB.unloadedSeparately ? 'checked' : ''}> Non-FAQ होने पर ट्रक वापस न कर गोदाम में पृथक भंडारण व 2 सैंपल लिए गए</label>
                        <div class="sop20932-grid-3" style="margin-top:8px;">
                            <div><label style="font-size:11px; color:var(--text-muted);">सैंपल-1 एनालिसिस रिपोर्ट दिनांक</label><input name="sample1ReportDate" type="date" value="${esc(pB.sample1ReportDate)}" class="sop20932-input" style="width:100%; margin-top:3px;"></div>
                            <div><label style="font-size:11px; color:var(--text-muted);">प्रेषक DM को ई-मेल दिनांक</label><input name="sample1EmailToSenderDate" type="date" value="${esc(pB.sample1EmailToSenderDate)}" class="sop20932-input" style="width:100%; margin-top:3px;"></div>
                            <div><label style="font-size:11px; color:var(--text-muted);">सैंपल-2 जिला कार्यालय जमा क्र.</label><input name="sample2DistrictDepositRef" value="${esc(pB.sample2DistrictDepositRef)}" class="sop20932-input" style="width:100%; margin-top:3px;"></div>
                        </div>
                        <div style="margin-top:10px; padding:8px; border-radius:8px; background:rgba(15,23,42,0.45); border:1px solid rgba(245,158,11,0.3);">
                            <div style="font-size:11.5px; font-weight:700; color:#fbbf24; margin-bottom:6px;">BRL निराकरण (CMR: मिलर/टैग-स्टेंसिल एवं गेहूँ/मोटा अनाज: भंडारण एजेंसी)</div>
                            <div class="sop20932-grid-3">
                                <input name="millerName" value="${esc(pB.millerName)}" placeholder="मिलर का नाम (CMR)" class="sop20932-input">
                                <input name="lotNo" value="${esc(pB.lotNo)}" placeholder="लॉट नं. (टैग/स्टेंसिल)" class="sop20932-input">
                                <input name="storageAgencyName" value="${esc(pB.storageAgencyName)}" placeholder="भंडारण एजेंसी / वेयरहाउस (गेहूँ)" class="sop20932-input">
                            </div>
                            <div style="display:flex; gap:14px; flex-wrap:wrap; margin-top:8px; font-size:12px;">
                                <label style="display:flex; align-items:center; gap:6px;"><input type="checkbox" name="millerReplacedFaq" ${pB.millerReplacedFaq ? 'checked' : ''}> मिलर द्वारा FAQ CMR उपलब्ध कराया गया</label>
                                <label style="display:flex; align-items:center; gap:6px;"><input type="checkbox" name="upgradedByReceiver" ${pB.upgradedByReceiver ? 'checked' : ''}> प्राप्तकर्ता DM द्वारा अपग्रेडेशन कराया गया</label>
                            </div>
                            <div class="sop20932-grid-3" style="margin-top:8px;">
                                <div><label style="font-size:11px; color:var(--text-muted);">अपग्रेडेशन व्यय बिल राशि (₹)</label><input name="upgradationBillAmount" type="number" min="0" value="${pB.upgradationBillAmount || 0}" class="sop20932-input" style="width:100%; margin-top:3px;"></div>
                                <div><label style="font-size:11px; color:var(--text-muted);">प्रेषक DM को वसूली बिल प्रेषण दिनांक</label><input name="recoverySentToSenderDate" type="date" value="${esc(pB.recoverySentToSenderDate)}" class="sop20932-input" style="width:100%; margin-top:3px;"></div>
                                <div><label style="font-size:11px; color:var(--text-muted);">02-09-2022 समिति पुनः परीक्षण दिनांक</label><input name="retestCommitteeDate" type="date" value="${esc(pB.retestCommitteeDate)}" class="sop20932-input" style="width:100%; margin-top:3px;"></div>
                            </div>
                            <label style="display:flex; align-items:center; gap:6px; margin-top:6px; font-size:12px;"><input type="checkbox" name="retestPassed" ${pB.retestPassed ? 'checked' : ''}> 02-09-2022 समिति द्वारा अपग्रेडेड खाद्यान्न FAQ प्रमाणित (PDS वितरण हेतु)</label>
                        </div>
                        <div style="margin-top:10px; padding:8px; border-radius:8px; background:rgba(244,63,94,0.08); border:1px solid rgba(244,63,94,0.3);">
                            <div style="font-size:11.5px; font-weight:700; color:#fb7185; margin-bottom:6px;">Beyond FSSAI निराकरण (बिंदु 4.VII एवं 5.v–vi)</div>
                            <div class="sop20932-grid-3">
                                <input name="jtcDccProposalRef" value="${esc(pB.jtcDccProposalRef)}" placeholder="JTC (DCC) HQ प्रस्ताव पत्र क्र." class="sop20932-input">
                                <input name="jtcDccProposalDate" type="date" value="${esc(pB.jtcDccProposalDate)}" class="sop20932-input">
                                <input name="hqDisposalStatus" value="${esc(pB.hqDisposalStatus)}" placeholder="HQ निराकरण / नीलामी स्थिति" class="sop20932-input">
                            </div>
                            <div class="sop20932-grid-2" style="margin-top:6px;">
                                <input name="lossAmount" type="number" min="0" value="${pB.lossAmount || 0}" placeholder="निर्धारित हानि राशि (₹)" class="sop20932-input">
                                <input name="recoveryOrderRef" value="${esc(pB.recoveryOrderRef)}" placeholder="हानि वसूली आदेश क्र. / मिलर प्रतिस्थापन" class="sop20932-input">
                            </div>
                        </div>
                        <div style="margin-top:10px; padding:8px; border-radius:8px; background:rgba(15,23,42,0.45); border:1px dashed rgba(245,158,11,0.35);">
                            <label style="font-size:11px; color:#fbbf24; display:block; font-weight:700;">📎 एनालिसिस रिपोर्ट / JTC-DCC प्रस्ताव (PDF/Image अपलोड करें, अधिकतम 3.5 MB)</label>
                            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap; margin-top:6px;">
                                <input type="file" accept=".pdf,image/*" data-sop-upload="analysis_report" data-order-id="${esc(o.id)}" style="font-size:11.5px; color:var(--text-main);">
                                <span id="lbl-upload-analysis_report" style="font-size:11.5px; color:#34d399;">${pB.analysisAttachment && pB.analysisAttachment.url ? `<a href="${esc(pB.analysisAttachment.url)}" target="_blank" style="color:#34d399;">✓ ${esc(pB.analysisAttachment.originalName || 'फ़ाइल देखें')}</a>` : 'कोई फ़ाइल संलग्न नहीं'}</span>
                            </div>
                        </div>
                    </div>
                    <div style="display:flex; justify-content:flex-end; gap:8px;">
                        <button type="submit" class="sop20932-btn sop20932-btn-emerald">भाग A व B विवरण सहेजें</button>
                    </div>
                </form>
            `);
        } catch (err) {
            console.error('Error opening Circular 423 modal:', err);
            toast('मॉडल खोलने में त्रुटि: ' + err.message, 'danger');
        }
    }

    function showOfficialSopModal() {
        const items = OFFICIAL_SOP_POINTS.map(p => `
            <div class="sop20932-card-inner" style="margin-bottom:8px;">
                <div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                    <strong style="color:#fb923c;">बिंदु 0${p.id}: ${esc(p.title)}</strong>
                    <span class="sop20932-pill" style="background:rgba(245,158,11,0.15); color:#fbbf24;">${esc(p.window)}</span>
                </div>
                <div style="font-size:12px; margin-top:4px;"><strong style="color:#fb923c;">DM:</strong> ${esc(p.dmRole)}</div>
                <div style="font-size:12px; margin-top:2px;"><strong style="color:#38bdf8;">RM:</strong> ${esc(p.rmRole)}</div>
            </div>
        `).join('');
        openSopModal('मूल SOP संदर्भ — पत्र क्र. वितरण/20932/2026-27/494 (दिनांक 07/12/2026)', `
            <div class="sop20932-card-inner" style="margin-bottom:10px; border-color:rgba(14,165,233,0.4);">
                <strong>मध्यप्रदेश स्टेट सिविल सप्लाईज कॉर्पोरेशन लि., मुख्यालय भोपाल</strong><br/>
                <span style="font-size:12px; color:var(--text-muted);">विषय: सार्वजनिक वितरण प्रणाली अंतर्गत खाद्यान्न उठाव एवं वितरण से संबंधित कार्य के पर्यवेक्षण हेतु SOP (अनुराग वर्मा, प्रबंध संचालक)</span>
            </div>
            ${items}
        `);
    }

    function triggerOfficialPrint() {
        const printRoot = document.getElementById('official-print-root');
        if (printRoot) {
            printRoot.innerHTML = buildOfficialDocumentHtml();
        }
        document.body.classList.add('printing-sop20932');
        const cleanup = () => {
            document.body.classList.remove('printing-sop20932');
            window.removeEventListener('afterprint', cleanup);
        };
        window.addEventListener('afterprint', cleanup);
        window.print();
        setTimeout(cleanup, 1500);
    }

    function downloadStandalonePrintableHtml() {
        const docHtml = buildOfficialDocumentHtml();
        const cfg = state.printConfig || getFallbackInitialState().printConfig;
        const fullHtml = `<!DOCTYPE html><html lang="hi"><head><meta charset="UTF-8"><title>MPSCSC SOP 20932 Report</title><style>body{margin:0;padding:12px;background:#fff;color:#0f172a;font-family:"Noto Sans Devanagari","Segoe UI",sans-serif;}table{border-collapse:collapse;width:100%;}th,td{border:1px solid #334155;padding:6px 8px;font-size:11.5px;vertical-align:top;}th{background:#f1f5f9;font-weight:700;}.avoid-break{page-break-inside:avoid;}@page{size:A4 portrait;margin:12mm;}</style></head><body>${docHtml}<script>window.onload=function(){window.print();};<\/script></body></html>`;
        const blob = new Blob([fullHtml], { type: 'text/html;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `MPSCSC_SOP_20932_${cfg.reportType}_${state.selectedDistrict}.html`;
        a.click();
        URL.revokeObjectURL(url);
        toast('प्रिंट करने योग्य A4 फाइल डाउनलोड हो गई।');
    }

    async function handleRmDecide(approvalId, dec, remark, orderNo) {
        const apr = state.approvals.find(a => a.id === approvalId);
        if (!apr) return;
        applyRmDecisionLocal(apr, dec, remark, orderNo);
        saveLocalState();
        renderAll();

        try {
            const res = await fetch(`/api/supervision/sop20932/approvals/${encodeURIComponent(approvalId)}/decide`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ cycle: state.cycle, decision: dec, remark, orderNo })
            });
            if (res.ok) {
                const data = await res.json();
                if (data && data.success && data.state) {
                    state = { ...state, ...data.state, role: state.role, activeTab: state.activeTab, inboxFilter: state.inboxFilter, syncStatus: 'online' };
                    saveLocalState();
                    renderAll();
                }
            }
        } catch (_) {
            state.syncStatus = 'offline';
        }
        toast(dec === 'approve' ? 'प्रविष्टि RM द्वारा स्वीकृत की गई।' : dec === 'return' ? 'प्रविष्टि सुधार हेतु DM को वापस भेजी गई।' : 'विशेष RM कार्यवाही दर्ज की गई।', dec === 'approve' ? 'success' : 'warn');
    }

    function bindModalListeners(modalEl) {
        const modal = modalEl || document.getElementById('modalSop20932');
        if (!modal || modal.dataset.sopBound === '1') return;
        modal.dataset.sopBound = '1';
        const closeBtn = document.getElementById('sop20932ModalCloseBtn');
        if (closeBtn) closeBtn.addEventListener('click', closeSopModal);
        modal.addEventListener('click', e => { if (e.target === modal) closeSopModal(); });

        modal.addEventListener('submit', async e => {
            const form = e.target;
            if (!form || !form.id) return;
            e.preventDefault();
            const fd = new FormData(form);

            if (form.id === 'sop-form-add-center') {
                const csms = Number(fd.get('csmsStock')) || 0;
                const phys = Number(fd.get('physicalStock')) || 0;
                const id = 'ic-' + Date.now();
                const diff = csms - phys;
                state.stockCenters.push({
                    id, district: state.selectedDistrict, center: fd.get('center'), commodity: fd.get('commodity'),
                    alloc3m: Number(fd.get('alloc3m')) || 0, csmsStock: csms, physicalStock: phys,
                    wlcStatus: diff === 0 ? 'मिलान पूर्ण' : 'RM अनुमोदन लंबित',
                    demandSubmittedByDM: false, rmApproved: diff === 0, rmRemark: ''
                });
                if (diff !== 0) {
                    upsertApproval({
                        pointNo: 1, pointLabel: 'बिंदु 01: CSMS–भौतिक स्टॉक WLC सुधार', district: state.selectedDistrict,
                        title: `${fd.get('center')} — ${Math.abs(diff)} MT CSMS अंतर सुधार`,
                        summary: `${fd.get('commodity')} | CSMS: ${csms} MT | भौतिक: ${phys} MT`,
                        dmNote: `DM ${state.selectedDistrict} द्वारा नया प्रदायकेन्द्र अंतर दर्ज।`,
                        refType: 'stock', refId: id
                    });
                }
                closeSopModal(); await persistStateToBackend(); renderAll();
                toast('प्रदायकेन्द्र सहेजा गया।');
            } else if (form.id === 'sop-form-add-order') {
                state.movementOrders.unshift({
                    id: 'mo-' + Date.now(), orderNo: fd.get('orderNo'), issueDate: new Date().toISOString().slice(0, 10),
                    dueDate: fd.get('dueDate'), fromDistrict: fd.get('fromDistrict'), toDistrict: fd.get('toDistrict'),
                    commodity: fd.get('commodity'), orderedQty: Number(fd.get('orderedQty')) || 0,
                    dispatchedQty: 0, receivedQty: 0, csmsDispatchEntered: false, csmsReceiptEntered: false,
                    minDistanceVerified: false, distanceKm: 0, stackCommitteeVerified: false, committeeMembers: '',
                    stackNo: 'स्टेक चयन प्रतीक्षित', transporter: fd.get('transporter'), status: 'प्रगति पर',
                    rmCsmsApproved: false, rmQualityApproved: false
                });
                closeSopModal(); await persistStateToBackend(); renderAll();
                toast('मुख्यालय परिवहन आदेश दर्ज किया गया।');
            } else if (form.id === 'sop-form-add-intra') {
                const id = 'id-' + Date.now();
                state.intraDistrictTransfers.unshift({
                    id, district: state.selectedDistrict, fromCenter: fd.get('fromCenter'), toCenter: fd.get('toCenter'),
                    commodity: fd.get('commodity'), qty: Number(fd.get('qty')) || 0, cropYear: fd.get('cropYear'),
                    annadoot13mCovered: true, fifoVerified: true, rmApproval: 'RM अनुमोदन लंबित', approvalOrderNo: '', rmRemark: ''
                });
                upsertApproval({
                    pointNo: 4, pointLabel: 'बिंदु 04: 13-माह FIFO अंतर-प्रदायकेन्द्र प्रस्ताव', district: state.selectedDistrict,
                    title: `${fd.get('fromCenter')} → ${fd.get('toCenter')} (${fd.get('qty')} MT ${fd.get('commodity')})`,
                    summary: `${fd.get('cropYear')} | 13 माह अन्नदूत एवं FIFO सत्यापित`,
                    dmNote: fd.get('note'), refType: 'intra', refId: id
                });
                closeSopModal(); await persistStateToBackend(); renderAll();
                toast('अंतर-प्रदायकेन्द्र FIFO प्रस्ताव RM अनुमोदन इनबॉक्स में भेजा गया।');
            } else if (form.id === 'sop-form-add-ext') {
                const id = 'ext-' + Date.now();
                state.extensionRequests.unshift({
                    id, district: state.selectedDistrict, orderNo: fd.get('orderNo'),
                    originalDueDate: fd.get('originalDueDate'), requestedDate: fd.get('requestedDate'),
                    reason: fd.get('reason'), rmOpinion: '', status: 'RM अनुमोदन लंबित'
                });
                upsertApproval({
                    pointNo: 8, pointLabel: 'बिंदु 08: परिवहन अवधि विस्तार अनुरोध', district: state.selectedDistrict,
                    title: `आदेश ${fd.get('orderNo')} — अवधि विस्तार रिक्वेस्ट`,
                    summary: `मूल तिथि: ${formatDateDDMMYYYY(fd.get('originalDueDate'))} → वांछित: ${formatDateDDMMYYYY(fd.get('requestedDate'))}`,
                    dmNote: fd.get('reason'), refType: 'extension', refId: id
                });
                closeSopModal(); await persistStateToBackend(); renderAll();
                toast('अवधि विस्तार रिक्वेस्ट RM अनुमोदन इनबॉक्स में भेजी गई।');
            } else if (form.id === 'sop-form-add-trans') {
                const id = 'tr-' + Date.now();
                const penalty = Number(fd.get('dmPenaltyAmount')) || 0;
                state.transporterActions.unshift({
                    id, district: state.selectedDistrict, orderNo: fd.get('orderNo'), transporter: fd.get('transporter'),
                    delayDays: Number(fd.get('delayDays')) || 0, dmActionStatus: fd.get('dmActionStatus'),
                    dmPenaltyAmount: penalty, dmNote: fd.get('dmNote'),
                    rmReviewStatus: fd.get('dmActionStatus') === 'कार्यवाही नहीं की गई' ? 'RM हस्तक्षेप आवश्यक' : 'RM अनुमोदन लंबित',
                    rmDirectAction: ''
                });
                upsertApproval({
                    pointNo: 9, pointLabel: 'बिंदु 09: विलंबित परिवहनकर्ता कार्यवाही समीक्षा', district: state.selectedDistrict,
                    title: `${fd.get('transporter')} — ${fd.get('delayDays')} दिवस विलंब (₹${penalty.toLocaleString('en-IN')})`,
                    summary: `आदेश ${fd.get('orderNo')} | ${fd.get('dmActionStatus')}`,
                    dmNote: fd.get('dmNote'), refType: 'transporter', refId: id
                });
                closeSopModal(); await persistStateToBackend(); renderAll();
                toast('परिवहनकर्ता कार्यवाही RM समीक्षा इनबॉक्स में भेजी गई।');
            } else if (form.id === 'sop-form-quality-423') {
                const orderId = form.dataset.orderId;
                const o = state.movementOrders.find(x => String(x.id) === String(orderId));
                if (o) {
                    const prev = ensureOrderQualityDetails(o);
                    const dso = String(fd.get('dsoName') || '').trim();
                    const dm = String(fd.get('dmName') || '').trim();
                    const mpwlc = String(fd.get('mpwlcManagerName') || '').trim();
                    const rmRep = String(fd.get('rmRepName') || '').trim();
                    const replOld = String(fd.get('replOldStack') || '').trim();
                    const replNew = String(fd.get('replNewStack') || '').trim();
                    const replReason = String(fd.get('replReason') || '').trim();
                    const nextRepl = [...(prev.partA.stackReplacements || [])];
                    if (replOld && replNew) {
                        nextRepl.push({
                            date: new Date().toISOString().slice(0, 10),
                            oldStackNo: replOld,
                            newStackNo: replNew,
                            reason: replReason || 'समिति अनुमोदित परिवर्तन',
                            reSigned: !!fd.get('replReSigned')
                        });
                        o.stackNo = replNew;
                    } else {
                        o.stackNo = String(fd.get('stackNo') || o.stackNo).trim();
                    }
                    const memberSummary = [dso && `DSO: ${dso}`, dm && `DM: ${dm}`, mpwlc && `MPWLC: ${mpwlc}`, rmRep && `RM प्रतिनिधि: ${rmRep}`].filter(Boolean).join(', ');
                    if (memberSummary) o.committeeMembers = memberSummary;
                    if (fd.get('allFourSigned')) o.stackCommitteeVerified = true;

                    o.qualityDetails = {
                        partA: {
                            warehouseName: String(fd.get('warehouseName') || '').trim(),
                            cropYear: String(fd.get('cropYear') || '').trim(),
                            fifoFollowed: !!fd.get('fifoFollowed'),
                            fifoBypassReason: String(fd.get('fifoBypassReason') || '').trim(),
                            dsoName: dso,
                            dmName: dm,
                            mpwlcManagerName: mpwlc,
                            rmRepName: rmRep,
                            allFourSigned: !!fd.get('allFourSigned'),
                            intimationDate: String(fd.get('intimationDate') || '').trim(),
                            stackReplacements: nextRepl,
                            dispatchedFromApprovedStack: !!fd.get('dispatchedFromApprovedStack'),
                            accountabilityNote: String(fd.get('accountabilityNote') || '').trim(),
                            hqProposalRef: String(fd.get('hqProposalRef') || '').trim(),
                            millerActionStatus: String(fd.get('millerActionStatus') || 'लागू नहीं'),
                            agencyRecoveryStatus: String(fd.get('agencyRecoveryStatus') || 'लागू नहीं').trim(),
                            agencyRecoveryAmount: Number(fd.get('agencyRecoveryAmount')) || 0,
                            stackFormatAttachment: prev.partA.stackFormatAttachment
                        },
                        partB: {
                            transportMode: String(fd.get('transportMode') || 'LRT'),
                            qualityOutcome: String(fd.get('qualityOutcome') || 'FAQ मानक'),
                            unloadedSeparately: !!fd.get('unloadedSeparately'),
                            sample1ReportDate: String(fd.get('sample1ReportDate') || '').trim(),
                            sample1EmailToSenderDate: String(fd.get('sample1EmailToSenderDate') || '').trim(),
                            sample2DistrictDepositRef: String(fd.get('sample2DistrictDepositRef') || '').trim(),
                            millerName: String(fd.get('millerName') || '').trim(),
                            lotNo: String(fd.get('lotNo') || '').trim(),
                            millerReplacedFaq: !!fd.get('millerReplacedFaq'),
                            upgradedByReceiver: !!fd.get('upgradedByReceiver'),
                            storageAgencyName: String(fd.get('storageAgencyName') || '').trim(),
                            upgradationBillAmount: Number(fd.get('upgradationBillAmount')) || 0,
                            recoverySentToSenderDate: String(fd.get('recoverySentToSenderDate') || '').trim(),
                            retestCommitteeDate: String(fd.get('retestCommitteeDate') || '').trim(),
                            retestPassed: !!fd.get('retestPassed'),
                            jtcDccProposalRef: String(fd.get('jtcDccProposalRef') || '').trim(),
                            jtcDccProposalDate: String(fd.get('jtcDccProposalDate') || '').trim(),
                            hqDisposalStatus: String(fd.get('hqDisposalStatus') || '').trim(),
                            lossAmount: Number(fd.get('lossAmount')) || 0,
                            recoveryOrderRef: String(fd.get('recoveryOrderRef') || '').trim(),
                            analysisAttachment: prev.partB.analysisAttachment
                        }
                    };
                }
                closeSopModal(); await persistStateToBackend(); renderAll();
                toast('परिपत्र 423 (भाग A व B) गुणवत्ता विवरण सहेजा गया।');
            }
        });

        modal.addEventListener('change', async e => {
            const input = e.target;
            if (!input || !input.dataset || !input.dataset.sopUpload) return;
            const docType = input.dataset.sopUpload;
            const orderId = input.dataset.orderId;
            const file = input.files && input.files[0];
            if (!file) return;
            const lbl = document.getElementById(`lbl-upload-${docType}`);
            if (lbl) lbl.textContent = 'अपलोड हो रहा है...';
            try {
                const att = await uploadSopAttachment(orderId, docType, file);
                const o = state.movementOrders.find(x => String(x.id) === String(orderId));
                if (o && att) {
                    const qd = ensureOrderQualityDetails(o);
                    if (docType === 'stack_format') qd.partA.stackFormatAttachment = att;
                    else qd.partB.analysisAttachment = att;
                    o.qualityDetails = qd;
                    await persistStateToBackend();
                }
                if (lbl && att) {
                    lbl.innerHTML = `<a href="${esc(att.url)}" target="_blank" style="color:#34d399;">✓ ${esc(att.originalName)}</a>`;
                }
                toast('फ़ाइल सफलतापूर्वक अपलोड हो गई।');
            } catch (err) {
                if (lbl) lbl.textContent = 'त्रुटि: ' + err.message;
                toast(err.message || 'अपलोड विफल', 'danger');
            }
        });
    }

    function bindEvents() {
        const root = document.getElementById('sop20932Root');
        bindModalListeners(document.getElementById('modalSop20932'));
        if (!root) return;

        root.addEventListener('click', async e => {
            const btn = e.target.closest('button');
            if (!btn) return;

            if (btn.dataset.sopTab) {
                state.activeTab = btn.dataset.sopTab;
                saveLocalState(); renderAll(); return;
            }
            if (btn.dataset.sopGoto) {
                state.activeTab = btn.dataset.sopGoto;
                saveLocalState(); renderAll(); return;
            }
            if (btn.dataset.inboxFilter) {
                state.inboxFilter = btn.dataset.inboxFilter;
                saveLocalState(); renderAll(); return;
            }
            if (btn.id === 'sop-btn-switch-role') {
                const nextMode = state.role === 'DM' ? 'rm' : 'dm';
                if (typeof setSupervisionMode === 'function') setSupervisionMode(nextMode);
                else {
                    state.role = nextMode.toUpperCase();
                    state.activeTab = state.role === 'RM' ? 'approval_inbox' : 'stock_demand';
                    renderAll();
                }
                return;
            }
            if (btn.id === 'sop-btn-ref') { showOfficialSopModal(); return; }
            if (btn.id === 'btn-print-official-pdf') { triggerOfficialPrint(); return; }
            if (btn.id === 'btn-download-printable-html') { downloadStandalonePrintableHtml(); return; }
            if (btn.id === 'sop-btn-export') {
                const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url; a.download = `pds_sop_20932_betul_${state.role.toLowerCase()}.json`; a.click();
                URL.revokeObjectURL(url);
                toast('SOP डेटा JSON फाइल में एक्सपोर्ट हो गया।');
                return;
            }
            if (btn.id === 'sop-btn-reset') {
                if (!confirm('क्या आप इस चक्र का SOP डेटा प्रारंभिक स्थिति पर रीसेट करना चाहते हैं?')) return;
                try {
                    const res = await fetch('/api/supervision/sop20932/reset', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ cycle: state.cycle })
                    });
                    const data = await res.json();
                    if (res.ok && data.success && data.state) {
                        state = { ...getFallbackInitialState(), ...data.state, role: state.role, activeTab: state.activeTab, syncStatus: 'online' };
                    } else {
                        state = getFallbackInitialState();
                    }
                } catch (_) {
                    state = getFallbackInitialState();
                }
                saveLocalState(); renderAll();
                toast('SOP डेटा प्रारंभिक स्थिति पर रीसेट किया गया।', 'warn');
                return;
            }

            const act = btn.dataset.sopAction;
            if (act === 'rm-decide') {
                const id = btn.dataset.id;
                const dec = btn.dataset.decision;
                const remark = (document.getElementById(`rm-remark-${id}`)?.value || '').trim() ||
                    (dec === 'approve' ? 'RM द्वारा परीक्षण उपरांत स्वीकृत।' : dec === 'return' ? 'कृपया संशोधित विवरण व दस्तावेज पुनः प्रस्तुत करें।' : 'नियमानुसार कार्यवाही प्रस्तावित।');
                const orderNo = (document.getElementById(`rm-order-${id}`)?.value || '').trim();
                await handleRmDecide(id, dec, remark, orderNo);
                return;
            }
            if (act === 'dm-resubmit') {
                const apr = state.approvals.find(a => a.id === btn.dataset.id);
                if (apr) {
                    apr.status = 'RM अनुमोदन लंबित';
                    apr.submittedAt = nowStamp();
                    await persistStateToBackend(); renderAll();
                    toast('संशोधित प्रविष्टि पुनः RM अनुमोदन हेतु भेजी गई।');
                }
                return;
            }
            if (act === 'dm-flag-wlc') {
                const c = state.stockCenters.find(x => x.id === btn.dataset.id);
                if (c) {
                    const diff = c.csmsStock - c.physicalStock;
                    c.wlcStatus = 'RM अनुमोदन लंबित';
                    upsertApproval({
                        pointNo: 1, pointLabel: 'बिंदु 01: CSMS–भौतिक स्टॉक WLC सुधार', district: c.district,
                        title: `${c.center} — ${Math.abs(diff)} MT CSMS अंतर सुधार`,
                        summary: `${c.commodity} | CSMS: ${c.csmsStock} MT | भौतिक: ${c.physicalStock} MT | अंतर: ${diff > 0 ? '+' + diff : diff} MT`,
                        dmNote: `DM ${c.district} द्वारा WLC समन्वय व CSMS स्टॉक सुधार हेतु प्रेषित।`,
                        refType: 'stock', refId: c.id
                    });
                    await persistStateToBackend(); renderAll();
                    toast(`${c.center} का WLC अंतर RM अनुमोदन इनबॉक्स में भेजा गया।`);
                }
                return;
            }
            if (act === 'rm-fix-wlc') {
                const c = state.stockCenters.find(x => x.id === btn.dataset.id);
                if (c) {
                    c.csmsStock = c.physicalStock; c.wlcStatus = 'RM स्वीकृत (WLC सुधार पूर्ण)'; c.rmApproved = true;
                    const apr = state.approvals.find(a => a.refType === 'stock' && a.refId === c.id);
                    if (apr) { apr.status = 'RM स्वीकृत'; apr.rmRemark = 'WLC संपर्क उपरांत सुधार पूर्ण।'; }
                    await persistStateToBackend(); renderAll();
                    toast(`${c.center} का WLC सुधार RM द्वारा स्वीकृत।`);
                }
                return;
            }
            if (btn.id === 'btn-dm-send-demand-rm') {
                const letterNo = (document.getElementById('inp-dm-demand-letter')?.value || '').trim() || 'DM/BTL/PDS/2026/104';
                const dateVal = document.getElementById('inp-dm-demand-date')?.value || '2026-12-03';
                const distCenters = state.stockCenters.filter(c => c.district === state.selectedDistrict);
                const totalShortfall = distCenters.reduce((a, b) => a + Math.max(0, b.alloc3m - b.physicalStock), 0);
                distCenters.forEach(c => { c.demandSubmittedByDM = true; });
                state.dmDemandLetter = { letterNo, date: dateVal, sentToRM: true, rmApproved: false, rmRemark: '' };
                upsertApproval({
                    pointNo: 2, pointLabel: 'बिंदु 02: 3-माह कमी मांग (1–5 तारीख)', district: state.selectedDistrict,
                    title: `जिला ${state.selectedDistrict} समेकित 3-माह कमी मांग (${totalShortfall} MT)`,
                    summary: `पत्र क्र. ${letterNo} | दिनांक ${formatDateDDMMYYYY(dateVal)} | कुल प्रदायकेन्द्र: ${distCenters.length}`,
                    dmNote: `आगामी 3 माह (${state.cycle}) हेतु प्रदायकेन्द्रवार कमी मांग मुख्यालय अग्रेषित करने हेतु RM अनुमोदनार्थ प्रेषित।`,
                    refType: 'dm_demand', refId: `demand-${state.selectedDistrict}`
                });
                await persistStateToBackend(); renderAll();
                toast(`बैतूल की समेकित 3-माह कमी मांग (${totalShortfall} MT) RM अनुमोदन हेतु भेजी गई।`);
                return;
            }
            if (btn.id === 'btn-rm-send-hq-demand') {
                const letterNo = (document.getElementById('inp-hq-letter')?.value || '').trim() || 'RM/NRM/PDS/2026/494-A';
                const dateVal = document.getElementById('inp-hq-date')?.value || '2026-12-04';
                const remarks = document.getElementById('inp-hq-remarks')?.value || '';
                state.hqDemandLetter = { sent: true, letterNo, date: dateVal, remarks };
                await persistStateToBackend(); renderAll();
                toast(`संभाग की समेकित मांग मुख्यालय वितरण शाखा को प्रेषित (${letterNo})।`);
                return;
            }
            if (act === 'rm-approve-intra') {
                const item = state.intraDistrictTransfers.find(t => t.id === btn.dataset.id);
                if (item) {
                    item.rmApproval = 'RM स्वीकृत';
                    item.approvalOrderNo = `RM/NRM/FIFO/2026/${Math.floor(100 + Math.random() * 899)}`;
                    const apr = state.approvals.find(a => a.refType === 'intra' && a.refId === item.id);
                    if (apr) { apr.status = 'RM स्वीकृत'; apr.rmOrderNo = item.approvalOrderNo; apr.rmRemark = 'FIFO एवं 13 माह अनुपालन अनुसार स्वीकृत।'; }
                    await persistStateToBackend(); renderAll();
                    toast(`अंतर-प्रदायकेन्द्र FIFO परिवहन स्वीकृत (${item.approvalOrderNo})।`);
                }
                return;
            }
            if (act === 'dm-submit-csms') {
                const o = state.movementOrders.find(x => x.id === btn.dataset.id);
                if (o) {
                    upsertApproval({
                        pointNo: 5, pointLabel: 'बिंदु 05: CSMS प्रेषण/प्राप्ति सत्यापन', district: state.selectedDistrict,
                        title: `आदेश ${o.orderNo} — CSMS प्रविष्टि (${o.fromDistrict} → ${o.toDistrict})`,
                        summary: `प्रेषित: ${o.dispatchedQty} MT | प्राप्त: ${o.receivedQty} MT | CSMS प्रेषण: ${o.csmsDispatchEntered ? 'दर्ज' : 'लंबित'} | प्राप्ति: ${o.csmsReceiptEntered ? 'दर्ज' : 'लंबित'}`,
                        dmNote: `DM ${state.selectedDistrict} द्वारा CSMS प्रविष्टि अद्यतन कर RM सत्यापन हेतु प्रेषित।`,
                        refType: 'order_csms', refId: o.id
                    });
                    await persistStateToBackend(); renderAll();
                    toast(`आदेश ${o.orderNo} की CSMS रिपोर्ट RM अनुमोदन हेतु भेजी गई।`);
                }
                return;
            }
            if (act === 'rm-force-csms') {
                const o = state.movementOrders.find(x => x.id === btn.dataset.id);
                if (o) {
                    o.csmsDispatchEntered = true; o.csmsReceiptEntered = true; o.rmCsmsApproved = true;
                    const apr = state.approvals.find(a => a.refType === 'order_csms' && a.refId === o.id);
                    if (apr) { apr.status = 'RM स्वीकृत'; apr.rmRemark = 'CSMS प्रविष्टि सत्यापित।'; }
                    await persistStateToBackend(); renderAll();
                    toast(`आदेश ${o.orderNo} की CSMS प्रविष्टि RM द्वारा सत्यापित।`);
                }
                return;
            }
            if (act === 'open-quality-423') {
                openQuality423Modal(btn.dataset.id);
                return;
            }
            if (act === 'dm-submit-quality') {
                const o = state.movementOrders.find(x => x.id === btn.dataset.id);
                if (o) {
                    upsertApproval({
                        pointNo: 6, pointLabel: 'बिंदु 06: स्टेक चयन समिति गुणवत्ता प्रमाणन', district: state.selectedDistrict,
                        title: `आदेश ${o.orderNo} — स्टेक ${o.stackNo}`,
                        summary: `दूरी: ${o.distanceKm || 0} किमी | समिति: ${o.committeeMembers || 'निर्दिष्ट'} | FAQ: ${o.stackCommitteeVerified ? 'प्रमाणित' : 'लंबित'}`,
                        dmNote: 'न्यूनतम दूरी-न्यूनतम व्यय एवं स्टेक चयन समिति निरीक्षण रिपोर्ट RM अनुमोदन हेतु प्रेषित।',
                        refType: 'order_quality', refId: o.id
                    });
                    await persistStateToBackend(); renderAll();
                    toast(`आदेश ${o.orderNo} की स्टेक गुणवत्ता रिपोर्ट RM अनुमोदन हेतु भेजी गई।`);
                }
                return;
            }
            if (act === 'rm-approve-quality') {
                const o = state.movementOrders.find(x => x.id === btn.dataset.id);
                if (o) {
                    o.rmQualityApproved = true;
                    const apr = state.approvals.find(a => a.refType === 'order_quality' && a.refId === o.id);
                    if (apr) { apr.status = 'RM स्वीकृत'; apr.rmRemark = 'गुणवत्ता एवं न्यूनतम व्यय सत्यापित।'; }
                    await persistStateToBackend(); renderAll();
                    toast(`आदेश ${o.orderNo} का गुणवत्ता प्रमाणन RM द्वारा स्वीकृत।`);
                }
                return;
            }
            if (btn.id === 'btn-dm-submit-monthly') {
                const disp = Number(document.getElementById('inp-dm-mon-disp')?.value) || 0;
                const recv = Number(document.getElementById('inp-dm-mon-recv')?.value) || 0;
                const tran = Number(document.getElementById('inp-dm-mon-tran')?.value) || 0;
                const note = (document.getElementById('inp-dm-mon-note')?.value || '').trim();
                if (!state.monthlyReview.dmSubmissions) state.monthlyReview.dmSubmissions = {};
                state.monthlyReview.dmSubmissions[state.selectedDistrict] = { dispatched: disp, received: recv, inTransit: tran, note, submitted: true, rmApproved: false, rmRemark: '' };
                upsertApproval({
                    pointNo: 7, pointLabel: 'बिंदु 07: मासिक समीक्षा खाद्यान्न पुष्टि', district: state.selectedDistrict,
                    title: `जिला ${state.selectedDistrict} मासिक खाद्यान्न पुष्टि (${state.cycle})`,
                    summary: `कुल प्रेषित: ${disp} MT | कुल प्राप्त: ${recv} MT | मार्गस्थ: ${tran} MT`,
                    dmNote: note || 'CSMS पोर्टल अनुसार मासिक आंकड़े पुष्ट कर RM समीक्षा हेतु प्रेषित।',
                    refType: 'monthly_review', refId: `mon-${state.selectedDistrict}`
                });
                await persistStateToBackend(); renderAll();
                toast(`${state.selectedDistrict} की मासिक खाद्यान्न पुष्टि RM अनुमोदन हेतु भेजी गई।`);
                return;
            }
            if (btn.id === 'btn-rm-send-minutes') {
                state.monthlyReview.meetingDate = document.getElementById('inp-rev-date')?.value || state.monthlyReview.meetingDate;
                state.monthlyReview.hqLetterNo = (document.getElementById('inp-rev-letter')?.value || '').trim() || 'RM/NRM/REV/2026/510';
                state.monthlyReview.minutesText = document.getElementById('inp-rev-minutes')?.value || state.monthlyReview.minutesText;
                state.monthlyReview.sentToHQ = true;
                await persistStateToBackend(); renderAll();
                toast(`मासिक समीक्षा कार्यवाही विवरण मुख्यालय को प्रेषित (${state.monthlyReview.hqLetterNo})।`);
                return;
            }
            if (act === 'rm-forward-ext') {
                const item = state.extensionRequests.find(e => e.id === btn.dataset.id);
                if (item) {
                    const op = (document.getElementById(`rm-opinion-${item.id}`)?.value || '').trim() || 'विशेष परिस्थिति की पुष्टि उपरांत अनुशंसा सहित मुख्यालय अग्रेषित।';
                    item.rmOpinion = op; item.status = 'RM अभिमत सहित HQ अग्रेषित';
                    const apr = state.approvals.find(a => a.refType === 'extension' && a.refId === item.id);
                    if (apr) { apr.status = 'RM स्वीकृत'; apr.rmRemark = op; }
                    await persistStateToBackend(); renderAll();
                    toast(`आदेश ${item.orderNo} RM अभिमत सहित मुख्यालय अग्रेषित।`);
                }
                return;
            }
            if (act === 'rm-action-dm') {
                const item = state.extensionRequests.find(e => e.id === btn.dataset.id);
                if (item) {
                    const op = (document.getElementById(`rm-opinion-${item.id}`)?.value || '').trim() || 'समय-सीमा में प्रेषण न करने पर DM के विरुद्ध नियमानुसार कार्यवाही प्रस्तावित।';
                    item.rmOpinion = op; item.status = 'DM के विरुद्ध कार्यवाही प्रस्तावित';
                    const apr = state.approvals.find(a => a.refType === 'extension' && a.refId === item.id);
                    if (apr) { apr.status = 'विशेष कार्यवाही'; apr.rmRemark = op; }
                    await persistStateToBackend(); renderAll();
                    toast('DM के विरुद्ध कार्यवाही प्रस्तावित की गई।', 'danger');
                }
                return;
            }
            if (act === 'rm-approve-transporter') {
                const item = state.transporterActions.find(t => t.id === btn.dataset.id);
                if (item) {
                    item.rmReviewStatus = 'RM स्वीकृत (समीक्षा पूर्ण)';
                    const apr = state.approvals.find(a => a.refType === 'transporter' && a.refId === item.id);
                    if (apr) { apr.status = 'RM स्वीकृत'; apr.rmRemark = 'DM की कार्यवाही मान्य की गई।'; }
                    await persistStateToBackend(); renderAll();
                    toast(`${item.transporter} पर DM कार्यवाही RM द्वारा मान्य।`);
                }
                return;
            }
            if (act === 'rm-direct-transporter') {
                const item = state.transporterActions.find(t => t.id === btn.dataset.id);
                if (item) {
                    item.rmReviewStatus = 'RM स्तर से स्वतः कार्यवाही';
                    item.rmDirectAction = 'RM द्वारा ₹50,000 शास्ति व अंतिम चेतावनी जारी';
                    await persistStateToBackend(); renderAll();
                    toast(`RM स्तर से ${item.transporter} पर स्वतः कार्यवाही दर्ज।`, 'warn');
                }
                return;
            }

            // Modals for DM Data Entry
            if (btn.id === 'btn-open-add-center') {
                const options = BETUL_ISSUE_CENTERS.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
                openSopModal('बैतूल प्रदायकेन्द्र स्टॉक प्रविष्टि (बिंदु 1–2)', `
                    <form id="sop-form-add-center" style="display:flex; flex-direction:column; gap:12px;">
                        <div class="sop20932-grid-2">
                            <div><label style="font-size:11px; color:var(--text-muted);">प्रदायकेन्द्र</label><select name="center" class="sop20932-input" style="width:100%; margin-top:4px;">${options}</select></div>
                            <div><label style="font-size:11px; color:var(--text-muted);">जिंस</label><select name="commodity" class="sop20932-input" style="width:100%; margin-top:4px;"><option value="गेहूँ">गेहूँ</option><option value="चावल">चावल</option></select></div>
                            <div><label style="font-size:11px; color:var(--text-muted);">3-माह आवंटन (MT)</label><input name="alloc3m" type="number" required min="0" value="1800" class="sop20932-input" style="width:100%; margin-top:4px;"></div>
                            <div><label style="font-size:11px; color:var(--text-muted);">CSMS पोर्टल स्टॉक (MT)</label><input name="csmsStock" type="number" required min="0" value="1500" class="sop20932-input" style="width:100%; margin-top:4px;"></div>
                            <div><label style="font-size:11px; color:var(--text-muted);">वास्तविक भौतिक स्टॉक (MT)</label><input name="physicalStock" type="number" required min="0" value="1450" class="sop20932-input" style="width:100%; margin-top:4px;"></div>
                        </div>
                        <div style="display:flex; justify-content:flex-end;"><button type="submit" class="sop20932-btn sop20932-btn-orange">सहेजें व RM को सूचित करें</button></div>
                    </form>
                `);
                return;
            }
            if (btn.id === 'btn-open-add-order') {
                openSopModal('मुख्यालय अंतर-जिला परिवहन आदेश दर्ज करें (बिंदु 3)', `
                    <form id="sop-form-add-order" style="display:flex; flex-direction:column; gap:12px;">
                        <div class="sop20932-grid-2">
                            <div><label style="font-size:11px; color:var(--text-muted);">आदेश क्रमांक</label><input name="orderNo" required placeholder="HQ/MOV/2026-27/1205" class="sop20932-input" style="width:100%; margin-top:4px;"></div>
                            <div><label style="font-size:11px; color:var(--text-muted);">जिंस</label><select name="commodity" class="sop20932-input" style="width:100%; margin-top:4px;"><option value="गेहूँ">गेहूँ</option><option value="चावल">चावल</option></select></div>
                            <div><label style="font-size:11px; color:var(--text-muted);">प्रेषणकर्ता जिला</label><input name="fromDistrict" required value="${esc(state.selectedDistrict)}" class="sop20932-input" style="width:100%; margin-top:4px;"></div>
                            <div><label style="font-size:11px; color:var(--text-muted);">प्राप्तकर्ता जिला</label><input name="toDistrict" required placeholder="उदा. हरदा / छिंदवाड़ा" class="sop20932-input" style="width:100%; margin-top:4px;"></div>
                            <div><label style="font-size:11px; color:var(--text-muted);">आदेशित मात्रा (MT)</label><input name="orderedQty" type="number" required min="1" value="400" class="sop20932-input" style="width:100%; margin-top:4px;"></div>
                            <div><label style="font-size:11px; color:var(--text-muted);">अंतिम समय-सीमा</label><input name="dueDate" type="date" required value="2026-12-26" class="sop20932-input" style="width:100%; margin-top:4px;"></div>
                        </div>
                        <div><label style="font-size:11px; color:var(--text-muted);">परिवहनकर्ता का नाम</label><input name="transporter" required placeholder="उदा. श्री साईं ट्रांसपोर्ट" class="sop20932-input" style="width:100%; margin-top:4px;"></div>
                        <div style="display:flex; justify-content:flex-end;"><button type="submit" class="sop20932-btn sop20932-btn-orange">आदेश दर्ज करें</button></div>
                    </form>
                `);
                return;
            }
            if (btn.id === 'btn-open-add-intra') {
                const options = BETUL_ISSUE_CENTERS.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
                openSopModal('अंतर-प्रदायकेन्द्र FIFO प्रस्ताव — DM बैतूल (बिंदु 4)', `
                    <form id="sop-form-add-intra" style="display:flex; flex-direction:column; gap:12px;">
                        <div class="sop20932-grid-2">
                            <div><label style="font-size:11px; color:var(--text-muted);">प्रेषण प्रदायकेन्द्र</label><select name="fromCenter" class="sop20932-input" style="width:100%; margin-top:4px;">${options}</select></div>
                            <div><label style="font-size:11px; color:var(--text-muted);">प्राप्ति प्रदायकेन्द्र</label><select name="toCenter" class="sop20932-input" style="width:100%; margin-top:4px;">${options}</select></div>
                            <div><label style="font-size:11px; color:var(--text-muted);">जिंस</label><select name="commodity" class="sop20932-input" style="width:100%; margin-top:4px;"><option value="गेहूँ">गेहूँ</option><option value="चावल">चावल</option></select></div>
                            <div><label style="font-size:11px; color:var(--text-muted);">मात्रा (MT)</label><input name="qty" type="number" required min="1" value="200" class="sop20932-input" style="width:100%; margin-top:4px;"></div>
                        </div>
                        <div><label style="font-size:11px; color:var(--text-muted);">उपार्जन वर्ष (FIFO बैच)</label><input name="cropYear" required value="RMS 2025-26 (FIFO प्रथम)" class="sop20932-input" style="width:100%; margin-top:4px;"></div>
                        <div><label style="font-size:11px; color:var(--text-muted);">DM औचित्य / टीप</label><input name="note" required value="13 माह मुख्यमंत्री अन्नदूत उपलब्धता एवं FIFO अनुसार स्थानांतरण प्रस्तावित।" class="sop20932-input" style="width:100%; margin-top:4px;"></div>
                        <div style="display:flex; justify-content:flex-end;"><button type="submit" class="sop20932-btn sop20932-btn-emerald">RM अनुमोदन हेतु भेजें</button></div>
                    </form>
                `);
                return;
            }
            if (btn.id === 'btn-open-add-ext') {
                openSopModal('परिवहन अवधि विस्तार अनुरोध — DM बैतूल (बिंदु 8)', `
                    <form id="sop-form-add-ext" style="display:flex; flex-direction:column; gap:12px;">
                        <div class="sop20932-grid-3">
                            <div><label style="font-size:11px; color:var(--text-muted);">मुख्यालय आदेश क्र.</label><input name="orderNo" required placeholder="HQ/MOV/2026-27/1142" class="sop20932-input" style="width:100%; margin-top:4px;"></div>
                            <div><label style="font-size:11px; color:var(--text-muted);">मूल अंतिम तिथि</label><input name="originalDueDate" type="date" required value="2026-12-22" class="sop20932-input" style="width:100%; margin-top:4px;"></div>
                            <div><label style="font-size:11px; color:var(--text-muted);">वांछित विस्तारित तिथि</label><input name="requestedDate" type="date" required value="2026-12-30" class="sop20932-input" style="width:100%; margin-top:4px;"></div>
                        </div>
                        <div><label style="font-size:11px; color:var(--text-muted);">विशेष परिस्थिति का कारण</label><textarea name="reason" required rows="3" class="sop20932-input" style="width:100%; margin-top:4px;"></textarea></div>
                        <div style="display:flex; justify-content:flex-end;"><button type="submit" class="sop20932-btn sop20932-btn-orange">RM अनुमोदन हेतु भेजें</button></div>
                    </form>
                `);
                return;
            }
            if (btn.id === 'btn-open-add-trans') {
                openSopModal('विलंबित परिवहनकर्ता कार्यवाही — DM बैतूल (बिंदु 9)', `
                    <form id="sop-form-add-trans" style="display:flex; flex-direction:column; gap:12px;">
                        <div class="sop20932-grid-2">
                            <div><label style="font-size:11px; color:var(--text-muted);">परिवहन आदेश क्र.</label><input name="orderNo" required placeholder="HQ/MOV/2026-27/1142" class="sop20932-input" style="width:100%; margin-top:4px;"></div>
                            <div><label style="font-size:11px; color:var(--text-muted);">परिवहनकर्ता का नाम</label><input name="transporter" required placeholder="उदा. महाकाल रोडलाइन्स" class="sop20932-input" style="width:100%; margin-top:4px;"></div>
                            <div><label style="font-size:11px; color:var(--text-muted);">विलंब (दिवस)</label><input name="delayDays" type="number" required min="1" value="5" class="sop20932-input" style="width:100%; margin-top:4px;"></div>
                            <div><label style="font-size:11px; color:var(--text-muted);">शास्ति (₹)</label><input name="dmPenaltyAmount" type="number" min="0" value="15000" class="sop20932-input" style="width:100%; margin-top:4px;"></div>
                        </div>
                        <div><label style="font-size:11px; color:var(--text-muted);">DM द्वारा की गई कार्यवाही</label><select name="dmActionStatus" class="sop20932-input" style="width:100%; margin-top:4px;"><option value="कारण बताओ नोटिस जारी">कारण बताओ नोटिस जारी</option><option value="शास्ति अधिरोपित">शास्ति अधिरोपित</option><option value="अनुबंध निरस्तीकरण प्रस्तावित">अनुबंध निरस्तीकरण प्रस्तावित</option><option value="कार्यवाही नहीं की गई">कार्यवाही नहीं की गई</option></select></div>
                        <div><label style="font-size:11px; color:var(--text-muted);">पत्र क्रमांक / विवरण</label><input name="dmNote" required placeholder="नोटिस/शास्ति आदेश का विवरण..." class="sop20932-input" style="width:100%; margin-top:4px;"></div>
                        <div style="display:flex; justify-content:flex-end;"><button type="submit" class="sop20932-btn sop20932-btn-rose">RM समीक्षा हेतु भेजें</button></div>
                    </form>
                `);
            }
        });

        root.addEventListener('change', async e => {
            const el = e.target;
            if (el.id === 'sop-select-district') {
                state.selectedDistrict = el.value;
                await persistStateToBackend(); renderAll(); return;
            }
            if (el.id === 'sop-select-cycle') {
                state.cycle = el.value;
                await loadFromBackend(state.cycle); return;
            }
            if (el.id === 'sel-print-report-type') { state.printConfig.reportType = el.value; saveLocalState(); renderAll(); return; }
            if (el.id === 'sel-print-recipient') { state.printConfig.recipient = el.value; saveLocalState(); renderAll(); return; }
            if (el.id === 'inp-print-letter-no') { state.printConfig.letterNo = el.value; saveLocalState(); renderAll(); return; }
            if (el.id === 'inp-print-letter-date') { state.printConfig.letterDate = el.value; saveLocalState(); renderAll(); return; }
            if (el.id === 'inp-print-officer') { state.printConfig.officerName = el.value; saveLocalState(); renderAll(); return; }
            if (el.id === 'chk-print-copyto') { state.printConfig.includeCopyTo = el.checked; saveLocalState(); renderAll(); return; }

            if (el.dataset.stockField) {
                const item = state.stockCenters.find(c => c.id === el.dataset.id);
                if (item) {
                    item[el.dataset.stockField] = Math.max(0, Number(el.value) || 0);
                    const diff = item.csmsStock - item.physicalStock;
                    item.wlcStatus = diff === 0 ? 'मिलान पूर्ण' : 'अंतर परिलक्षित (DM प्रविष्टि शेष)';
                    item.rmApproved = diff === 0;
                    await persistStateToBackend(); renderAll();
                }
                return;
            }
            if (el.dataset.moQty) {
                const ord = state.movementOrders.find(o => o.id === el.dataset.id);
                if (ord) {
                    ord[el.dataset.moQty] = Math.max(0, Number(el.value) || 0);
                    if (ord.receivedQty >= ord.orderedQty) ord.status = 'पूर्ण';
                    await persistStateToBackend(); renderAll();
                }
                return;
            }
            if (el.dataset.moCheck) {
                const ord = state.movementOrders.find(o => o.id === el.dataset.id);
                if (ord) {
                    ord[el.dataset.moCheck] = el.checked;
                    await persistStateToBackend(); renderAll();
                }
                return;
            }
            if (el.dataset.moText) {
                const ord = state.movementOrders.find(o => o.id === el.dataset.id);
                if (ord) {
                    ord[el.dataset.moText] = el.value;
                    await persistStateToBackend();
                }
            }
        });
    }

    let eventsBound = false;

    window.Sop20932Module = {
        async openView(mode) {
            if (!eventsBound) {
                bindEvents();
                eventsBound = true;
            }
            const roleUpper = (mode === 'rm') ? 'RM' : 'DM';
            state.role = roleUpper;
            if (roleUpper === 'RM') state.activeTab = 'approval_inbox';
            else if (state.activeTab === 'approval_inbox') state.activeTab = 'stock_demand';
            renderAll();
            await loadFromBackend(state.cycle);
        },
        syncMode(mode) {
            const roleUpper = (mode === 'rm') ? 'RM' : 'DM';
            if (state.role !== roleUpper) {
                state.role = roleUpper;
                if (roleUpper === 'RM') state.activeTab = 'approval_inbox';
                else if (state.activeTab === 'approval_inbox') state.activeTab = 'stock_demand';
                saveLocalState();
            }
            if (typeof SupervState !== 'undefined' && SupervState.currentView === 'pds-sop') {
                if (!eventsBound) {
                    bindEvents();
                    eventsBound = true;
                }
                renderAll();
            }
        },
        openQuality423(orderId) {
            if (!eventsBound) {
                bindEvents();
                eventsBound = true;
            }
            openQuality423Modal(orderId);
        }
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            if (!eventsBound && document.getElementById('sop20932Root')) {
                bindEvents();
                eventsBound = true;
            }
        });
    } else if (!eventsBound && document.getElementById('sop20932Root')) {
        bindEvents();
        eventsBound = true;
    }
})();
