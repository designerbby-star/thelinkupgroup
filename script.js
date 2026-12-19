
/* =====================================================
   THE LINK UP GROUP
   MAIN APPLICATION JAVASCRIPT
   FRONTEND DEMO VERSION
===================================================== */

"use strict";

/* =====================================================
   1. GLOBAL SETTINGS
===================================================== */

const STORAGE_KEY = "LUG_APP_DATABASE_V1";
const SESSION_KEY = "LUG_CURRENT_SESSION";
const LANGUAGE_KEY = "lugLanguage";

let currentUser = null;
let selectedLanguage = localStorage.getItem(LANGUAGE_KEY) || "sw";
let myTransactionsOnly = false;
let currentEventFilter = "all";
let pendingRegistration = {};
let locationData = [];
let greetingTimers = [];


/* =====================================================
   2. TRANSACTION TYPES
===================================================== */

const transactionTypes = [
    "Debt",
    "Donation",
    "Fail to Donate",
    "Mapato",
    "Meeting Absent",
    "Meeting Late",
    "Month Fee",
    "Month Fee Not Paid",
    "Month Fee Permission Granted",
    "Others",
    "Paid Debt",
    "Share In",
    "Share Out",
    "Matumizi"
].sort((a, b) => a.localeCompare(b));

const debtTypes = [
    "Month Fee Permission Granted",
    "Month Fee Not Paid",
    "Meeting Absent",
    "Debt",
    "Fail to Donate",
    "Meeting Late"
];


/* =====================================================
   3. TRANSLATIONS
===================================================== */

const translations = {

    sw: {
        chooseLanguage: "Chagua lugha yako",
        groupDescription: "THE LINK UP GROUP ni kikundi kilichoanzishwa kuwaleta pamoja vijana wenye nia ya umoja, mshikamano, kusaidiana na kushirikiana katika shughuli za kijamii na kiuchumi.",
        visionTitle: "DIRA YETU",
        visionText: "Kujenga jamii inayoweza kusimama pamoja katika furaha, huzuni na changamoto, huku ikihamasisha maendeleo na ustawi wa wanachama.",
        missionTitle: "DHAMIRA YETU",
        missionText: "Kuimarisha umoja na mshikamano miongoni mwa wanachama bila ubaguzi.",
        back: "Rudi",
        getStarted: "Anza",
        loginTitle: "Ingia kwenye akaunti",
        loginDescription: "Ingiza taarifa za akaunti yako.",
        memberNumber: "Namba ya mwanachama",
        password: "Nenosiri",
        rememberMe: "Nikumbuke",
        forgotPassword: "Umesahau nenosiri?",
        login: "Ingia",
        noAccount: "Huna akaunti?",
        register: "Jisajili",
        registrationTitle: "Usajili wa mwanachama mpya",
        fullName: "Jina kamili",
        dateOfBirth: "Tarehe ya kuzaliwa",
        gender: "Jinsia",
        region: "Mkoa",
        district: "Wilaya",
        ward: "Kata",
        next: "Endelea",
        phoneTitle: "Namba ya simu",
        createPassword: "Tengeneza nenosiri",
        confirmPassword: "Thibitisha nenosiri",
        dashboardTransactionsEmpty: "Hakuna miamala iliyorekodiwa.",
        unknownMember: "Mwanachama hajulikani",
        dashboardNoDebtors: "Hakuna mwanachama mwenye deni.",
        dashboardNoEvents: "Hakuna matukio yajayo.",
        eventsEmpty: "Hakuna matukio katika kipengele hiki.",
        eventDefault: "Tukio",
        phoneDescription: "Ingiza namba yako ya simu ili kuendelea.",
        phoneNumber: "Namba ya simu",
        getOTP: "Pata OTP",
        verifyOTP: "Thibitisha OTP",
        otpDescription: "Ingiza namba sita za OTP.",
        verify: "Thibitisha",
        chooseGender: "Chagua jinsia",
        male: "Mwanaume",
        female: "Mwanamke",
        chooseRegion: "Chagua mkoa",
        chooseDistrict: "Chagua wilaya",
        chooseWard: "Chagua kata",
        enterPassword: "Ingiza nenosiri",
        constitutionTitle: "Katiba, sera na masharti",
        constitutionDescription: "Soma katiba, sera na masharti ya THE LINK UP GROUP kabla ya kuwasilisha ombi lako.",
        constitutionRule: "Mwanachama anakubali kufuata misingi, kanuni na maamuzi halali ya kikundi.",
        constitutionAccept: "Nimeisoma na kukubali katiba, sera na masharti.",
        submitApplication: "Tuma ombi",
        greetingDoingWell: "Natumaini unaendelea vizuri.",
        welcomeBack: "Karibu tena!",
        happyToSeeYou: "Tunafurahi kukuona tena.",
        dashboardTitle: "DASHBOARD",
        eventsTitle: "MATUKIO",
        transactionsTitle: "MIAMALA",
        attendanceTitle: "MAHUDHURIO",
        profileTitle: "WASIFU WANGU",
        managementTitle: "USIMAMIZI",
        myDebt: "Deni langu",
        memberRole: "Mwanachama",
        pendingStatus: "INASUBIRI",
        showAllTransactions: "Onyesha miamala yote",
        myTransactions: "Miamala yangu",
        transactionsEmpty: "Hakuna miamala iliyopatikana.",
        unknownMember: "Mwanachama hajulikani",
        memberNotFound: "Hakuna mwanachama aliyepatikana.",
        memberDetails: "Taarifa za mwanachama",
        memberDetailsDescription: "Taarifa zote za mwanachama.",
        membersTitle: "Wanachama",
        membersDescription: "Orodha ya wanachama wa THE LINK UP GROUP.",
        searchMember: "Tafuta mwanachama...",
        memberID: "Namba ya mwanachama",
        role: "Wadhifa",
        noPhone: "Hakuna namba ya simu",
        viewMemberDetails: "Angalia taarifa za mwanachama",
        personalInformation: "Taarifa binafsi",
        gender: "Jinsia",
        phoneNumber: "Namba ya simu",
        status: "Hali",
        financialInformation: "Taarifa za fedha",
        sharesIn: "Hisa zilizoingia",
        sharesOut: "Hisa zilizotoka",
        sharesBalance: "Salio la hisa",
        contributions: "Michango",
        debt: "Deni",
        attendance: "Mahudhurio",
        absent: "Hakuhudhuria",
        excused: "Ruhusa",
        totalMeetings: "Jumla ya mikutano",
        transactionHistory: "Historia ya miamala",
        noTransactionsRecorded: "Hakuna miamala iliyorekodiwa.",
        attendanceEmpty: "Hakuna mahudhurio yaliyorekodiwa bado.",
        present: "Amekuwepo",
        attendanceAbsent: "Hakuhudhuria",
        attendanceExcused: "Ana ruhusa",
        meeting: "Mkutano",
        memberName: "Jina la mwanachama",
        editProfile: "Hariri wasifu",
        memberPhoto: "Picha ya mwanachama",
        dragPhoto: "Vuta picha kuchagua sehemu unayotaka.",
        zoomPhoto: "Kuza picha",
        zoomInstructions: "Unaweza kukuza, kupunguza na kusogeza picha.",
        changePassword: "Badilisha nenosiri",
        currentPassword: "Nenosiri la sasa",
        newPassword: "Nenosiri jipya",
        confirmNewPassword: "Thibitisha nenosiri jipya",
        saveChanges: "Hifadhi mabadiliko",
        home: "Mwanzo",
        events: "Matukio",
        transactions: "Miamala",
        attendance: "Mahudhurio",
        profile: "Wasifu",
        manage: "Usimamizi",
        logout: "Toka",
        changeTheme: "Badilisha mandhari",

        groupBalance: "Salio la kikundi kwenye M-Koba",
        monthlySummary: "MUHTASARI WA FEDHA KWA MWEZI",
        activeMembers: "Wanachama hai",
        pendingMembers: "Wanachama wanaosubiri",
        recentTransactions: "Miamala ya hivi karibuni",
        upcomingEvents: "Matukio yajayo",
        viewAll: "Angalia yote",
        debtors: "Wanachama wenye madeni",
        leadership: "UONGOZI WA KIKUNDI",

        eventsMeetings: "Matukio na Mikutano",
        upcoming: "Yajayo",
        pastEvents: "Yaliyopita",
        all: "Yote",
        transactionsTitle: "MIAMALA",
        attendanceRegister: "Daftari la Mahudhurio",
        myProfile: "Wasifu Wangu",
        totalContributed: "Jumla ya Michango",
        members: "Wanachama",
        searchMember: "Tafuta mwanachama...",

        managementCenter: "Kituo cha Usimamizi",
        addTransaction: "Ongeza Muamala",
        addMember: "Ongeza Mwanachama",
        editDelete: "Hariri / Futa",
        addEvent: "Ongeza Tukio",
        manageLeaders: "Simamia Viongozi",
        recordAttendance: "Rekodi Mahudhurio",
        membershipApplications: "Maombi ya Uanachama",

        myTransactions: "Miamala Yangu",
        editProfile: "Hariri Wasifu",
        logoutConfirmTitle: "Thibitisha Kutoka",
        logoutConfirmMessage: "Una uhakika unataka kutoka kwenye akaunti yako?",
        cancel: "Ghairi",
        confirmLogout: "Ndiyo, Toka",

    },

    en: {
        chooseLanguage: "Choose your language",
        groupDescription: "THE LINK UP GROUP brings together young people who believe in unity, solidarity, mutual assistance and cooperation in social and economic activities.",
        visionTitle: "OUR VISION",
        visionText: "To build a community that stands together in happiness, sorrow and challenges while promoting members' development and well-being.",
        missionTitle: "OUR MISSION",
        missionText: "To strengthen unity and solidarity among members without discrimination.",
        back: "Back",
        getStarted: "Get Started",
        loginTitle: "Login to your account",
        loginDescription: "Enter your account information.",
        memberNumber: "Member ID",
        password: "Password",
        rememberMe: "Remember me",
        forgotPassword: "Forgot password?",
        login: "Login",
        noAccount: "Don't have an account?",
        register: "Register",
        registrationTitle: "New Member Registration",
        fullName: "Full Name",
        dateOfBirth: "Date of Birth",
        gender: "Gender",
        region: "Region",
        district: "District",
        ward: "Ward",
        next: "Next",
        phoneTitle: "Phone Number",
        createPassword: "Create Password",
        confirmPassword: "Confirm Password",
        dashboardTransactionsEmpty: "No transactions recorded.",
        unknownMember: "Unknown member",
        dashboardNoDebtors: "No member has an outstanding debt.",
        dashboardNoEvents: "No upcoming events.",
        eventsEmpty: "No events in this category.",
        eventDefault: "Event",
        phoneDescription: "Enter your phone number to continue.",
        phoneNumber: "Phone Number",
        getOTP: "Get OTP",
        verifyOTP: "Verify OTP",
        otpDescription: "Enter the six-digit OTP.",
        verify: "Verify",
        chooseGender: "Select gender",
        male: "Male",
        female: "Female",
        chooseRegion: "Select region",
        chooseDistrict: "Select district",
        chooseWard: "Select ward",
        enterPassword: "Enter password",
        constitutionTitle: "Constitution, Policies and Terms",
        constitutionDescription: "Read THE LINK UP GROUP constitution, policies and terms before submitting your application.",
        constitutionRule: "Members agree to follow the group's principles, rules and lawful decisions.",
        constitutionAccept: "I have read and accepted the constitution, policies and terms.",
        submitApplication: "Submit Application",
        greetingDoingWell: "I hope you're doing well.",
        welcomeBack: "Welcome back!",
        happyToSeeYou: "We are happy to see you again.",
        dashboardTitle: "DASHBOARD",
        eventsTitle: "EVENTS",
        transactionsTitle: "TRANSACTIONS",
        attendanceTitle: "ATTENDANCE",
        profileTitle: "MY PROFILE",
        managementTitle: "MANAGEMENT",
        myDebt: "My debt",
        memberRole: "Member",
        pendingStatus: "PENDING",
        showAllTransactions: "Show All Transactions",
        myTransactions: "My Transactions",
        transactionsEmpty: "No transactions found.",
        unknownMember: "Unknown member",
        memberNotFound: "No member found.",
        memberDetails: "Member Details",
        memberDetailsDescription: "All member information.",
        membersTitle: "Members",
        membersDescription: "THE LINK UP GROUP member directory.",
        searchMember: "Search member...",
        memberID: "Member ID",
        role: "Role",
        noPhone: "No phone number",
        viewMemberDetails: "View Member Details",
        personalInformation: "Personal Information",
        phoneNumber: "Phone Number",
        status: "Status",
        financialInformation: "Financial Information",
        sharesIn: "Shares In",
        sharesOut: "Shares Out",
        sharesBalance: "Shares Balance",
        contributions: "Contributions",
        debt: "Debt",
        attendance: "Attendance",
        absent: "Absent",
        excused: "Excused",
        totalMeetings: "Total Meetings",
        transactionHistory: "Transaction History",
        noTransactionsRecorded: "No transactions recorded.",
        attendanceEmpty: "No attendance records yet.",
        present: "Present",
        attendanceAbsent: "Absent",
        attendanceExcused: "Excused",
        meeting: "Meeting",
        memberName: "Member Name",
        editProfile: "Edit Profile",
        memberPhoto: "Member Photo",
        dragPhoto: "Drag the image to select the area you want.",
        zoomPhoto: "Zoom Image",
        zoomInstructions: "You can zoom in, zoom out and move the image.",
        changePassword: "Change Password",
        currentPassword: "Current Password",
        newPassword: "New Password",
        confirmNewPassword: "Confirm New Password",
        saveChanges: "Save Changes",
        home: "Home",
        events: "Events",
        transactions: "Transactions",
        attendance: "Attendance",
        profile: "Profile",
        manage: "Manage",
        logout: "Logout",
        changeTheme: "Change theme",

        groupBalance: "Group Balance in M-Koba",
        monthlySummary: "MONTHLY FINANCIAL SUMMARY",
        activeMembers: "Active Members",
        pendingMembers: "Pending Members",
        recentTransactions: "Recent Transactions",
        upcomingEvents: "Upcoming Events",
        viewAll: "View All",
        debtors: "Members with Debts",
        leadership: "GROUP LEADERSHIP",

        eventsMeetings: "Events & Meetings",
        upcoming: "Upcoming",
        pastEvents: "Past Events",
        all: "All",
        transactionsTitle: "TRANSACTIONS",
        attendanceRegister: "Attendance Register",
        myProfile: "My Profile",
        totalContributed: "Total Contributed",
        members: "Members",
        searchMember: "Search member...",

        managementCenter: "Management Center",
        addTransaction: "Add Transaction",
        addMember: "Add Member",
        editDelete: "Edit / Delete",
        addEvent: "Add Event",
        manageLeaders: "Manage Leaders",
        recordAttendance: "Record Attendance",
        membershipApplications: "Membership Applications",

        myTransactions: "My Transactions",
        editProfile: "Edit Profile",
        logoutConfirmTitle: "Confirm Logout",
        logoutConfirmMessage: "Are you sure you want to log out of your account?",
        cancel: "Cancel",
        confirmLogout: "Yes, Logout"

    }

};

