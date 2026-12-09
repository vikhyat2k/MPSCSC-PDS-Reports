const SEED_BRANCHES = [
    {
        name: 'Betul',
        district: 'Betul',
        managerName: 'Shri N.P. Keer',
        managerMobile: '07141-238253',
        email: 'mpwlcbetul@gmail.com',
        address: 'ITARSI ROAD ITI KE SAMNE SADAR BETUL',
        status: 'active'
    },
    {
        name: 'Bhainsdehi',
        district: 'Betul',
        managerName: 'Mukesh Kumar Bhalavi',
        managerMobile: '8871039521',
        email: 'mpwlcbhainsdehi@gmail.com',
        address: 'Civil Line Bhainsdehi Disst Betul (M.P.)',
        status: 'active'
    },
    {
        name: 'Athner',
        district: 'Betul',
        managerName: 'Miss Prema Kumari',
        managerMobile: '07144-286780',
        email: 'athnermpwlc@gmail.com',
        address: 'M.P.W.L.C. Warehouse Near Janpad Panchayat Athner (M.P.)',
        status: 'active'
    },
    {
        name: 'Multai',
        district: 'Betul',
        managerName: 'MS Gamar',
        managerMobile: '7225018671',
        email: 'branchmanagermultai@gmail.com',
        address: 'Chandora Khurd, Khedli Bazar Rd, Multai',
        status: 'active'
    },
    {
        name: 'Shahpur',
        district: 'Betul',
        managerName: 'Vimal',
        managerMobile: '07146-299415',
        email: 'shahpurmpwlc@gmail.com',
        address: 'Tahsil Office Ke Pas Pataupura Shahpur Dist. Betul',
        status: 'active'
    },
    {
        name: 'Ghoradongri',
        district: 'Betul',
        managerName: 'Sarvan Uikey',
        managerMobile: '9406553322',
        email: 'mpwlcghoradongri@gmail.com',
        address: 'Main Road Ranipur Tirupati Warehouse Juwadi Dist. Betul M.P.',
        status: 'active'
    }
];

const SEED_ISSUE_CENTERS = [
    {
        id: 'IC_Aathner',
        name: 'Aathner',
        sector: 'Aathner',
        district: 'Betul',
        managerName: 'Sunil Kadu',
        managerMobile: '9753030976',
        operatorName: 'Vijay Barthe',
        operatorMobile: '9406506766',
        status: 'active'
    },
    {
        id: 'IC_Bhainsdehi',
        name: 'Bhainsdehi',
        sector: 'Bhainsdehi',
        district: 'Betul',
        managerName: 'Sunil Kadu',
        managerMobile: '9753030976',
        operatorName: 'Raju Sirsam',
        operatorMobile: '8463040802',
        status: 'active'
    },
    {
        id: 'IC_Betul',
        name: 'Betul',
        sector: 'Betul',
        district: 'Betul',
        managerName: 'Parvatrao Mahski',
        managerMobile: '9302278164',
        operatorName: 'Shailesh Gujre',
        operatorMobile: '9399093004',
        status: 'active'
    },
    {
        id: 'IC_Bhimpur',
        name: 'Bhimpur',
        sector: 'Bhimpur',
        district: 'Betul',
        managerName: 'Gangaram Vanjare',
        managerMobile: '9406938890',
        operatorName: 'Rohit Patil',
        operatorMobile: '8305136324',
        status: 'active'
    },
    {
        id: 'IC_Multai',
        name: 'Multai',
        sector: 'Multai',
        district: 'Betul',
        managerName: 'Namrata Batti',
        managerMobile: '9098261807',
        operatorName: 'Omprakash Photfode',
        operatorMobile: '9131550210',
        status: 'active'
    },
    {
        id: 'IC_Amla',
        name: 'Amla',
        sector: 'Amla',
        district: 'Betul',
        managerName: 'Sanjay Pahade',
        managerMobile: '9691965380',
        operatorName: 'Gaurav Pawar',
        operatorMobile: '6262050062',
        status: 'active'
    },
    {
        id: 'IC_PrabhatPattan',
        name: 'PrabhatPattan',
        sector: 'PrabhatPattan',
        district: 'Betul',
        managerName: 'Namrata Batti',
        managerMobile: '9098261807',
        operatorName: 'Govinddas Pandole',
        operatorMobile: '6260647027',
        status: 'active'
    },
    {
        id: 'IC_Ghodadongri',
        name: 'Ghodadongri',
        sector: 'Ghodadongri',
        district: 'Betul',
        managerName: 'Baldev Mahski',
        managerMobile: '9893781561',
        operatorName: 'Yatish Nirapure',
        operatorMobile: '7415771495',
        status: 'active'
    },
    {
        id: 'IC_Shahpur',
        name: 'Shahpur',
        sector: 'Shahpur',
        district: 'Betul',
        managerName: 'Poonam Thakur',
        managerMobile: '9340502158',
        operatorName: 'Neeraj Pawar',
        operatorMobile: '8319067070',
        status: 'active'
    },
    {
        id: 'IC_DistrictOffice',
        name: 'District Office (Betul)',
        sector: 'District Office',
        district: 'Betul',
        managerName: 'Vikhyat Hindoliya (District Manager)',
        managerMobile: '8839223715',
        operatorName: 'Durga (District Office Operator)',
        operatorMobile: '9111443451',
        inchargeName: 'Surendra Joshi (PDS In-charge)',
        inchargeMobile: '9826329445',
        status: 'active'
    }
];

module.exports = {
    SEED_BRANCHES,
    SEED_ISSUE_CENTERS
};