function translate(key) {
    return translations[selectedLanguage]?.[key]
        || translations.en?.[key]
        || key;
}

/* =====================================================
   4. DATABASE
===================================================== */

function createDefaultDatabase() {

    return {

        members: [
            {
                id: "LUG-202509-M001",
                name: "IDDI JOHN",
                password: "644994",
                gender: "Male",
                phone: "",
                dob: "",
                region: "Dodoma",
                district: "",
                ward: "",
                role: "Mhazini",
                status: "ACTIVE",
                profileImage: "",
                createdAt: new Date().toISOString()
            }
        ],

        transactions: [],

        events: [],

        attendance: [],

        leaders: [
            {
                id: "L1",
                name: "IDDI JOHN",
                memberId: "LUG-202509-M001",
                role: "Mhazini",
                image: ""
            },
            {
                id: "L2",
                name: "Haijawekwa",
                memberId: "",
                role: "Mwenyekiti",
                image: ""
            },
            {
                id: "L3",
                name: "Haijawekwa",
                memberId: "",
                role: "Katibu",
                image: ""
            },
            {
                id: "L4",
                name: "Haijawekwa",
                memberId: "",
                role: "Mjumbe wa Kwanza",
                image: ""
            },
            {
                id: "L5",
                name: "Haijawekwa",
                memberId: "",
                role: "Mjumbe wa Pili",
                image: ""
            }
        ]

    };

}


function loadDatabase() {

    try {

        const saved = localStorage.getItem(STORAGE_KEY);

        if (!saved) {

            const initial = createDefaultDatabase();

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(initial)
            );

            return initial;
        }

        const db = JSON.parse(saved);

        return {
            ...createDefaultDatabase(),
            ...db,
            members: db.members || [],
            transactions: db.transactions || [],
            events: db.events || [],
            attendance: db.attendance || [],
            leaders: db.leaders || []
        };

    } catch (error) {

        console.error("Database error:", error);

        return createDefaultDatabase();

    }

}


let database = loadDatabase();


function saveDatabase() {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(database)
    );

    refreshApplication();

}


/* =====================================================
   5. GENERAL HELPERS
===================================================== */

function money(amount) {

    return "TZS " + Number(amount || 0).toLocaleString(
        "en-TZ",
        {
            maximumFractionDigits: 2
        }
    );

}


function formatDate(date) {

    if (!date) return "-";

    const d = new Date(date);

    if (isNaN(d.getTime())) return "-";

    return d.toLocaleDateString(
        selectedLanguage === "sw" ? "sw-TZ" : "en-GB",
        {
            day: "2-digit",
            month: "short",
            year: "numeric"
        }
    );

}


function escapeHTML(value) {

    return String(value ?? "").replace(
        /[&<>"']/g,
        char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[char]
    );

}


function setText(id, value) {

    const element = document.getElementById(id);

    if (element) {
        element.textContent = value;
    }

}


function getInitials(name) {

    return String(name || "LUG")
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map(word => word[0]?.toUpperCase() || "")
        .join("");

}


function getFirstName(name) {

    return String(name || "").trim().split(/\s+/)[0] || "Member";

}


function generateID() {

    const now = new Date();

    const year = now.getFullYear();

    const month = String(now.getMonth() + 1)
        .padStart(2, "0");

    const existingNumbers = database.members.map(member => {

        const id = String(member.id || "");

        const match = id.match(/-M(\d+)$/);

        return match ? Number(match[1]) : 0;

    });

    const highestNumber = Math.max(0, ...existingNumbers);

    const nextNumber = String(highestNumber + 1)
        .padStart(3, "0");

    return `LUG-${year}${month}-M${nextNumber}`;

}


function toast(message, type = "success") {

    const container = document.getElementById("toastContainer");

    if (!container) return;

    const element = document.createElement("div");

    element.className = "toast";

    element.style.borderLeft =
        type === "error"
            ? "4px solid #e74c3c"
            : "4px solid #19b879";

    element.textContent = message;

    container.appendChild(element);

    setTimeout(() => element.remove(), 3500);

}


function getMember(id) {

    return database.members.find(m => m.id === id);

}


function isLeader() {

    return Boolean(
        currentUser &&
        currentUser.role &&
        currentUser.status === "ACTIVE" &&
        [
            "Mhazini",
            "Mwenyekiti",
            "Katibu",
            "Mjumbe wa Kwanza",
            "Mjumbe wa Pili"
        ].includes(currentUser.role)
    );

}


function requireLeader() {

    if (!isLeader()) {

        toast(
            "Huna ruhusa ya kufanya kitendo hiki.",
            "error"
        );

        return false;

    }

    return true;

}


/* =====================================================
   6. LANGUAGE
===================================================== */

function selectLanguage(language) {

    selectedLanguage = language;

    localStorage.setItem(LANGUAGE_KEY, language);

    applyLanguage();

    if (currentUser && database) {
        refreshApplication();
    }

    goToPage("getStartedPage");

}



function applyLanguage() {

    document.documentElement.lang = selectedLanguage;

    const languageData = translations[selectedLanguage];

    if (!languageData) return;

    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.dataset.i18n;

        if (languageData[key] !== undefined) {
            element.textContent = languageData[key];
        }

    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {

        const key = element.dataset.i18nPlaceholder;

        if (languageData[key] !== undefined) {
            element.placeholder = languageData[key];
        }

    });

    document.querySelectorAll("[data-i18n-title]").forEach(element => {

        const key = element.dataset.i18nTitle;

        if (languageData[key] !== undefined) {
            element.title = languageData[key];
        }

    });

    const slogan = document.querySelector(".slogan");

    if (slogan) {
        slogan.textContent = selectedLanguage === "sw"
            ? "UMOJA WETU, NGUVU YETU"
            : "OUR UNITY, OUR STRENGTH";
    }

}



/* =====================================================
   7. PAGE NAVIGATION
===================================================== */

function goToPage(pageId) {

    const target = document.getElementById(pageId);

    if (!target) {
        console.error("Page not found:", pageId);
        return;
    }

    document.querySelectorAll(".page").forEach(page => {

        page.classList.remove("active");

    });

    target.classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


function animatePage(pageId) {

    const target = document.getElementById(pageId);

    if (!target) return;

    const loader = document.getElementById("appLoader");

    if (loader) loader.classList.remove("hidden");

    setTimeout(() => {

        if (loader) loader.classList.add("hidden");

        goToPage(pageId);

    }, 450);

}


/* =====================================================
   8. PASSWORD VISIBILITY
===================================================== */

function togglePassword(inputId, button) {

    const input = document.getElementById(inputId);

    if (!input) return;

    const showing = input.type === "password";

    input.type = showing ? "text" : "password";

    const icon = button.querySelector("i");

    if (icon) {

        icon.className = showing
            ? "fa-solid fa-eye-slash"
            : "fa-solid fa-eye";

    }

}


/* =====================================================
   9. LOGIN
===================================================== */

document.getElementById("loginForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const memberId = document.getElementById(
            "loginMemberID"
        ).value.trim().toUpperCase();

        const password = document.getElementById(
            "loginPassword"
        ).value;

        const remember = document.getElementById(
            "rememberMe"
        ).checked;

        const member = database.members.find(m => {

            return m.id.toUpperCase() === memberId &&
                m.password === password;

        });

        if (!member) {

            toast(
                "Namba ya mwanachama au nenosiri si sahihi.",
                "error"
            );

            return;

        }

        if (member.status !== "ACTIVE") {

            toast(
                "Akaunti yako haijawezeshwa. Wasiliana na uongozi.",
                "error"
            );

            return;

        }

        currentUser = member;

        localStorage.setItem(
            SESSION_KEY,
            member.id
        );

        if (remember) {

            localStorage.setItem(
                "LUG_REMEMBERED_ID",
                member.id
            );

        } else {

            localStorage.removeItem("LUG_REMEMBERED_ID");

        }

        startGreeting();

    });


/* =====================================================
   10. GREETING ANIMATION
===================================================== */

function clearGreetingTimers() {

    greetingTimers.forEach(timer => clearTimeout(timer));

    greetingTimers = [];

}


function startGreeting() {

    clearGreetingTimers();

    goToPage("greetingPage");

    const name = getFirstName(currentUser.name);
    const hour = new Date().getHours();

    let greeting;

    if (hour < 12) {
        greeting = selectedLanguage === "sw"
            ? "Habari za asubuhi"
            : "Good morning";
    } else if (hour < 18) {
        greeting = selectedLanguage === "sw"
            ? "Habari za mchana"
            : "Good afternoon";
    } else {
        greeting = selectedLanguage === "sw"
            ? "Habari za jioni"
            : "Good evening";
    }

    const title = document.getElementById("greetingText");
    const message = document.getElementById("greetingMessage");

    const progress = document.querySelector(
        ".greeting-progress span"
    );

    function showGreeting(text, subtitle) {

        title.style.animation = "none";
        message.style.animation = "none";

        void title.offsetWidth;

        title.textContent = text;
        message.textContent = subtitle;

        title.style.animation = "greetingText 1s ease";
        message.style.animation = "greetingText 1s ease";
    }

    if (progress) {

        progress.style.animation = "none";

        void progress.offsetWidth;

        progress.style.animation =
            "progress 3s linear forwards";
    }

    showGreeting(
        `${greeting}, ${name}.`,
        translate("happyToSeeYou")
    );

    greetingTimers.push(setTimeout(() => {

        showGreeting(
            translate("greetingDoingWell"),
            selectedLanguage === "sw"
                ? "Tunatumaini unaendelea vizuri."
                : "Have a wonderful day."
        );

    }, 3000));

    greetingTimers.push(setTimeout(() => {

        showGreeting(
            translate("welcomeBack"),
            currentUser.name
        );

    }, 6000));

    greetingTimers.push(setTimeout(() => {

        openApplication();

    }, 9000));

}


/* =====================================================
   11. OPEN APPLICATION
===================================================== */

function openApplication() {

    if (!currentUser) return;

    goToPage("appPage");

    updateUserInterface();

    refreshApplication();

    showTab("homeTab");

}

function updateUserInterface() {

    if (!currentUser) return;

    const initials = getInitials(currentUser.name);

const imageHTML = currentUser.profileImage
    ? `<img src="${escapeHTML(currentUser.profileImage)}"
            alt="Profile"
            class="member-avatar-image">`
    : `<span class="member-avatar-initials">${escapeHTML(initials)}</span>`;

    const headerProfile = document.getElementById("headerProfile");
    const sideAvatar = document.getElementById("sideMemberAvatar");
    const profileAvatar = document.getElementById("profileAvatar");

    if (headerProfile) headerProfile.innerHTML = imageHTML;
    if (sideAvatar) sideAvatar.innerHTML = imageHTML;
    if (profileAvatar) profileAvatar.innerHTML = imageHTML;

   setText("dashboardGreeting", translate("welcomeBack"));
    setText("dashboardMemberName", currentUser.name);
    setText("sideMemberName", currentUser.name);
    setText("sideMemberID", currentUser.id);
    setText("profileName", currentUser.name);
    setText("profileMemberID", currentUser.id);

    // ROLE COLORS
    const roleElement = document.getElementById("profileRole");

    if (roleElement) {

        roleElement.textContent = currentUser.role || translate("memberRole");
        roleElement.className = "profile-role-badge";

        const role = (currentUser.role || "").toLowerCase();

        if (role.includes("hazini")) {
            roleElement.classList.add("profile-role-mhazini");
        }
        else if (role.includes("katibu")) {
            roleElement.classList.add("profile-role-katibu");
        }
        else if (role.includes("mwenyekiti")) {
            roleElement.classList.add("profile-role-mwenyekiti");
        }
        else if (role.includes("mjumbe")) {
            roleElement.classList.add("profile-role-mjumbe");
        }
    }

    // STATUS COLOR
    const statusElement = document.getElementById("profileStatus");

    if (statusElement) {
        statusElement.textContent = currentUser.status || "PENDING";
        statusElement.className = "profile-status-badge";
    }

    // MEMBER DEBT
    const debtElement = document.getElementById("profileDebt");

    if (debtElement) {

        const memberDebt = calculateMemberDebt(currentUser.id);

        debtElement.innerHTML = `
            <i class="fa-solid fa-wallet"></i>
           ${translate("myDebt")}: ${money(Math.max(0, memberDebt))}
        `;
    }

    // MANAGEMENT BUTTON
    const manageButton = document.getElementById("manageMenuButton");

    if (manageButton) {

        manageButton.classList.toggle(
            "hidden",
            !isLeader()
        );

    }

}


/* =====================================================
   12. BOTTOM NAVIGATION
===================================================== */

function showTab(tabId, button = null) {

    if (tabId === "manageTab" && !requireLeader()) {
        return;
    }

    const target = document.getElementById(tabId);

    if (!target) return;

    document.querySelectorAll(".tab-content").forEach(tab => {

        tab.classList.remove("active");

    });

    target.classList.add("active");

    document.querySelectorAll(".nav-item").forEach(nav => {

        nav.classList.remove("active");

    });

    const tabButtons = {

        eventsTab: 0,
        attendanceTab: 1,
        homeTab: 2,
        transactionsTab: 3,
        profileTab: 4

    };

    const index = tabButtons[tabId];

    if (index !== undefined) {

        document.querySelectorAll(".nav-item")[index]
            ?.classList.add("active");

    }

    const titles = {

     homeTab: translate("dashboardTitle"),
     eventsTab: translate("eventsTitle"),
     transactionsTab: translate("transactionsTitle"),
     attendanceTab: translate("attendanceTitle"),
     profileTab: translate("profileTitle"),
     manageTab: translate("managementTitle")

    };

    setText(
        "currentPageTitle",
        titles[tabId] || "THE LINK UP GROUP"
    );

    closeSideMenu();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    if (tabId === "eventsTab") renderEvents();

    if (tabId === "transactionsTab") renderTransactions();

    if (tabId === "attendanceTab") renderAttendance();

    if (tabId === "profileTab") renderMembers();

    if (tabId === "manageTab") renderManagementHome();

}


/* =====================================================
   13. SIDE MENU
===================================================== */

function toggleSideMenu() {

    const menu = document.getElementById("sideMenu");

    const overlay = document.getElementById(
        "sideMenuOverlay"
    );

    menu.classList.toggle("open");

    overlay.classList.toggle("show");

}


function closeSideMenu() {

    document.getElementById("sideMenu")
        ?.classList.remove("open");

    document.getElementById("sideMenuOverlay")
        ?.classList.remove("show");

}


/* =====================================================
   14. THEME
===================================================== */

function toggleTheme() {

    document.body.classList.toggle("light-mode");

    const light = document.body.classList.contains(
        "light-mode"
    );

    localStorage.setItem(
        "LUG_THEME",
        light ? "light" : "dark"
    );

    const icon = document.getElementById("themeIcon");

    if (icon) {

        icon.className = light
            ? "fa-solid fa-sun"
            : "fa-solid fa-moon";

    }

}


function loadTheme() {

    const theme = localStorage.getItem("LUG_THEME");

    if (theme === "light") {

        document.body.classList.add("light-mode");

        setText("themeIcon", "☀");

        const icon = document.getElementById("themeIcon");

        if (icon) icon.className = "fa-solid fa-sun";

    }

}


/* =====================================================
   15. FINANCIAL CALCULATIONS
===================================================== */

function calculateFinances() {

    const transactions = database.transactions
    .slice()
    .reverse();

    const sum = (types, direction = null) => {

        return transactions
            .filter(t => {

                const typeMatch = types.includes(t.type);

                const directionMatch = direction
                    ? t.direction === direction
                    : true;

                return typeMatch && directionMatch;

            })
            .reduce((total, t) => total + Number(t.amount || 0), 0);

    };


    const communityIncome =
        sum(["Month Fee", "Mapato", "Paid Debt", "Donation"]);

    const communityExpenses =
        sum(["Matumizi"]);

    const communityBalance =
        communityIncome - communityExpenses;


    const sharesIn = sum(["Share In"]);

    const sharesOut = sum(["Share Out"]);

    const sharesBalance = sharesIn - sharesOut;


    const otherIncome = sum(["Others"], "in");

    const otherExpenses = sum(["Others"], "out");

    const otherBalance = otherIncome - otherExpenses;


    const groupBalance =
        communityBalance + sharesBalance + otherBalance;


    const currentMonth = new Date().getMonth();

    const currentYear = new Date().getFullYear();

    const monthlyTransactions = transactions.filter(t => {

        const d = new Date(t.date + "T00:00:00");

        return d.getMonth() === currentMonth &&
            d.getFullYear() === currentYear;

    });

    const monthlySum = type => {

        return monthlyTransactions
            .filter(t => t.type === type)
            .reduce((total, t) => total + Number(t.amount || 0), 0);

    };


    const monthlyFees = monthlySum("Month Fee");

    const monthlySharesIn = monthlySum("Share In");

    const monthlySharesOut = monthlySum("Share Out");

    const monthlyIncome =
        monthlySum("Mapato") +
        monthlySum("Donation") +
        monthlySum("Paid Debt");

    const monthlyExpenses = monthlySum("Matumizi");


    return {

        communityBalance,
        sharesBalance,
        otherBalance,
        groupBalance,

        monthlyFees,
        monthlySharesIn,
        monthlySharesOut,
        monthlyIncome,
        monthlyExpenses,

        sharesIn,
        sharesOut,
        communityIncome,
        communityExpenses

    };

}


/* =====================================================
   16. DEBTS
===================================================== */

function calculateMemberDebt(memberId) {

    return database.transactions
        .filter(t => t.memberId === memberId)
        .reduce((total, t) => {

            const amount = Number(t.amount || 0);

            if (debtTypes.includes(t.type)) {

                return total + amount;

            }

            if (t.type === "Paid Debt") {

                return total - amount;

            }

            return total;

        }, 0);

}


function getDebtors() {

    return database.members
        .map(member => ({

            ...member,
            debt: calculateMemberDebt(member.id)

        }))
        .filter(member => member.debt > 0)
        .sort((a, b) => b.debt - a.debt);

}


/* =====================================================
   17. DASHBOARD
===================================================== */

function renderDashboard() {

    const finances = calculateFinances();

    setText("groupBalance", money(finances.groupBalance));

    setText("communityBalance", money(finances.communityBalance));

    setText("sharesBalance", money(finances.sharesBalance));

    setText("otherBalance", money(finances.otherBalance));

    setText("monthlyFeesTotal", money(finances.monthlyFees));

    setText("monthlySharesIn", money(finances.monthlySharesIn));

    setText("monthlySharesOut", money(finances.monthlySharesOut));

    setText("monthlyIncome", money(finances.monthlyIncome));

    setText("monthlyExpenses", money(finances.monthlyExpenses));


    const active = database.members.filter(
        m => m.status === "ACTIVE"
    ).length;

    const pending = database.members.filter(
        m => m.status === "PENDING"
    ).length;

    setText("activeMembers", active);

    setText("pendingMembers", pending);


    if (currentUser) {

        const contributed = database.transactions
            .filter(t =>
                t.memberId === currentUser.id &&
                ["Month Fee", "Share In", "Donation", "Mapato", "Others"].includes(t.type) &&
                t.direction !== "out"
            )
            .reduce((total, t) => total + Number(t.amount || 0), 0);

        setText("totalContributed", money(contributed));

    }


    renderRecentTransactions();

    renderDashboardEvents();

    renderDashboardDebtors();

    renderLeadership();

}


/* =====================================================
   18. RECENT TRANSACTIONS
===================================================== */

function renderRecentTransactions() {

    const container = document.getElementById(
        "recentTransactions"
    );

    if (!container) return;

    const list = [...database.transactions]
    .reverse()
    .slice(0, 10);

    if (!list.length) {

        container.innerHTML = `<p>${translate("dashboardTransactionsEmpty")}</p>`;

        return;

    }

    container.innerHTML = list.map(t => {

        const member = getMember(t.memberId);

        const amount = Number(t.amount || 0);

        return `
            <div class="transaction-item">

                <div class="transaction-info">

                    <h4>${escapeHTML(member?.name || translate("unknownMember"))}</h4>

                    <p>
                        ${escapeHTML(t.type)}
                        • ${formatDate(t.date)}
                    </p>

                </div>

                <div class="transaction-amount">
                    ${money(amount)}
                </div>

            </div>
        `;

    }).join("");

}


/* =====================================================
   19. DASHBOARD DEBTORS
===================================================== */

function renderDashboardDebtors() {

    const container = document.getElementById(
        "dashboardDebtors"
    );

    if (!container) return;

    const debtors = getDebtors();

    if (!debtors.length) {

       container.innerHTML = `<p>${translate("dashboardNoDebtors")}</p>`;

        return;

    }

    container.innerHTML = debtors.map(member => `

        <div class="member-row">

            <div>
                <h4>${escapeHTML(member.name)}</h4>
                <p>${escapeHTML(member.id)}</p>
            </div>

            <strong>${money(member.debt)}</strong>

        </div>

    `).join("");

}


/* =====================================================
   20. LEADERSHIP
===================================================== */


function renderLeadership() {

    const container = document.getElementById("leadershipList");

    if (!container) return;

    container.innerHTML = database.leaders.map(leader => {

        // Tafuta taarifa za mwanachama anayehusika
        const member = database.members.find(m =>
            m.id === leader.memberId
        );

        // Chukua picha kutoka kwenye profile ya mwanachama
        const image = member?.profileImage || member?.image;

        const avatar = image
            ? `<img src="${escapeHTML(image)}" alt="${escapeHTML(leader.name)}">`
            : `<div class="leader-avatar">${escapeHTML(getInitials(leader.name))}</div>`;

        return `

            <div class="leader-card">

                ${avatar}

                <h4>${escapeHTML(leader.name)}</h4>

                <p>${escapeHTML(leader.role)}</p>

            </div>

        `;

    }).join("");

}



/* =====================================================
   21. EVENTS
===================================================== */


function renderDashboardEvents() {

    const container = document.getElementById("dashboardEvents");

    if (!container) return;

    const today = new Date().toISOString().slice(0, 10);

    const events = database.events
        .filter(e => e.date >= today)
        .sort((a, b) => a.date.localeCompare(b.date));

    if (!events.length) {
       container.innerHTML = `<p>${translate("dashboardNoEvents")}</p>`;
        return;
    }

    const cards = events.map(event => `

        <div class="event-card">

            ${
                event.image
                    ? `<img src="${escapeHTML(event.image)}" alt="Event">`
                    : ""
            }

            <div class="event-card-content">

                <h4>${escapeHTML(event.title)}</h4>

                <p>
                    <i class="fa-regular fa-calendar"></i>
                    ${formatDate(event.date)}
                </p>

                <p>
                    <i class="fa-solid fa-location-dot"></i>
                    ${escapeHTML(event.place)}
                </p>

                <p>${escapeHTML(event.description)}</p>

            </div>

        </div>

    `).join("");

    container.innerHTML = `
        <div class="dashboard-events-track">
            <div class="dashboard-events-group">
                ${cards}
            </div>

            <div class="dashboard-events-group" aria-hidden="true">
                ${cards}
            </div>
        </div>
    `;

}



function renderEvents() {

    const container = document.getElementById("eventsList");

    if (!container) return;

    const today = new Date().toISOString().slice(0, 10);

    let events = [...database.events];

    if (currentEventFilter === "upcoming") {

        events = events.filter(e => e.date >= today);

    }

    if (currentEventFilter === "past") {

        events = events.filter(e => e.date < today);

    }

    events.sort((a, b) => a.date.localeCompare(b.date));

    container.innerHTML = events.length
        ? events.map(event => `

            <div class="event-card">

                ${
                    event.image
                        ? `<img src="${escapeHTML(event.image)}" alt="Event">`
                        : ""
                }

                <div class="event-card-content">

                    <h4>${escapeHTML(event.title)}</h4>

                    <p>${formatDate(event.date)}</p>

                    <p>${escapeHTML(event.type || translate("eventDefault"))}</p>

                    <p>${escapeHTML(event.place)}</p>

                    <p>${escapeHTML(event.description)}</p>

                </div>

            </div>

        `).join("")
        : `<p>${translate("eventsEmpty")}</p>`;

}


function filterEvents(filter, button = null) {

    currentEventFilter = filter;

    document.querySelectorAll("#eventsTab .filter-buttons button")
        .forEach(btn => btn.classList.remove("active"));

    if (button) {
        button.classList.add("active");
    } else {
        const buttons = document.querySelectorAll(
            "#eventsTab .filter-buttons button"
        );

        const index = {
            upcoming: 0,
            past: 1,
            all: 2
        }[filter];

        if (buttons[index]) {
            buttons[index].classList.add("active");
        }
    }

    renderEvents();
}

/* =====================================================
   22. TRANSACTIONS
===================================================== */

function renderTransactions() {

    const container = document.getElementById("transactionsList");

    if (!container) return;

    let list = [...database.transactions];

    if (myTransactionsOnly && currentUser) {
        list = list.filter(
            t => t.memberId === currentUser.id
        );
    }

    list.reverse();

    if (!list.length) {
        container.innerHTML =
            `<p>${translate("transactionsEmpty")}</p>`;
        return;
    }

    container.innerHTML = list.map(t => {

        const member = getMember(t.memberId);

        return `
            <div class="transaction-item">

                <div class="transaction-info">

                    <h4>${escapeHTML(t.type)}</h4>

                    <p>${escapeHTML(
                        member?.name || translate("unknownMember")
                    )}</p>

                    <p>${formatDate(t.date)}</p>

                    <p>${escapeHTML(t.description || "")}</p>

                </div>

                <strong>${money(t.amount)}</strong>

            </div>
        `;

    }).join("");

}


function toggleMyTransactions() {

    myTransactionsOnly = !myTransactionsOnly;

    const button = document.getElementById(
        "myTransactionsButton"
    );

    if (button) {
        button.textContent = myTransactionsOnly
            ? translate("showAllTransactions")
            : translate("myTransactions");
    }

    renderTransactions();

}


/* =====================================================
   23. MEMBERS
===================================================== */


function renderMembers(search = "") {

    const container = document.getElementById("membersList");

    if (!container) return;

    const query = search.toLowerCase().trim();
    const leader = isLeader();

    const members = [...database.members]
        .filter(m => {

            const nameMatch = (m.name || "").toLowerCase().includes(query);

            const phoneMatch = String(m.phone || "").includes(query);

            const idMatch = leader &&
                String(m.id || "").toLowerCase().includes(query);

            return nameMatch || phoneMatch || idMatch;

        })
        .sort((a, b) => a.name.localeCompare(b.name));

    if (!members.length) {
        container.innerHTML = `
            <div class="management-empty">
                ${translate("memberNotFound")}
            </div>
        `;
        return;
    }

    container.innerHTML = members.map(member => {

        const initials = getInitials(member.name || "");

        const image = member.profileImage || member.image;

        const avatar = image
              ? `<img src="${escapeHTML(image)}"
                  alt="${escapeHTML(member.name)}"
                  class="member-avatar-image">`
             : `<span class="member-avatar-initials">
                   ${escapeHTML(initials)}
                 </span>`;

        const role = (member.role || "").toLowerCase();

        let roleClass = "profile-role-mjumbe";

        if (role.includes("hazini")) {
            roleClass = "profile-role-mhazini";
        }
        else if (role.includes("katibu")) {
            roleClass = "profile-role-katibu";
        }
        else if (role.includes("mwenyekiti")) {
            roleClass = "profile-role-mwenyekiti";
        }
        else if (role.includes("mjumbe")) {
            roleClass = "profile-role-mjumbe";
        }

        return `

            <div class="member-card">

                <div class="member-card-top">

                    <div class="member-card-avatar">
                        ${avatar}
                    </div>

                    <div class="member-card-info">

                        <button type="button"
                            class="member-name-button"
                            onclick="showMemberDetails('${escapeHTML(member.id)}')">

                            ${escapeHTML(member.name)}

                        </button>

                        <span class="profile-status-badge">
                            ${escapeHTML(member.status || "PENDING")}
                        </span>

                    </div>

                </div>

                <div class="member-card-details">

                    ${leader ? `
                        <p>
                            <i class="fa-solid fa-id-card"></i>
                            ${translate("memberID")}:
                            <strong>${escapeHTML(member.id)}</strong>
                        </p>
                    ` : ""}

                    <p>
                        <i class="fa-solid fa-user-tag"></i>
                        Role:
                        <span class="profile-role-badge ${roleClass}">
                            ${escapeHTML(member.role || "Member")}
                        </span>
                    </p>

                    <p>
                        <i class="fa-solid fa-phone"></i>
                        ${escapeHTML(member.phone || translate("noPhone"))}
                    </p>

                </div>

                <button type="button"
                    class="member-view-button"
                    onclick="showMemberDetails('${escapeHTML(member.id)}')">

                    ${translate("viewMemberDetails")}
                    <i class="fa-solid fa-arrow-right"></i>

                </button>

            </div>

        `;

    }).join("");

}


function searchMembers(value) {

    renderMembers(value);

}



function showMemberDetails(memberId) {

    const member = getMember(memberId);

    if (!member) return;

    const openedFromProfile = document.getElementById("profileTab")
    ?.classList.contains("active");

    const leader = isLeader();

    const initials = getInitials(member.name || "");

    const image = member.profileImage || member.image;

    const avatar = image
        ? `<img src="${escapeHTML(image)}" alt="Profile">`
        : `<span>${escapeHTML(initials)}</span>`;

    const role = (member.role || "").toLowerCase();

    let roleClass = "profile-role-mjumbe";

    if (role.includes("hazini")) {
        roleClass = "profile-role-mhazini";
    }
    else if (role.includes("katibu")) {
        roleClass = "profile-role-katibu";
    }
    else if (role.includes("mwenyekiti")) {
        roleClass = "profile-role-mwenyekiti";
    }
    else if (role.includes("mjumbe")) {
        roleClass = "profile-role-mjumbe";
    }

    const transactions = database.transactions
        .filter(t => t.memberId === memberId);

    const sharesIn = transactions
        .filter(t => t.type === "Share In")
        .reduce((s, t) => s + Number(t.amount || 0), 0);

    const sharesOut = transactions
        .filter(t => t.type === "Share Out")
        .reduce((s, t) => s + Number(t.amount || 0), 0);

    const contributions = transactions
        .filter(t =>
            ["Month Fee", "Donation", "Mapato", "Paid Debt"]
                .includes(t.type)
        )
        .reduce((s, t) => s + Number(t.amount || 0), 0);

    const debt = Math.max(0, calculateMemberDebt(memberId));

    const attendance = database.attendance
        .filter(a => a.memberId === memberId);

    const present = attendance.filter(a => a.status === "P").length;

    const absent = attendance.filter(a =>
        a.status === "X" || a.status === "A"
    ).length;

    const excused = attendance.filter(a => a.status === "R").length;

    const recentTransactions = transactions
        .slice()
        .reverse()
        .slice(0, 10);

    const transactionHTML = recentTransactions.length
        ? recentTransactions.map(t => `

            <div class="member-detail-record">

                <div>
                    <strong>${escapeHTML(t.type)}</strong>
                    <small>${escapeHTML(formatDate(t.date))}</small>
                    <small>${escapeHTML(t.description || "")}</small>
                </div>

                <strong>${money(t.amount)}</strong>

            </div>

        `).join("")
        : `<div class="management-empty">${translate("noTransactionsRecorded")}</div>`;

    const content = `

        <div class="member-detail-profile">

            <div class="member-detail-avatar">
                ${avatar}
            </div>

            <h2>${escapeHTML(member.name)}</h2>

            <span class="profile-role-badge ${roleClass}">
                ${escapeHTML(member.role || "Member")}
            </span>

            <span class="profile-status-badge">
                ${escapeHTML(member.status || "PENDING")}
            </span>

        </div>

        <div class="member-detail-section">

            <h3>
                <i class="fa-solid fa-user"></i>
                ${translate("personalInformation")}
            </h3>

            ${leader ? `
                <div class="member-detail-record">
                    <span>${translate("memberID")}</span>
                    <strong>${escapeHTML(member.id)}</strong>
                </div>
            ` : ""}

            <div class="member-detail-record">
                <span>${translate("fullName")}</span>
                <strong>${escapeHTML(member.name || "-")}</strong>
            </div>

            <div class="member-detail-record">
                <span>${translate("gender")}</span>
                <strong>${escapeHTML(member.gender || "-")}</strong>
            </div>

            <div class="member-detail-record">
                <span>${translate("phoneNumber")}</span>
                <strong>${escapeHTML(member.phone || "-")}</strong>
            </div>

            <div class="member-detail-record">
                <span>${translate("role")}</span>
                <strong>${escapeHTML(member.role || "-")}</strong>
            </div>

            <div class="member-detail-record">
                <span>${translate("status")}</span>
                <strong>${escapeHTML(member.status || "-")}</strong>
            </div>

        </div>

        <div class="member-detail-section">

            <h3>
                <i class="fa-solid fa-wallet"></i>
                ${translate("financialInformation")}
            </h3>

            <div class="member-detail-finance-grid">

                <div class="member-finance-card">
                    <small>${translate("sharesIn")}</small>
                    <strong>${money(sharesIn)}</strong>
                </div>

                <div class="member-finance-card">
                    <small>${translate("sharesOut")}</small>
                    <strong>${money(sharesOut)}</strong>
                </div>

                <div class="member-finance-card">
                    <small>${translate("sharesBalance")}</small>
                    <strong>${money(sharesIn - sharesOut)}</strong>
                </div>

                <div class="member-finance-card">
                    <small>${translate("contributions")}</small>
                    <strong>${money(contributions)}</strong>
                </div>

                <div class="member-finance-card debt-card">
                    <small>Den${translate("debt")}i</small>
                    <strong>${money(debt)}</strong>
                </div>

            </div>

        </div>

        <div class="member-detail-section">

            <h3>
                <i class="fa-solid fa-clipboard-check"></i>
                Mahudhurio
            </h3>

            <div class="member-detail-finance-grid">

                <div class="member-finance-card">
                    <small>${translate("attendance")}</small>
                    <strong>${present}</strong>
                </div>

                <div class="member-finance-card">
                    <small>${translate("absent")}</small>
                    <strong>${absent}</strong>
                </div>

                <div class="member-finance-card">
                    <small>${translate("excused")}</small>
                    <strong>${excused}</strong>
                </div>

                <div class="member-finance-card">
                    <small>${translate("totalMeetings")}</small>
                    <strong>${attendance.length}</strong>
                </div>

            </div>

        </div>

        <div class="member-detail-section">

            <h3>
                <i class="fa-solid fa-clock-rotate-left"></i>
                ${translate("transactionHistory")}
            </h3>

            ${transactionHTML}

        </div>

    `;

   if (openedFromProfile) {

    const profileTab = document.getElementById("profileTab");

    profileTab.dataset.previousContent = profileTab.innerHTML;

    profileTab.innerHTML = `
        <div class="glass-card section-card">
            <div class="management-page">
                <div class="management-page-header">
                    <button type="button"
                        class="management-back-btn"
                        onclick="restoreProfileTab()">
                        <i class="fa-solid fa-arrow-left"></i>
                    </button>

                    <div class="management-page-heading">
                        <h2>${translate("memberDetails")}</h2>
                        <p>${translate("memberDetailsDescription")}</p>
                    </div>
                </div>

                ${content}
            </div>
        </div>
    `;

    window.scrollTo({ top: 0, behavior: "smooth" });

} else {

    showManagementPage(
        "Member Details",
        "fa-solid fa-user",
        "Taarifa zote za mwanachama.",
        content
    );

}

}

function showMembersDirectory() {

    const content = `

        <div class="member-search-box">

            <input
                type="search"
                placeholder="${translate("searchMember")}"
                oninput="searchMembers(this.value)"
            >

        </div>

        <div id="membersList"></div>

    `;

    showManagementPage(
        "Members",
        "fa-solid fa-users",
        "Orodha ya wanachama wa THE LINK UP GROUP.",
        content
    );

    renderMembers();

}


/* =====================================================
   24. ATTENDANCE
===================================================== */


function renderAttendance() {

    const container = document.getElementById("attendanceTable");

    if (!container) return;

    const records = (database.attendance || []).slice();

    if (!records.length) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fa-solid fa-clipboard-list"></i>
                <p>Hakuna mahudhurio yaliyorekodiwa bado.</p>
            </div>
        `;
        return;
    }

    // Panga kuanzia tarehe mpya
    records.sort((a, b) =>
        String(b.date || "").localeCompare(String(a.date || ""))
    );

    // Kusanya mahudhurio kwa tarehe na mkutano
    const sessions = {};

    records.forEach(record => {

        const key = `${record.date}_${record.meetingTitle || "Meeting"}`;

        if (!sessions[key]) {
            sessions[key] = {
                date: record.date,
                meetingTitle: record.meetingTitle || "Meeting",
                members: []
            };
        }

        sessions[key].members.push(record);

    });

    container.innerHTML = Object.values(sessions).map(session => {

        const present = session.members.filter(m => m.status === "P").length;
        const absent = session.members.filter(m => m.status === "A").length;
        const excused = session.members.filter(m => m.status === "R").length;

        const memberRows = session.members.map(member => {

            let statusText = "Present";
            let statusClass = "attendance-present";

            if (member.status === "A") {
                statusText = "Absent";
                statusClass = "attendance-absent";
            } else if (member.status === "R") {
                statusText = "Excused";
                statusClass = "attendance-excused";
            }

            return `
                <tr>
                    <td>${escapeHTML(member.memberName || "Unknown")}</td>
                    <td>
                        <span class="${statusClass}">
                            ${statusText}
                        </span>
                    </td>
                </tr>
            `;

        }).join("");

        return `
            <div class="attendance-session">

                <div class="attendance-session-header">
                    <h3>${escapeHTML(session.meetingTitle)}</h3>
                    <p>${formatDate(session.date)}</p>
                </div>

                <div class="attendance-summary">

                    <div>
                        <strong>${present}</strong>
                        <span>Present</span>
                    </div>

                    <div>
                        <strong>${absent}</strong>
                        <span>Absent</span>
                    </div>

                    <div>
                        <strong>${excused}</strong>
                        <span>Excused</span>
                    </div>

                </div>

                <div class="attendance-table-wrapper">

                    <table class="attendance-record-table">

                        <thead>
                            <tr>
                                <th>Member Name</th>
                                <th>Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            ${memberRows}
                        </tbody>

                    </table>

                </div>

            </div>
        `;

    }).join("");

}


/* =====================================================
   25. PROFILE EDITING
===================================================== */


function editProfile() {

    if (!currentUser) return;

    openModal(`

        <h2>${translate("editProfile")}</h2>

        <label>${translate("memberPhoto")}</label>

        <input type="file"
            id="profileImageInput"
            accept="image/*">

        <div id="profileCropArea" style="display:none; margin-top:15px;">

            <p style="text-align:center;">
              ${translate("dragPhoto")}
           </p>

            <canvas id="profileCropCanvas"
                width="320"
                height="320">
            </canvas>

           <label for="profileCropZoom">${translate("zoomPhoto")}</label>

            <input type="range"
                id="profileCropZoom"
                min="1"
                max="3"
                step="0.01"
                value="1">

            <p style="text-align:center;font-size:12px;">
              ${translate("zoomInstructions")}
             </p>

        </div>

        <hr>

        <h3>${translate("changePassword")}</h3>

        <input type="password"
          id="oldProfilePassword"
          placeholder="${translate("currentPassword")}">

        <input type="password"
          id="newProfilePassword"
          placeholder="${translate("newPassword")}">

        <input type="password"
         id="confirmProfilePassword"
         placeholder="${translate("confirmNewPassword")}">

        <button class="primary-btn"
         onclick="saveProfileChanges()">
         ${translate("saveChanges")}
        </button>

    `);

    window.profileCropState = null;

    document.getElementById("profileImageInput")
        .addEventListener("change", function() {

            previewProfileImage(this.files[0]);

        });

}


// ======================================
// PROFILE IMAGE PREVIEW AND CROP
// ======================================

function previewProfileImage(file) {

    if (!file) return;

    if (!file.type.startsWith("image/")) {

        toast("Tafadhali chagua picha sahihi.", "error");
        return;

    }

    if (file.size > 10 * 1024 * 1024) {

        document.getElementById("profileImageInput").value = "";

        toast("Picha haipaswi kuzidi 10MB.", "error");

        return;

    }

    const reader = new FileReader();

    reader.onload = function(event) {

        const img = new Image();

        img.onload = function() {

            const canvas = document.getElementById(
                "profileCropCanvas"
            );

            const area = document.getElementById(
                "profileCropArea"
            );

            const zoom = document.getElementById(
                "profileCropZoom"
            );

            const baseScale = Math.max(
                320 / img.width,
                320 / img.height
            );

            window.profileCropState = {

                file: file,
                image: img,
                baseScale: baseScale,
                scale: 1,

                x: (320 - img.width * baseScale) / 2,

                y: (320 - img.height * baseScale) / 2,

                dragging: false,
                lastX: 0,
                lastY: 0

            };

            area.style.display = "block";

            zoom.value = 1;

            drawProfileCrop();

            zoom.oninput = function() {

                const state = window.profileCropState;

                if (!state) return;

                state.scale = Number(this.value);

                clampProfileCrop();

                drawProfileCrop();

            };

            canvas.onpointerdown = function(event) {

                const state = window.profileCropState;

                if (!state) return;

                state.dragging = true;

                state.lastX = event.clientX;
                state.lastY = event.clientY;

                canvas.setPointerCapture(event.pointerId);

            };

            canvas.onpointermove = function(event) {

                const state = window.profileCropState;

                if (!state || !state.dragging) return;

                const rect = canvas.getBoundingClientRect();

                const ratio = 320 / rect.width;

                state.x += (event.clientX - state.lastX) * ratio;
                state.y += (event.clientY - state.lastY) * ratio;

                state.lastX = event.clientX;
                state.lastY = event.clientY;

                clampProfileCrop();

                drawProfileCrop();

            };

            canvas.onpointerup = function() {

                if (window.profileCropState) {
                    window.profileCropState.dragging = false;
                }

            };

            canvas.onpointercancel = function() {

                if (window.profileCropState) {
                    window.profileCropState.dragging = false;
                }

            };

        };

        img.onerror = function() {

            toast("Imeshindikana kufungua picha.", "error");

        };

        img.src = event.target.result;

    };

    reader.readAsDataURL(file);

}


// ======================================
// DRAW CROP PREVIEW
// ======================================

function drawProfileCrop() {

    const state = window.profileCropState;

    const canvas = document.getElementById(
        "profileCropCanvas"
    );

    if (!state || !canvas) return;

    const ctx = canvas.getContext("2d");

    const scale = state.baseScale * state.scale;

    ctx.clearRect(0, 0, 320, 320);

    ctx.drawImage(
        state.image,
        state.x,
        state.y,
        state.image.width * scale,
        state.image.height * scale
    );

}


// ======================================
// KEEP IMAGE INSIDE CROP AREA
// ======================================

function clampProfileCrop() {

    const state = window.profileCropState;

    if (!state) return;

    const scale = state.baseScale * state.scale;

    const width = state.image.width * scale;
    const height = state.image.height * scale;

    state.x = Math.min(0, Math.max(320 - width, state.x));

    state.y = Math.min(0, Math.max(320 - height, state.y));

}


// ======================================
// CREATE CROPPED PROFILE IMAGE
// ======================================

function getCroppedProfileImage() {

    const state = window.profileCropState;

    if (!state) return null;

    const output = document.createElement("canvas");

    output.width = 600;
    output.height = 600;

    const ctx = output.getContext("2d");

    const ratio = 600 / 320;

    const scale = state.baseScale * state.scale;

    ctx.fillStyle = "#ffffff";

    ctx.fillRect(0, 0, 600, 600);

    ctx.drawImage(
        state.image,

        state.x * ratio,
        state.y * ratio,

        state.image.width * scale * ratio,
        state.image.height * scale * ratio
    );

    return output.toDataURL("image/jpeg", 0.90);

}


// ======================================
// SAVE PROFILE CHANGES
// ======================================

function saveProfileChanges() {

    const oldPassword = document.getElementById(
        "oldProfilePassword"
    ).value;

    const newPassword = document.getElementById(
        "newProfilePassword"
    ).value;

    const confirm = document.getElementById(
        "confirmProfilePassword"
    ).value;

    const imageInput = document.getElementById(
        "profileImageInput"
    );

    const file = imageInput.files[0];

    if (newPassword || confirm || oldPassword) {

        if (oldPassword !== currentUser.password) {

            toast("Password ya zamani si sahihi.", "error");

            return;

        }

        if (newPassword.length < 6) {

            toast("Password iwe na angalau herufi/namba 6.", "error");

            return;

        }

        if (newPassword !== confirm) {

            toast("Password hazifanani.", "error");

            return;

        }

    }

    let imageData = null;

    if (file) {

        if (file.size > 10 * 1024 * 1024) {

            toast("Picha haipaswi kuzidi 10MB.", "error");

            return;

        }

        const state = window.profileCropState;

        if (!state || state.file !== file) {

            toast("Tafadhali subiri picha iandaliwe.", "error");

            return;

        }

        imageData = getCroppedProfileImage();

    }

    if (newPassword) {

        currentUser.password = newPassword;

    }

    if (imageData) {

        currentUser.profileImage = imageData;

    }

    saveDatabase();

    updateUserInterface();

    closeModal();

    window.profileCropState = null;

    toast("Profile imesasishwa.");

}



/* =====================================================
   26. MODAL
===================================================== */


function openModal(content) {

    const modal = document.getElementById("appModal");
    const modalBody = document.getElementById("modalBody");

    if (!modal || !modalBody) return;

    modalBody.innerHTML = `
        <div class="edit-modal-content">
            ${content}
        </div>
    `;

    modal.classList.remove("hidden");

    modalBody.scrollTop = 0;

}



function closeModal() {

    document.getElementById("appModal")
        .classList.add("hidden");

}



/* =====================================================
   27. MANAGEMENT HOME AND DEDICATED PAGES
===================================================== */

let currentManagementType = "";


function renderManagementHome() {

    if (!requireLeader()) return;

    const home = document.querySelector(
        "#manageTab > .glass-card"
    );

    const forms = document.getElementById(
        "managementForms"
    );

    if (home) {
        home.style.display = "";
    }

    if (forms) {
        forms.innerHTML = "";
    }

    currentManagementType = "";

}


function returnToManagementHome() {

    if (!requireLeader()) return;

    renderManagementHome();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


function showManagementPage(title, icon, description, content) {

    const container = document.getElementById(
        "managementForms"
    );

    if (!container) return;

    const home = document.querySelector(
        "#manageTab > .glass-card"
    );

    if (home) {
        home.style.display = "none";
    }

    container.innerHTML = `

        <div class="management-page">

            <div class="management-page-header">

                <button type="button"
                    class="management-back-btn"
                    onclick="returnToManagementHome()">
                    <i class="fa-solid fa-arrow-left"></i>
                </button>

                <div class="management-page-icon">
                    <i class="${icon}"></i>
                </div>

                <div class="management-page-heading">

                    <h2>${escapeHTML(title)}</h2>

                    <p>${escapeHTML(description)}</p>

                </div>

            </div>

            <div class="management-form-card">

                ${content}

            </div>

        </div>

    `;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


function openManagement(type) {

    if (!requireLeader()) return;

    currentManagementType = type;

    if (type === "transaction") {

        showAddTransactionForm();

    } else if (type === "member") {

        showAddMemberForm();

    } else if (type === "editdelete") {

        showEditDeleteForm();

    } else if (type === "event") {

        showAddEventForm();

    } else if (type === "leader") {

        showLeaderForm();

    } else if (type === "attendance") {
    
        showAttendanceForm();
}

}


/* =====================================================
   28. ADD TRANSACTION PAGE
===================================================== */


function showAddTransactionForm() {

    const content = `

        <form id="addTransactionForm">

            <label>Tarehe</label>

            <input type="date"
                id="transactionDate"
                required>

            <label>Mwanachama (Si lazima kwa Mapato, Matumizi na Others)</label>

            <select id="transactionMember">

                <option value="">Hakuna / Chagua mwanachama</option>

                ${database.members
                    .slice()
                    .sort((a, b) => a.name.localeCompare(b.name))
                    .map(m => `
                        <option value="${escapeHTML(m.id)}">
                            ${escapeHTML(m.name)} - ${escapeHTML(m.id)}
                        </option>
                    `).join("")}

            </select>

            <label>Aina ya muamala</label>

            <select id="transactionType" required>

                <option value="">Chagua aina</option>

                ${transactionTypes.map(type => `
                    <option value="${escapeHTML(type)}">
                        ${escapeHTML(type)}
                    </option>
                `).join("")}

            </select>

            <label>Kwa ajili ya / Maelezo</label>

            <input type="text"
                id="transactionDescription"
                placeholder="Maelezo ya muamala"
                required>

            <label>Kiasi (TZS)</label>

            <input type="number"
                id="transactionAmount"
                min="1"
                step="0.01"
                required>

            <label>Mwelekeo wa fedha</label>

            <select id="transactionDirection">

                <option value="in">Fedha zimeingia</option>

                <option value="out">Fedha zimetoka</option>

            </select>

            <button type="submit" class="primary-btn">
                <i class="fa-solid fa-floppy-disk"></i>
                Save Transaction
            </button>

        </form>

    `;

    showManagementPage(
        "Add Transaction",
        "fa-solid fa-money-bill-transfer",
        "Rekodi muamala mpya wa kikundi.",
        content
    );

    document.getElementById("transactionDate").value =
        new Date().toISOString().slice(0, 10);

    document.getElementById("addTransactionForm")
        .addEventListener("submit", saveTransaction);

}




function saveTransaction(event) {

    event.preventDefault();

    if (!requireLeader()) return;

    const memberId = document.getElementById(
        "transactionMember"
    ).value;

    const type = document.getElementById(
        "transactionType"
    ).value;

    const amount = Number(
        document.getElementById("transactionAmount").value
    );

    const optionalMemberTypes = [
        "Others",
        "Mapato",
        "Matumizi"
    ];

    const memberRequired = !optionalMemberTypes.includes(type);

    const member = memberId ? getMember(memberId) : null;

    if (
        !type ||
        amount <= 0 ||
        !document.getElementById("transactionDate").value ||
        !document.getElementById("transactionDescription").value.trim() ||
        (memberRequired && !member)
    ) {

        toast("Taarifa za muamala si sahihi.", "error");

        return;

    }

    database.transactions.push({

        id: "TRX-" + Date.now(),

        date: document.getElementById(
            "transactionDate"
        ).value,

        memberId: member ? member.id : "",

        memberName: member ? member.name : "",

        type,

        description: document.getElementById(
            "transactionDescription"
        ).value.trim(),

        amount,

        direction: document.getElementById(
            "transactionDirection"
        ).value,

        createdBy: currentUser.id,

        createdAt: new Date().toISOString()

    });

    saveDatabase();

    toast("Muamala umehifadhiwa. Taarifa zimesasishwa.");

    returnToManagementHome();

}



/* =====================================================
   29. ADD MEMBER PAGE
===================================================== */

function showAddMemberForm() {

    const content = `

        <form id="addMemberForm">

            <label>${translate("fullName")}a</label>

            <input type="text"
                id="newMemberName"
                placeholder="Ingiza jina kamili"
                required>

            <label>${translate("memberID")}</label>

            <input type="text"
                id="newMemberID"
                value="${generateID()}"
                required>

            <label>Jinsia</label>

            <select id="newMemberGender" required>

                <option value="">Chagua jinsia</option>

                <option value="Male">Mwanaume</option>

                <option value="Female">Mwanamke</option>

            </select>

            <label>Namba ya simu</label>

            <input type="tel"
                id="newMemberPhone"
                placeholder="07XXXXXXXX">

            <label>Status</label>

            <select id="newMemberStatus">

                <option value="ACTIVE">ACTIVE</option>

                <option value="PENDING">PENDING</option>

                <option value="INACTIVE">INACTIVE</option>

            </select>

            <label>Role</label>

            <select id="newMemberRole">

                <option value="Member">Member</option>

                <option value="Mhazini">Mhazini</option>

                <option value="Mwenyekiti">Mwenyekiti</option>

                <option value="Katibu">Katibu</option>

                <option value="Mjumbe wa Kwanza">Mjumbe wa Kwanza</option>

                <option value="Mjumbe wa Pili">Mjumbe wa Pili</option>

            </select>

            <button class="primary-btn" type="submit">
                <i class="fa-solid fa-user-plus"></i>
                Save Member
            </button>

        </form>

    `;

    showManagementPage(
        "Add Member",
        "fa-solid fa-user-plus",
        "Sajili mwanachama mpya kwenye kikundi.",
        content
    );

    document.getElementById("addMemberForm")
        .addEventListener("submit", saveMember);

}


function saveMember(event) {

    event.preventDefault();

    if (!requireLeader()) return;

    const id = document.getElementById(
        "newMemberID"
    ).value.trim().toUpperCase();

    const name = document.getElementById(
        "newMemberName"
    ).value.trim();

    if (!name || !id) {

        toast("Jaza taarifa zinazohitajika.", "error");

        return;

    }

    if (database.members.some(m => m.id === id)) {

        toast("Member ID tayari ipo.", "error");

        return;

    }

    const member = {

        id,

        name,

        gender: document.getElementById(
            "newMemberGender"
        ).value,

        phone: document.getElementById(
            "newMemberPhone"
        ).value.trim(),

        password: "123456",

        role: document.getElementById(
            "newMemberRole"
        ).value,

        status: document.getElementById(
            "newMemberStatus"
        ).value,

        profileImage: "",

        createdAt: new Date().toISOString()

    };

    database.members.push(member);

    database.members.sort(
        (a, b) => a.name.localeCompare(b.name)
    );

    if (member.role !== "Member") {

        const existing = database.leaders.find(
            l => l.role === member.role
        );

        if (existing) {

            existing.name = member.name;

            existing.memberId = member.id;

        }

    }

    saveDatabase();

    toast("Mwanachama ameongezwa.");

    returnToManagementHome();

}

function showPendingApplications() {

    if (!requireLeader()) return;

    const applicants = database.members
        .filter(member => member.status === "PENDING")
        .sort((a, b) => a.name.localeCompare(b.name));

    const content = applicants.length
        ? applicants.map(member => `

            <div class="member-detail-section">

                <h3>${escapeHTML(member.name)}</h3>

                <p>Simu: ${escapeHTML(member.phone || "-")}</p>

                <p>Jinsia: ${escapeHTML(member.gender || "-")}</p>

                <p>Hali: PENDING</p>

                <div class="approval-actions">

                    <button class="primary-btn"
                        onclick="approveApplication('${escapeHTML(member.id)}')">
                        <i class="fa-solid fa-check"></i>
                        Approve
                    </button>

                    <button class="danger-btn"
                        onclick="rejectApplication('${escapeHTML(member.id)}')">
                        <i class="fa-solid fa-xmark"></i>
                        Reject
                    </button>

                </div>

            </div>

        `).join("")
        : `<div class="management-empty">
            Hakuna maombi mapya ya uanachama.
           </div>`;

    showManagementPage(
        "Membership Applications",
        "fa-solid fa-user-check",
        "Idhinisha au kataa maombi ya uanachama.",
        content
    );

}

function approveApplication(memberId) {

    if (!requireLeader()) return;

    const member = getMember(memberId);

    if (!member || member.status !== "PENDING") {
        toast("Ombi halipatikani au tayari limefanyiwa kazi.", "error");
        return;
    }

    if (!confirm("Unataka kuidhinisha mwanachama huyu?")) {
        return;
    }

    member.id = generateID();

    member.status = "ACTIVE";

    member.approvedAt = new Date().toISOString();

    saveDatabase();

    toast("Mwanachama ameidhinishwa. Member ID: " + member.id);

    showPendingApplications();

}

function rejectApplication(memberId) {

    if (!requireLeader()) return;

    const member = getMember(memberId);

    if (!member || member.status !== "PENDING") {
        toast("Ombi halipatikani au tayari limefanyiwa kazi.", "error");
        return;
    }

    if (!confirm("Una uhakika unataka kukataa ombi hili?")) {
        return;
    }

    member.status = "REJECTED";

    member.rejectedAt = new Date().toISOString();

    saveDatabase();

    toast("Ombi limekataliwa.");

    showPendingApplications();

}

/* =====================================================
   30. ADD EVENT PAGE
===================================================== */

function showAddEventForm() {

    const content = `

        <form id="addEventForm">

            <label>Jina la tukio</label>

            <input type="text"
                id="eventTitle"
                placeholder="Jina la tukio"
                required>

            <label>Aina</label>

            <select id="eventType">

                <option>Meeting</option>

                <option>Event</option>

                <option>Conference</option>

                <option>Other</option>

            </select>

            <label>Tarehe</label>

            <input type="date"
                id="eventDate"
                required>

            <label>Muda</label>

            <input type="time"
                id="eventTime">

            <label>Mahali</label>

            <input type="text"
                id="eventPlace"
                placeholder="Mahali pa tukio"
                required>

            <label>Maelezo / Ajenda</label>

            <textarea id="eventDescription"
                rows="4"
                required></textarea>

            <label>Picha ya tukio</label>

            <input type="file"
                id="eventImage"
                accept="image/*">

            <button class="primary-btn" type="submit">
                <i class="fa-solid fa-calendar-plus"></i>
                Save Event
            </button>

        </form>

    `;

    showManagementPage(
        "Add Event",
        "fa-solid fa-calendar-plus",
        "Tengeneza tukio au mkutano mpya.",
        content
    );

    document.getElementById("addEventForm")
        .addEventListener("submit", saveEvent);

}


function saveEvent(event) {

    event.preventDefault();

    if (!requireLeader()) return;

    const file = document.getElementById(
        "eventImage"
    ).files[0];

    const save = image => {

        database.events.push({

            id: "EVT-" + Date.now(),

            title: document.getElementById(
                "eventTitle"
            ).value.trim(),

            type: document.getElementById(
                "eventType"
            ).value,

            date: document.getElementById(
                "eventDate"
            ).value,

            time: document.getElementById(
                "eventTime"
            ).value,

            place: document.getElementById(
                "eventPlace"
            ).value.trim(),

            description: document.getElementById(
                "eventDescription"
            ).value.trim(),

            image: image || "",

            createdBy: currentUser.id

        });

        saveDatabase();

        toast("Tukio limehifadhiwa.");

        returnToManagementHome();

    };

    if (file) {

        if (file.size > 1024 * 1024) {

            toast("Picha iwe chini ya 1MB.", "error");

            return;

        }

        const reader = new FileReader();

        reader.onload = () => save(reader.result);

        reader.readAsDataURL(file);

    } else {

        save("");

    }

}


/* =====================================================
   31. EDIT / DELETE PAGE
===================================================== */



function showEditDeleteForm() {

    const content = `

        <h3>Chagua aina ya taarifa</h3>

        <p class="muted-text">
            Chagua sehemu unayotaka kuhariri au kufuta.
        </p>

        <div class="management-action-grid">

            <button type="button"
                onclick="showRecordActions('transaction')">
                <i class="fa-solid fa-money-bill-transfer"></i>
                Transactions
            </button>

            <button type="button"
                onclick="showRecordActions('member')">
                <i class="fa-solid fa-users"></i>
                Members
            </button>

            <button type="button"
                onclick="showRecordActions('event')">
                <i class="fa-solid fa-calendar-days"></i>
                Events
            </button>

            <button type="button"
                onclick="showRecordActions('attendance')">
                <i class="fa-solid fa-clipboard-check"></i>
                Attendance
            </button>

        </div>

    `;

    showManagementPage(
        "Edit / Delete",
        "fa-solid fa-pen-to-square",
        "Chagua aina ya taarifa unayotaka kusimamia.",
        content
    );

}



function showRecordActions(type) {

    const key = type === "transaction"
        ? "transactions"
        : type === "member"
            ? "members"
            : type === "event"
                ? "events"
                : type === "attendance"
                    ? "attendance"
                    : null;

    if (!key) return;

    const items = database[key] || [];

    const title = type === "transaction"
        ? "Transactions Records"
        : type === "member"
            ? "Members Records"
            : type === "event"
                ? "Events Records"
                : "Attendance Records";

    const icon = type === "transaction"
        ? "fa-solid fa-money-bill-transfer"
        : type === "member"
            ? "fa-solid fa-users"
            : type === "event"
                ? "fa-solid fa-calendar-days"
                : "fa-solid fa-clipboard-check";

    let recordsHTML = "";

    if (!items.length) {

        recordsHTML = `
            <div class="management-empty">
                Hakuna taarifa zilizopatikana.
            </div>
        `;

    } else if (type === "attendance") {

        // Panga tarehe mpya kuanza
        const sortedItems = [...items].sort((a, b) =>
            String(b.date || "").localeCompare(String(a.date || ""))
        );

        // Kusanya mahudhurio kwa tarehe na mkutano
        const groups = {};

        sortedItems.forEach(item => {

            const groupKey = `${item.date}_${item.meetingTitle || "Meeting"}`;

            if (!groups[groupKey]) {
                groups[groupKey] = {
                    date: item.date,
                    meetingTitle: item.meetingTitle || "Meeting",
                    members: []
                };
            }

            groups[groupKey].members.push(item);

        });

        recordsHTML = Object.values(groups).map(group => {

            const present = group.members.filter(m => m.status === "P").length;
            const absent = group.members.filter(m => m.status === "A").length;
            const excused = group.members.filter(m => m.status === "R").length;

            const memberRows = group.members.map(item => {

                const statusText = item.status === "P"
                    ? "Present"
                    : item.status === "A"
                        ? "Absent"
                        : item.status === "R"
                            ? "Excused"
                            : item.status || "";

                return `
                    <div class="management-record">

                        <div class="management-record-info">

                            <strong>
                                ${escapeHTML(item.memberName || "Unknown Member")}
                            </strong>

                            <small>${escapeHTML(statusText)}</small>

                        </div>

                        <div class="management-record-actions">

                            <button type="button"
                                onclick="editRecord('attendance','${escapeHTML(item.id)}')">

                                <i class="fa-solid fa-pen"></i>
                                Edit

                            </button>

                            <button type="button"
                                onclick="deleteRecord('attendance','${escapeHTML(item.id)}')">

                                <i class="fa-solid fa-trash"></i>
                                Delete

                            </button>

                        </div>

                    </div>
                `;

            }).join("");

            return `
                <div class="attendance-session">

                    <div class="attendance-session-header">

                        <h3>
                            ${escapeHTML(group.meetingTitle)}
                        </h3>

                        <p>${formatDate(group.date)}</p>

                    </div>

                    <div class="attendance-summary">

                        <div>
                            <strong>${present}</strong>
                            <span>Present</span>
                        </div>

                        <div>
                            <strong>${absent}</strong>
                            <span>Absent</span>
                        </div>

                        <div>
                            <strong>${excused}</strong>
                            <span>Excused</span>
                        </div>

                    </div>

                    <div class="management-records-list">
                        ${memberRows}
                    </div>

                </div>
            `;

        }).join("");

    } else {

        recordsHTML = items.map(item => {

            const label = type === "member"
                ? item.name + " - " + item.id

                : type === "transaction"
                    ? item.type + " - " +
                        money(item.amount) + " - " +
                        formatDate(item.date)

                    : item.title + " - " +
                        formatDate(item.date);

            const description = type === "member"
                ? item.status || ""

                : type === "transaction"
                    ? item.description || ""
                    : item.place || "";

            return `
                <div class="management-record">

                    <div class="management-record-info">

                        <strong>${escapeHTML(label)}</strong>

                        <small>${escapeHTML(description)}</small>

                    </div>

                    <div class="management-record-actions">

                        <button type="button"
                            onclick="editRecord('${type}','${item.id}')">

                            <i class="fa-solid fa-pen"></i>
                            Edit

                        </button>

                        <button type="button"
                            onclick="deleteRecord('${type}','${item.id}')">

                            <i class="fa-solid fa-trash"></i>
                            Delete

                        </button>

                    </div>

                </div>
            `;

        }).join("");

    }

    const content = `

        <div class="management-records-header">

            <h3>
                <i class="${icon}"></i>
                ${title}
            </h3>

            <p class="muted-text">
                Jumla ya taarifa: ${items.length}
            </p>

        </div>

        <div class="management-records-list">

            ${recordsHTML}

        </div>

    `;

    showManagementPage(
        title,
        icon,
        "Hariri au futa taarifa zilizopo.",
        content
    );

}


function deleteRecord(type, id) {

    if (!requireLeader()) return;

    if (!confirm("Una uhakika unataka kufuta taarifa hii?")) {
        return;
    }

    const key = type === "transaction"
        ? "transactions"
        : type === "member"
            ? "members"
            : type === "event"
                ? "events"
                : type === "attendance"
                    ? "attendance"
                    : null;

    if (!key) return;

    if (type === "member" && id === currentUser.id) {
        toast("Huwezi kujifuta mwenyewe.", "error");
        return;
    }

    database[key] = database[key].filter(
        item => item.id !== id
    );

    if (type === "member") {

        database.transactions = database.transactions.filter(
            t => t.memberId !== id
        );

        database.attendance = database.attendance.filter(
            a => a.memberId !== id
        );

        database.leaders = database.leaders.map(leader =>
            leader.memberId === id
                ? {
                    ...leader,
                    name: "Haijawekwa",
                    memberId: "",
                    image: ""
                }
                : leader
        );

    }

    saveDatabase();

    showRecordActions(type);

    if (type === "attendance") {
        renderAttendance();
    }

    toast("Taarifa imefutwa.");

}




function editRecord(type, id) {

    if (!requireLeader()) return;

    const key = type === "transaction"
        ? "transactions"
        : type === "member"
            ? "members"
            : type === "event"
                ? "events"
                : type === "attendance"
                    ? "attendance"
                    : null;

    if (!key) return;

    const item = database[key].find(x => x.id === id);

    if (!item) return;

    openModal(`

        <h2>Edit ${type}</h2>

        ${
            type === "transaction"
                ? `
                    <label>Kiasi</label>
                    <input id="editAmount"
                        type="number"
                        min="1"
                        value="${item.amount}">

                    <label>Aina</label>
                    <select id="editType">
                        ${transactionTypes.map(t => `
                            <option ${t === item.type ? "selected" : ""}>
                                ${escapeHTML(t)}
                            </option>
                        `).join("")}
                    </select>

                    <label>Maelezo</label>
                    <input id="editDescription"
                        value="${escapeHTML(item.description)}">
                `
                : type === "member"
                    ? `
                        <label>${translate("fullName")}</label>
                        <input id="editName"
                            value="${escapeHTML(item.name)}">

                        <label>Simu</label>
                        <input id="editPhone"
                            value="${escapeHTML(item.phone)}">

                        <label>Status</label>
                        <select id="editStatus">
                            ${["ACTIVE", "PENDING", "INACTIVE", "SUSPENDED"].map(s => `
                                <option ${s === item.status ? "selected" : ""}>
                                    ${s}
                                </option>
                            `).join("")}
                        </select>

                        <label>Role</label>
                        <select id="editRole">
                            ${[
                                "Member",
                                "Mhazini",
                                "Mwenyekiti",
                                "Katibu",
                                "Mjumbe wa Kwanza",
                                "Mjumbe wa Pili"
                            ].map(s => `
                                <option ${s === item.role ? "selected" : ""}>
                                    ${escapeHTML(s)}
                                </option>
                            `).join("")}
                        </select>
                    `
                    : type === "event"
                        ? `
                            <label>Jina la tukio</label>
                            <input id="editTitle"
                                value="${escapeHTML(item.title)}">

                            <label>Tarehe</label>
                            <input id="editDate"
                                type="date"
                                value="${item.date}">

                            <label>Mahali</label>
                            <input id="editPlace"
                                value="${escapeHTML(item.place)}">

                            <label>Maelezo</label>
                            <textarea id="editDescription">${escapeHTML(item.description)}</textarea>
                        `
                        : `
                            <label>Jina la Mwanachama</label>
                            <select id="editAttendanceMember">
                                ${database.members.map(member => `
                                    <option value="${escapeHTML(member.id)}"
                                        ${member.id === item.memberId ? "selected" : ""}>
                                        ${escapeHTML(member.name)}
                                    </option>
                                `).join("")}
                            </select>

                            <label>Tarehe ya Mkutano</label>
                            <input id="editDate"
                                type="date"
                                value="${item.date}">

                            <label>Jina la Mkutano</label>
                            <input id="editMeetingTitle"
                                value="${escapeHTML(item.meetingTitle || "")}">

                            <label>Mahudhurio</label>
                            <select id="editAttendanceStatus">
                                <option value="P" ${item.status === "P" ? "selected" : ""}>
                                    Present
                                </option>
                                <option value="A" ${item.status === "A" ? "selected" : ""}>
                                    Absent
                                </option>
                                <option value="R" ${item.status === "R" ? "selected" : ""}>
                                    Excused
                                </option>
                            </select>
                        `
        }

        <button class="primary-btn"
            onclick="saveEditedRecord('${type}','${id}')">

            Save Changes

        </button>

    `);

}




function saveEditedRecord(type, id) {

    if (!requireLeader()) return;

    const key = type === "transaction"
        ? "transactions"
        : type === "member"
            ? "members"
            : type === "event"
                ? "events"
                : type === "attendance"
                    ? "attendance"
                    : null;

    if (!key) return;

    const item = database[key].find(x => x.id === id);

    if (!item) return;

    if (type === "transaction") {

        const amount = Number(
            document.getElementById("editAmount").value
        );

        if (amount <= 0) {
            toast("Kiasi si sahihi.", "error");
            return;
        }

        item.amount = amount;

        item.type = document.getElementById(
            "editType"
        ).value;

        item.description = document.getElementById(
            "editDescription"
        ).value.trim();

    } else if (type === "member") {

        item.name = document.getElementById(
            "editName"
        ).value.trim();

        item.phone = document.getElementById(
            "editPhone"
        ).value.trim();

        item.status = document.getElementById(
            "editStatus"
        ).value;

        const oldRole = item.role;

        item.role = document.getElementById(
            "editRole"
        ).value;

        if (oldRole !== item.role) {

            database.leaders = database.leaders.map(l =>
                l.memberId === item.id
                    ? {
                        ...l,
                        name: item.name,
                        role: item.role
                    }
                    : l
            );

            if (item.role !== "Member") {

                const leader = database.leaders.find(
                    l => l.role === item.role
                );

                if (leader) {
                    leader.name = item.name;
                    leader.memberId = item.id;
                }

            }

        }

        if (currentUser.id === item.id) {
            currentUser = item;
        }

    } else if (type === "event") {

        item.title = document.getElementById(
            "editTitle"
        ).value.trim();

        item.date = document.getElementById(
            "editDate"
        ).value;

        item.place = document.getElementById(
            "editPlace"
        ).value.trim();

        item.description = document.getElementById(
            "editDescription"
        ).value.trim();

    } else if (type === "attendance") {

        const memberId = document.getElementById(
            "editAttendanceMember"
        ).value;

        const member = getMember(memberId);

        const date = document.getElementById(
            "editDate"
        ).value;

        const meetingTitle = document.getElementById(
            "editMeetingTitle"
        ).value.trim();

        const status = document.getElementById(
            "editAttendanceStatus"
        ).value;

        if (!member || !date || !meetingTitle || !status) {
            toast("Jaza taarifa zote za mahudhurio.", "error");
            return;
        }

        const duplicate = database.attendance.find(a =>
            a.id !== id &&
            a.memberId === memberId &&
            a.date === date &&
            a.meetingTitle === meetingTitle
        );

        if (duplicate) {
            toast("Mwanachama huyu tayari ana rekodi ya mkutano huu.", "error");
            return;
        }

        item.memberId = member.id;
        item.memberName = member.name;
        item.date = date;
        item.meetingTitle = meetingTitle;
        item.status = status;

    }

    saveDatabase();

    closeModal();

    toast("Taarifa zimebadilishwa.");

    showRecordActions(type);

    if (type === "attendance") {
        renderAttendance();
    }

}



/* =====================================================
   32. MANAGE LEADERS PAGE
===================================================== */

function showLeaderForm() {

    if (!requireLeader()) return;

    const content = `

        <form id="leaderForm">

            <label>Chagua nafasi ya uongozi</label>

            <select id="leaderRole" required>

                ${database.leaders.map(l => `
                    <option value="${escapeHTML(l.role)}">
                        ${escapeHTML(l.role)}
                    </option>
                `).join("")}

            </select>

            <label>Chagua mwanachama</label>

            <select id="leaderMember" required>

                <option value="">Chagua mwanachama</option>

                ${database.members
                    .filter(m => m.status === "ACTIVE")
                    .slice()
                    .sort((a, b) => a.name.localeCompare(b.name))
                    .map(m => `
                        <option value="${escapeHTML(m.id)}">
                            ${escapeHTML(m.name)} - ${escapeHTML(m.id)}
                        </option>
                    `).join("")}

            </select>

            <button type="submit" class="primary-btn">

                <i class="fa-solid fa-user-gear"></i>
                Save Leader

            </button>

        </form>

        <hr style="border:0;border-top:1px solid var(--card-border);margin:22px 0">

        <h3>Current Leadership</h3>

        <div id="managementLeadersList">

            ${database.leaders.map(leader => `

                <div class="management-record">

                    <div class="management-record-info">

                        <strong>${escapeHTML(leader.name)}</strong>

                        <small>${escapeHTML(leader.role)}</small>

                    </div>

                    <span class="status-badge">
                        ${leader.memberId ? "Assigned" : "Not assigned"}
                    </span>

                </div>

            `).join("")}

        </div>

    `;

    showManagementPage(
        "Manage Leaders",
        "fa-solid fa-users-gear",
        "Weka au badilisha viongozi wa kikundi.",
        content
    );

    document.getElementById("leaderForm")
        .addEventListener("submit", function(event) {

            event.preventDefault();

            if (!requireLeader()) return;

            const role = document.getElementById(
                "leaderRole"
            ).value;

            const member = getMember(
                document.getElementById("leaderMember").value
            );

            if (!member || member.status !== "ACTIVE") {

                toast("Chagua mwanachama aliye ACTIVE.", "error");

                return;

            }

            const oldLeader = database.leaders.find(
                l => l.role === role
            );

            if (!oldLeader) {

                toast("Nafasi ya uongozi haijapatikana.", "error");

                return;

            }

            const previousMember = getMember(
                oldLeader.memberId
            );

            if (previousMember) {

                previousMember.role = "Member";

            }

            oldLeader.name = member.name;

            oldLeader.memberId = member.id;

            oldLeader.image = member.profileImage || "";

            member.role = role;

            saveDatabase();

            toast("Kiongozi amesasishwa.");

            showLeaderForm();

        });

}



/* =====================================================
   33. REGISTRATION
===================================================== */

document.getElementById("registrationForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        pendingRegistration = {

            name: document.getElementById("regFullName").value.trim(),

            dob: document.getElementById("regDOB").value,

            gender: document.getElementById("regGender").value,

            region: document.getElementById("regRegion").value,

            district: document.getElementById("regDistrict").value,

            ward: document.getElementById("regWard").value

        };

        if (!pendingRegistration.name) return;

        goToPage("phonePage");

    });



let confirmationResult = null;
let recaptchaVerifier = null;

document.getElementById("phoneForm")
    .addEventListener("submit", async function(event) {

        event.preventDefault();

        const phone = document.getElementById(
            "regPhone"
        ).value.trim();

        if (!/^(0|\+255)[67]\d{8}$/.test(phone)) {

            toast("Weka namba sahihi ya simu ya Tanzania.", "error");
            return;

        }

        // Badilisha 07XXXXXXXX kuwa +2557XXXXXXXX
        const formattedPhone = phone.startsWith("0")
            ? "+255" + phone.substring(1)
            : phone;

        pendingRegistration.phone = formattedPhone;

        try {

            const button = this.querySelector(
                'button[type="submit"]'
            );

            button.disabled = true;
            button.textContent = "Inatuma OTP...";

            if (recaptchaVerifier) {
                await recaptchaVerifier.clear();
                recaptchaVerifier = null;
            }

            recaptchaVerifier = new firebase.auth.RecaptchaVerifier(
                "recaptcha-container",
                {
                    size: "invisible",

                    callback: function() {
                        console.log("reCAPTCHA verified.");
                    }
                }
            );

            await recaptchaVerifier.render();

            confirmationResult = await auth.signInWithPhoneNumber(
                formattedPhone,
                recaptchaVerifier
            );

            toast("OTP imetumwa kwenye simu yako.");

            goToPage("otpPage");

        } catch (error) {

            console.error("Firebase OTP error:", error);

            toast(
                "Imeshindwa kutuma OTP: " + error.message,
                "error"
            );

            if (recaptchaVerifier) {
                await recaptchaVerifier.clear();
                recaptchaVerifier = null;
            }

        } finally {

            const button = this.querySelector(
                'button[type="submit"]'
            );

            button.disabled = false;
            button.textContent = "Pata OTP";

        }

    });



document.getElementById("otpForm")
    .addEventListener("submit", async function(event) {

        event.preventDefault();

        const otp = document.getElementById(
            "otpInput"
        ).value.trim();

        if (!/^\d{6}$/.test(otp)) {

            toast("Ingiza OTP yenye namba sita.", "error");
            return;

        }

        if (!confirmationResult) {

            toast("Tuma OTP kwanza kabla ya kuthibitisha.", "error");
            return;

        }

        const button = this.querySelector(
            'button[type="submit"]'
        );

        try {

            button.disabled = true;
            button.textContent = "Inathibitisha...";

            const result = await confirmationResult.confirm(otp);

            if (!result.user || !result.user.phoneNumber) {
                throw new Error("Namba ya simu haijathibitishwa.");
            }

            pendingRegistration.phone = result.user.phoneNumber;

            toast("Namba ya simu imethibitishwa kikamilifu.");

            document.getElementById("otpInput").value = "";

            confirmationResult = null;

            goToPage("createPasswordPage");

        } catch (error) {

            console.error("OTP verification error:", error);

            let message = "OTP si sahihi au muda wake umeisha.";

            if (error.code === "auth/invalid-verification-code") {
                message = "OTP uliyoingiza si sahihi.";
            }

            if (error.code === "auth/code-expired") {
                message = "OTP imeisha muda wake. Tafadhali tuma OTP mpya.";
            }

            toast(message, "error");

        } finally {

            button.disabled = false;
            button.textContent = "Thibitisha";

        }

    });



document.getElementById("createPasswordForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const password = document.getElementById(
            "newPassword"
        ).value;

        const confirm = document.getElementById(
            "confirmPassword"
        ).value;

        if (password.length < 6) {

            toast("Nenosiri liwe na angalau herufi/namba 6.", "error");

            return;

        }

        if (password !== confirm) {

            toast("Nenosiri hazifanani.", "error");

            return;

        }

        if (!document.getElementById(
            "acceptConstitution"
        ).checked) {

            toast("Tafadhali kubali katiba na masharti.", "error");

            return;

        }

         pendingRegistration.password = password;

         const memberId = "PENDING-" + Date.now();

         database.members.push({

         id: memberId,

            name: pendingRegistration.name,

            password: password,

            dob: pendingRegistration.dob,

            gender: pendingRegistration.gender,

            region: pendingRegistration.region,

            district: pendingRegistration.district,

            ward: pendingRegistration.ward,

            phone: pendingRegistration.phone,

            role: "Member",

            status: "PENDING",

            profileImage: "",

            createdAt: new Date().toISOString()

        });

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(database)
        );

        openModal(`

            <h2>Ombi limetumwa!</h2>

            <p>
                Taarifa zako zimewasilishwa kwa uongozi
                wa THE LINK UP GROUP.
            </p>

            <p>
                Tafadhali subiri kupewa namba ya mwanachama
                baada ya maombi yako kuidhinishwa.
            </p>

            <button class="primary-btn"
                onclick="closeModal();resetRegistration();goToPage('loginPage')">
                Sawa
            </button>

        `);

    });


function resetRegistration() {

    pendingRegistration = {};

    document.getElementById("registrationForm").reset();

    document.getElementById("phoneForm").reset();

    document.getElementById("otpForm").reset();

    document.getElementById("createPasswordForm").reset();

}


/* =====================================================
   34. FORGOT PASSWORD
===================================================== */

function forgotPassword() {

    openModal(`

        <h2>Umesahau nenosiri?</h2>

        <p>
            Tafadhali wasiliana na uongozi wa kikundi
            ili kusaidiwa kurejesha akaunti yako.
        </p>

        <button class="primary-btn" onclick="closeModal()">
            Sawa
        </button>

    `);

}


// ======================================
// TANZANIA REGIONS, DISTRICTS AND WARDS
// ======================================

let tanzaniaLocations = [];

async function loadTanzaniaLocations() {
    const regionSelect = document.getElementById("regRegion");
    const districtSelect = document.getElementById("regDistrict");
    const wardSelect = document.getElementById("regWard");

    if (!regionSelect || !districtSelect || !wardSelect) {
        console.error("Registration location fields hazijapatikana.");
        return;
    }

    regionSelect.innerHTML = '<option value="">Loading regions...</option>';
    districtSelect.innerHTML = '<option value="">Chagua wilaya</option>';
    wardSelect.innerHTML = '<option value="">Chagua kata</option>';

    districtSelect.disabled = true;
    wardSelect.disabled = true;

    try {
        const response = await fetch("./tanzania-locations.json");

        if (!response.ok) {
            throw new Error("JSON file haijapatikana: " + response.status);
        }

        const json = await response.json();

        if (!json.data || !Array.isArray(json.data)) {
            throw new Error("Muundo wa tanzania-locations.json si sahihi.");
        }

        tanzaniaLocations = json.data;

        regionSelect.innerHTML =
            '<option value="">Chagua mkoa</option>';

        tanzaniaLocations.forEach(region => {
            const option = document.createElement("option");
            option.value = region.id;
            option.textContent =
                region.name?.local || region.name?.en || "Mkoa";
            regionSelect.appendChild(option);
        });

        regionSelect.disabled = false;

        console.log("Mikoa imepakiwa:", tanzaniaLocations.length);

    } catch (error) {
        console.error("Tatizo la kupakia mikoa:", error);

        regionSelect.innerHTML =
            '<option value="">Imeshindwa kupakia mikoa</option>';

        showToast?.("Imeshindwa kupakia mikoa. Hakikisha JSON ipo kwenye folder kuu.");
    }
}



// PATA JINA LA ENEO
function getLocationName(location) {
    return location.name?.local || location.name?.en || "";
}

// MKOA UKICHAGULIWA
document.getElementById("regRegion")?.addEventListener("change", function () {

    const districtSelect = document.getElementById("regDistrict");
    const wardSelect = document.getElementById("regWard");

    const selectedRegion = tanzaniaLocations.find(
        region => region.id === this.value
    );

    districtSelect.innerHTML =
        '<option value="">Chagua wilaya</option>';

    wardSelect.innerHTML =
        '<option value="">Chagua kata</option>';

    wardSelect.disabled = true;

    if (!selectedRegion) {
        districtSelect.disabled = true;
        return;
    }

    // PANGA WILAYA A-Z
    const districts = [...(selectedRegion.district || [])]
        .sort((a, b) =>
            getLocationName(a).localeCompare(
                getLocationName(b),
                "sw",
                { sensitivity: "base" }
            )
        );

    districts.forEach(district => {
        const option = document.createElement("option");

        option.value = district.id;
        option.textContent = getLocationName(district);

        districtSelect.appendChild(option);
    });

    districtSelect.disabled = false;
});


// WILAYA IKICHAGULIWA
document.getElementById("regDistrict")?.addEventListener("change", function () {

    const regionSelect = document.getElementById("regRegion");
    const wardSelect = document.getElementById("regWard");

    const selectedRegion = tanzaniaLocations.find(
        region => region.id === regionSelect.value
    );

    const selectedDistrict = selectedRegion?.district?.find(
        district => district.id === this.value
    );

    wardSelect.innerHTML =
        '<option value="">Chagua kata</option>';

    if (!selectedDistrict) {
        wardSelect.disabled = true;
        return;
    }

    // PANGA KATA A-Z
    const wards = [...(selectedDistrict.ward || [])]
        .sort((a, b) =>
            getLocationName(a).localeCompare(
                getLocationName(b),
                "sw",
                { sensitivity: "base" }
            )
        );

    wards.forEach(ward => {
        const option = document.createElement("option");

        option.value = ward.id;
        option.textContent = getLocationName(ward);

        wardSelect.appendChild(option);
    });

    wardSelect.disabled = false;
});


// PANGA MIKOA A-Z
function sortRegionsAlphabetically() {

    const regionSelect = document.getElementById("regRegion");

    if (!regionSelect) return;

    const regions = [...tanzaniaLocations].sort((a, b) =>
        getLocationName(a).localeCompare(
            getLocationName(b),
            "sw",
            { sensitivity: "base" }
        )
    );

    regionSelect.innerHTML =
        '<option value="">Chagua mkoa</option>';

    regions.forEach(region => {
        const option = document.createElement("option");

        option.value = region.id;
        option.textContent = getLocationName(region);

        regionSelect.appendChild(option);
    });
}



// PAKIA TAARIFA ZA MAENEO
document.addEventListener("DOMContentLoaded", loadTanzaniaLocations);


/* =====================================================
   36. REFRESH APPLICATION
===================================================== */

function refreshApplication() {

    if (!database) return;

    renderDashboard();

    renderEvents();

    renderTransactions();

    renderAttendance();

    renderMembers();

    renderLeadership();

    updateUserInterface();

    applyLanguage();

}


/* =====================================================
   37. LOGOUT
===================================================== */

function logout() {

    const modal = document.getElementById("appModal");
    const modalBody = document.getElementById("modalBody");

    modalBody.innerHTML = `

        <div class="logout-confirm-card">

            <div class="logout-icon">
                <i class="fa-solid fa-right-from-bracket"></i>
            </div>

            <h2 data-i18n="logoutConfirmTitle">
                Thibitisha Kutoka
            </h2>

            <p data-i18n="logoutConfirmMessage">
                Una uhakika unataka kutoka kwenye akaunti yako?
            </p>

            <div class="logout-actions">

                <button class="logout-cancel-btn"
                    onclick="closeModal()"
                    data-i18n="cancel">
                    Ghairi
                </button>

                <button class="logout-confirm-btn"
                    onclick="confirmLogout()"
                    data-i18n="confirmLogout">
                    Ndiyo, Toka
                </button>

            </div>

        </div>

    `;

    modal.classList.remove("hidden");

    applyLanguage();

}

function confirmLogout() {

    closeModal();

    clearGreetingTimers();

    currentUser = null;

    localStorage.removeItem(SESSION_KEY);

    myTransactionsOnly = false;

    document.getElementById("loginForm").reset();

    goToPage("loginPage");

    toast("Umetoka kwenye akaunti.");

}


/* =====================================================
   38. INITIALIZATION
===================================================== */

document.addEventListener("DOMContentLoaded", async function() {

    applyLanguage();

    loadTheme();

    await loadTanzaniaLocations();

    const rememberedID = localStorage.getItem(
        "LUG_REMEMBERED_ID"
    );

    if (rememberedID) {

        document.getElementById(
            "loginMemberID"
        ).value = rememberedID;

        document.getElementById(
            "rememberMe"
        ).checked = true;

    }

    const sessionID = localStorage.getItem(SESSION_KEY);

    if (sessionID) {

        const member = getMember(sessionID);

        if (member && member.status === "ACTIVE") {

            currentUser = member;

            startGreeting();

            return;

        }

        localStorage.removeItem(SESSION_KEY);

    }

    goToPage("languagePage");

});


/* =====================================================
   MANAGEMENT CENTER - RECORD ATTENDANCE
===================================================== */

function showAttendanceForm() {

    if (!requireLeader()) return;

    const members = database.members
        .filter(member => member.status === "ACTIVE")
        .slice()
        .sort((a, b) => a.name.localeCompare(b.name));

    if (!members.length) {

        toast("Hakuna wanachama ACTIVE.", "error");

        return;
    }

    const today = new Date().toISOString().slice(0, 10);

    const existingDates = database.attendance.filter(
        item => item.date === today
    );

    const content = `

        <form id="attendanceForm">

            <label>Tarehe ya mkutano</label>

            <input type="date"
                id="attendanceDate"
                value="${today}"
                required>

            <label>Jina la mkutano</label>

            <input type="text"
                id="attendanceMeeting"
                placeholder="Mfano: Mkutano wa kawaida"
                value="${escapeHTML(existingDates[0]?.meetingTitle || "")}"
                required>

            <div class="attendance-form-heading">

                <h3>Orodha ya Wanachama</h3>

                <p>
                    Weka hali ya mahudhurio kwa kila mwanachama.
                </p>

            </div>

            <div id="attendanceMembersList">

                ${members.map(member => {

                    const existing = existingDates.find(
                        item => item.memberId === member.id
                    );

                    return `

                        <div class="attendance-input-row">

                            <div class="attendance-member-info">

                                <strong>${escapeHTML(member.name)}</strong>

                                <small>${escapeHTML(member.id)}</small>

                            </div>

                            <select
                                class="attendance-status"
                                data-member-id="${escapeHTML(member.id)}"
                                required>

                                <option value="">Chagua</option>

                                <option value="P"
                                    ${existing?.status === "P" ? "selected" : ""}>
                                    ✓ Present
                                </option>

                                <option value="A"
                                    ${existing?.status === "A" ? "selected" : ""}>
                                    X Absent
                                </option>

                                <option value="R"
                                    ${existing?.status === "R" ? "selected" : ""}>
                                    R Excused
                                </option>

                            </select>

                        </div>

                    `;

                }).join("")}

            </div>

            <button type="submit" class="primary-btn">

                <i class="fa-solid fa-floppy-disk"></i>
                Save Attendance

            </button>

        </form>

    `;

    showManagementPage(
        "Record Attendance",
        "fa-solid fa-clipboard-check",
        "Rekodi mahudhurio ya wanachama katika mkutano.",
        content
    );

    document.getElementById("attendanceForm")
        .addEventListener("submit", saveAttendance);

    document.getElementById("attendanceDate")
        .addEventListener("change", function() {

            const selectedDate = this.value;

            const meeting = database.attendance.find(
                item => item.date === selectedDate
            );

            const meetingInput = document.getElementById(
                "attendanceMeeting"
            );

            if (meeting) {

                meetingInput.value = meeting.meetingTitle || "";

            }

            document.querySelectorAll(".attendance-status")
                .forEach(select => {

                    const record = database.attendance.find(
                        item =>
                            item.date === selectedDate &&
                            item.memberId === select.dataset.memberId
                    );

                    select.value = record?.status || "";

                });

        });

}


/* =====================================================
   SAVE ATTENDANCE
===================================================== */

function saveAttendance(event) {

    event.preventDefault();

    if (!requireLeader()) return;

    const date = document.getElementById(
        "attendanceDate"
    ).value;

    const meetingTitle = document.getElementById(
        "attendanceMeeting"
    ).value.trim();

    const selections = [
        ...document.querySelectorAll(".attendance-status")
    ];

    if (!date || !meetingTitle || !selections.length) {

        toast("Jaza taarifa zote za mahudhurio.", "error");

        return;
    }

    if (selections.some(select => !select.value)) {

        toast(
            "Weka hali ya mahudhurio kwa kila mwanachama.",
            "error"
        );

        return;
    }

    const now = new Date().toISOString();

    selections.forEach(select => {

        const memberId = select.dataset.memberId;

        const member = getMember(memberId);

        if (!member) return;

        const existing = database.attendance.find(
            item =>
                item.date === date &&
                item.memberId === memberId
        );

        if (existing) {

            existing.meetingTitle = meetingTitle;
            existing.memberName = member.name;
            existing.status = select.value;
            existing.updatedBy = currentUser.id;
            existing.updatedAt = now;

        } else {

            database.attendance.push({

                id: "ATT-" + Date.now() + "-" + memberId,

                date,

                meetingTitle,

                memberId,

                memberName: member.name,

                status: select.value,

                recordedBy: currentUser.id,

                createdAt: now

            });

        }

    });

    saveDatabase();

    toast("Mahudhurio yamehifadhiwa kikamilifu.");

    returnToManagementHome();

}


/* =====================================================
   ATTENDANCE HISTORY RENDERER
===================================================== */


function renderAttendance() {
    const container = document.getElementById("attendanceTable");

    if (!container) return;

    const records = (database.attendance || []).slice();

    if (records.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fa-solid fa-clipboard-list"></i>
                <p>${translate("attendanceEmpty")}</p>
            </div>
        `;
        return;
    }

    // Panga mahudhurio kuanzia tarehe mpya
    records.sort((a, b) => {
        return new Date(b.date) - new Date(a.date);
    });

    // Kusanya mahudhurio kwa tarehe na mkutano
    const sessions = {};

    records.forEach(record => {
        const key = `${record.date}_${record.meetingTitle}`;

        if (!sessions[key]) {
            sessions[key] = {
                date: record.date,
                meetingTitle: record.meetingTitle,
                members: []
            };
        }

        sessions[key].members.push(record);
    });

    container.innerHTML = Object.values(sessions).map(session => {
        const present = session.members.filter(m => m.status === "P").length;
        const absent = session.members.filter(m => m.status === "A").length;
        const excused = session.members.filter(m => m.status === "R").length;

        const memberRows = session.members.map(member => {
            let statusText = translate("present");
            let statusClass = "attendance-present";

            if (member.status === "A") {
                statusText = translate("attendanceAbsent");
                statusClass = "attendance-absent";
            } else if (member.status === "R") {
                statusText = translate("attendanceExcused");
                statusClass = "attendance-excused";
            }

            return `
                <tr>
                    <td>${escapeHTML(member.memberName || "Unknown")}</td>
                    <td>
                        <span class="${statusClass}">
                            ${statusText}
                        </span>
                    </td>
                </tr>
            `;
        }).join("");

        return `
            <div class="attendance-session">
                <div class="attendance-session-header">
                    <h3>${escapeHTML(session.meetingTitle || "Group Meeting")}</h3>
                    <p>${formatDate(session.date)}</p>
                </div>

                <div class="attendance-summary">
                    <div>
                        <strong>${present}</strong>
                        <span>Present</span>
                    </div>
                    <div>
                        <strong>${absent}</strong>
                        <span>Absent</span>
                    </div>
                    <div>
                        <strong>${excused}</strong>
                        <span>Excused</span>
                    </div>
                </div>

                <div class="attendance-table-wrapper">
                    <table class="attendance-record-table">
                        <thead>
                            <tr>
                                <th>Member Name</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${memberRows}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    }).join("");
}

function restoreProfileTab() {

    const profileTab = document.getElementById("profileTab");

    if (!profileTab || !profileTab.dataset.previousContent) return;

    profileTab.innerHTML = profileTab.dataset.previousContent;

    delete profileTab.dataset.previousContent;

    renderMembers();

}