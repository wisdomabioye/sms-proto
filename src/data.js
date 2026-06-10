/* ============================================================
   HALO SMS — mock data & helpers (window.HALO)
   Realistic Nigerian school data. 2025/2026 · Second Term.
   ============================================================ */
(function () {
  // ---------- brands ----------
  const BRANDS = {
    "bright-future": { id: "bright-future", name: "Bright Future Academy", short: "BF", motto: "Knowledge · Character · Service", type: "Primary & Secondary" },
    "crestwood":     { id: "crestwood",     name: "Crestwood College",     short: "CC", motto: "Tradition in Excellence",        type: "Senior Secondary" },
    "little-stars":  { id: "little-stars",  name: "Little Stars School",   short: "LS", motto: "Every child shines",            type: "Nursery & Primary" },
  };

  // ---------- roles ----------
  const ROLES = [
    { id: "setup",   label: "Setup / First-boot", group: "Onboarding", desc: "The first-run wizard" },
    { id: "admin",   label: "Super-admin",        group: "Staff", desc: "Full system access" },
    { id: "principal", label: "Principal",        group: "Staff", desc: "School-wide oversight" },
    { id: "class-teacher", label: "Class teacher", group: "Staff", desc: "Owns an arm" },
    { id: "subject-teacher", label: "Subject teacher", group: "Staff", desc: "Teaches subjects" },
    { id: "bursar",  label: "Bursar",             group: "Staff", desc: "Finance & fees" },
    { id: "parent",  label: "Parent",             group: "Family", desc: "Mobile-first" },
    { id: "student", label: "Student",            group: "Family", desc: "Mobile-first" },
  ];

  // the signed-in human (one identity, multiple held roles) — demonstrates real context switch
  const IDENTITY = {
    name: "Mrs. Folake Adebayo",
    email: "folake.adebayo@brightfuture.edu.ng",
    initials: "FA",
    heldRoles: ["parent", "class-teacher"], // real multi-role: parent AND a class teacher
  };

  const CLASSES = ["Primary 4", "JSS 1A", "JSS 2B", "SS2 Science", "SS3 Arts"];
  const STATES = ["Lagos", "Oyo", "Ogun", "Anambra", "Enugu", "Kano", "Rivers", "Kaduna", "Imo", "Delta"];

  const f = (n) => "₦" + n.toLocaleString("en-NG");

  // ---------- students ----------
  // fee: total, paid -> status derived. results: published|draft|none
  const S = (o) => Object.assign({
    nationality: "Nigerian", religion: "Christianity", bloodGroup: "O+", genotype: "AA",
    admissionType: "New", lifecycle: "Active", department: "—",
  }, o);

  const students = [
    S({ id: "st-142", adm: "BFA/2025/0142", surname: "Adebayo", first: "Chidinma", middle: "Oluwaseun", preferred: "Chidi",
        gender: "Female", dob: "2013-03-12", cls: "JSS 1A", state: "Lagos", lga: "Ikeja", religion: "Christianity",
        genotype: "AA", admDate: "2024-09-09", address: "14 Adeniyi Jones Ave, Ikeja", phone: "—",
        fee: { total: 185000, paid: 142500 }, results: "published", guardian: "g-ade", primary: true,
        avg: 79.0, position: 3, ofN: 32, grade: "A" }),
    S({ id: "st-148", adm: "BFA/2025/0148", surname: "Okeke", first: "Emeka", middle: "Daniel", preferred: "",
        gender: "Male", dob: "2012-11-02", cls: "JSS 1A", state: "Anambra", lga: "Idemili North", religion: "Christianity",
        genotype: "AS", admDate: "2024-09-09", address: "7 Awolowo Rd, Ikoyi",
        fee: { total: 185000, paid: 40000 }, results: "draft", guardian: "g-okeke",
        avg: null, position: null, ofN: 32, grade: null, incomplete: true }),
    S({ id: "st-150", adm: "BFA/2025/0150", surname: "Bello", first: "Aisha", middle: "Zainab", preferred: "",
        gender: "Female", dob: "2013-01-21", cls: "JSS 1A", state: "Kano", lga: "Nassarawa", religion: "Islam",
        genotype: "AA", admDate: "2024-09-09", address: "22 Bompai Rd, Kano",
        fee: { total: 185000, paid: 185000 }, results: "published", guardian: "g-bello",
        avg: 84.2, position: 1, ofN: 32, grade: "A" }),
    S({ id: "st-151", adm: "BFA/2025/0151", surname: "Ogunleye", first: "Oluwaseun", middle: "Peter", preferred: "Seun",
        gender: "Male", dob: "2011-06-15", cls: "JSS 2B", state: "Oyo", lga: "Ibadan North", religion: "Christianity",
        genotype: "AA", admDate: "2023-09-11", address: "5 Ring Rd, Ibadan",
        fee: { total: 195000, paid: 98000 }, results: "published", guardian: "g-ogun",
        avg: 71.4, position: 7, ofN: 28, grade: "B" }),
    S({ id: "st-088", adm: "BFA/2024/0088", surname: "Adebayo", first: "Tobechukwu", middle: "Michael", preferred: "Tobe",
        gender: "Male", dob: "2009-08-30", cls: "SS2 Science", department: "Science", state: "Lagos", lga: "Ikeja",
        genotype: "AA", admDate: "2022-09-12", address: "14 Adeniyi Jones Ave, Ikeja",
        fee: { total: 240000, paid: 240000 }, results: "published", guardian: "g-ade",
        avg: 76.8, position: 4, ofN: 24, grade: "A" }),
    S({ id: "st-090", adm: "BFA/2024/0090", surname: "Ibrahim", first: "Fatima", middle: "", preferred: "",
        gender: "Female", dob: "2009-12-04", cls: "SS2 Science", department: "Science", state: "Kaduna", lga: "Kaduna North",
        religion: "Islam", genotype: "AA", admDate: "2022-09-12", address: "11 Yakubu Ave, Kaduna",
        fee: { total: 240000, paid: 240000 }, results: "published", guardian: "g-ibr",
        avg: 81.0, position: 2, ofN: 24, grade: "A" }),
    S({ id: "st-092", adm: "BFA/2024/0092", surname: "Adeyemi", first: "Ifeoluwa", middle: "Grace", preferred: "Ife",
        gender: "Female", dob: "2009-05-18", cls: "SS2 Science", department: "Science", state: "Ogun", lga: "Abeokuta South",
        genotype: "AA", admDate: "2022-09-12", address: "3 Kuto Rd, Abeokuta",
        fee: { total: 240000, paid: 60000 }, results: "published", guardian: "g-adey",
        avg: 68.5, position: 11, ofN: 24, grade: "B" }),
    S({ id: "st-060", adm: "BFA/2023/0060", surname: "Nwankwo", first: "Chinedu", middle: "Samuel", preferred: "",
        gender: "Male", dob: "2008-02-09", cls: "SS3 Arts", department: "Arts", state: "Enugu", lga: "Enugu East",
        genotype: "AA", admDate: "2021-09-13", address: "9 Ogui Rd, Enugu",
        fee: { total: 255000, paid: 0 }, results: "published", guardian: "g-nwa",
        avg: 73.2, position: 5, ofN: 19, grade: "B" }),
    S({ id: "st-061", adm: "BFA/2023/0061", surname: "Okafor", first: "Blessing", middle: "Chiamaka", preferred: "",
        gender: "Female", dob: "2008-07-22", cls: "SS3 Arts", department: "Arts", state: "Imo", lga: "Owerri",
        genotype: "AA", admDate: "2021-09-13", address: "16 Wetheral Rd, Owerri",
        fee: { total: 255000, paid: 255000 }, results: "published", guardian: "g-oka",
        avg: 80.4, position: 1, ofN: 19, grade: "A" }),
    S({ id: "st-210", adm: "BFA/2025/0210", surname: "Mohammed", first: "Zainab", middle: "", preferred: "Zee",
        gender: "Female", dob: "2015-04-03", cls: "Primary 4", state: "Rivers", lga: "Port Harcourt", religion: "Islam",
        genotype: "AA", admDate: "2024-09-09", address: "2 Aba Rd, Port Harcourt",
        fee: { total: 145000, paid: 145000 }, results: "none", guardian: "g-moh",
        avg: null, position: null, ofN: 26, grade: null }),
    S({ id: "st-211", adm: "BFA/2025/0211", surname: "Eze", first: "Daniel", middle: "Chukwuebuka", preferred: "Dan",
        gender: "Male", dob: "2011-10-17", cls: "JSS 2B", state: "Delta", lga: "Warri South", religion: "Christianity",
        genotype: "AS", admDate: "2023-09-11", admType: "Transfer", address: "8 Effurun Rd, Warri",
        fee: { total: 195000, paid: 120000 }, results: "published", guardian: "g-eze",
        avg: 65.1, position: 14, ofN: 28, grade: "B" }),
    S({ id: "st-212", adm: "BFA/2025/0212", surname: "Okonkwo", first: "Samuel", middle: "", preferred: "",
        gender: "Male", dob: "2015-09-28", cls: "Primary 4", state: "Anambra", lga: "Onitsha", religion: "Christianity",
        genotype: "AA", admDate: "2024-09-09", address: "4 New Market Rd, Onitsha",
        fee: { total: 145000, paid: 145000 }, results: "none", guardian: "g-oko",
        avg: null, position: null, ofN: 26, grade: null }),
  ];

  // ---------- guardians ----------
  const guardians = {
    "g-ade":  { id: "g-ade", name: "Mrs. Folake Adebayo", rel: "Mother", phone: "0803 412 9087", email: "folake.adebayo@gmail.com", occupation: "Pharmacist", address: "14 Adeniyi Jones Ave, Ikeja", children: ["st-142", "st-088"] },
    "g-okeke":{ id: "g-okeke", name: "Mr. Chukwudi Okeke", rel: "Father", phone: "0807 221 5544", email: "c.okeke@yahoo.com", occupation: "Engineer", address: "7 Awolowo Rd, Ikoyi", children: ["st-148"] },
    "g-bello":{ id: "g-bello", name: "Alhaji Musa Bello", rel: "Father", phone: "0802 990 1122", email: "musabello@gmail.com", occupation: "Trader", address: "22 Bompai Rd, Kano", children: ["st-150"] },
    "g-ogun": { id: "g-ogun", name: "Mrs. Bukola Ogunleye", rel: "Mother", phone: "0805 667 8890", email: "bukola.o@gmail.com", occupation: "Teacher", address: "5 Ring Rd, Ibadan", children: ["st-151"] },
  };

  // ---------- subjects / results for the report sheet ----------
  const G = (t) => t >= 75 ? ["A1","Excellent"] : t >= 70 ? ["B2","Very good"] : t >= 65 ? ["B3","Good"]
    : t >= 60 ? ["C4","Credit"] : t >= 55 ? ["C5","Credit"] : t >= 50 ? ["C6","Credit"]
    : t >= 45 ? ["D7","Pass"] : t >= 40 ? ["E8","Pass"] : ["F9","Fail"];
  const sub = (name, ca1, ca2, exam, pos, avg, absent) => {
    if (absent) return { name, ca1: null, ca2: null, exam: null, total: null, grade: "—", remark: "Absent", pos: "—", avg, absent: true };
    const total = ca1 + ca2 + exam; const [grade, remark] = G(total);
    return { name, ca1, ca2, exam, total, grade, remark, pos, avg };
  };
  // Chidinma (published, JSS1A)
  const resultPublished = {
    studentId: "st-142", term: "Second Term", session: "2025/2026", state: "published",
    subjects: [
      sub("Mathematics", 17, 17, 52, 2, 68.4),
      sub("English Language", 15, 14, 48, 5, 65.1),
      sub("Basic Science", 16, 15, 50, 3, 64.0),
      sub("Civic Education", 14, 13, 45, 8, 62.8),
      sub("Social Studies", 16, 16, 49, 4, 66.2),
      sub("Computer Studies", 18, 17, 53, 1, 70.5),
      sub("Agricultural Science", 15, 14, 47, 6, 63.7),
      sub("C.R.S.", 16, 15, 51, 3, 67.0),
      sub("Cultural & Creative Arts", 17, 16, 50, 2, 69.1),
    ],
    affective: [["Punctuality",4],["Neatness",5],["Politeness",5],["Honesty",4],["Attentiveness",4],["Leadership",3]],
    psychomotor: [["Handwriting",4],["Sports",3],["Drawing & Painting",4],["Music",5],["Handling Tools",3]],
    attendance: { present: 58, total: 62 },
    classTeacherRemark: "Chidinma is a diligent and well-mannered student. She has improved steadily this term — a little more confidence in English will serve her well.",
    principalRemark: "A commendable result. Keep it up.",
  };
  // Emeka (draft, incomplete)
  const resultDraft = {
    studentId: "st-148", term: "Second Term", session: "2025/2026", state: "draft",
    subjects: [
      sub("Mathematics", 15, 15, 47, 6, 68.4),
      sub("English Language", 13, 13, 41, 14, 65.1),
      sub("Basic Science", 0, 0, 0, "—", 64.0, true),
      sub("Civic Education", 14, 14, 44, 9, 62.8),
      sub("Social Studies", 15, 14, 43, 11, 66.2),
    ],
    affective: [], psychomotor: [],
    attendance: { present: 54, total: 62 },
    classTeacherRemark: "", principalRemark: "",
  };

  // ---------- nav per role ----------
  const N = (id, label, icon, badge) => ({ id, label, icon, badge });
  const NAV = {
    admin: [
      { group: "Overview", items: [N("dashboard","Dashboard","dashboard"), N("audit","Audit log","shieldcheck")] },
      { group: "People", items: [N("students","Students","students",12), N("staff","Staff","staff"), N("guardians","Guardians","users")] },
      { group: "Academics", items: [N("structure","Academic structure","building"), N("assessment","Assessment rules","clipboard"), N("results","Results","filetext"), N("promote","Bulk promote","graduation")] },
      { group: "Engagement", items: [N("attendance","Attendance","check"), N("timetable","Timetable","calendar"), N("assignments","Assignments","clipboard"), N("calendar","Calendar","calendar"), N("notices","Notifications","bell")] },
      { group: "Finance", items: [N("finance","Finance","card"), N("feestructure","Fee structure","tag")] },
      { group: "Access", items: [N("roles","Roles & access","shield")] },
      { group: "System", items: [N("settings","Settings","settings"), N("integrations","Integrations","plug"), N("backups","Backups","database")] },
    ],
    principal: [
      { group: "Overview", items: [N("dashboard","Dashboard","dashboard")] },
      { group: "Academics", items: [N("results","Results","filetext",4), N("students","Students","students"), N("attendance","Attendance","check")] },
      { group: "School", items: [N("finance","Finance reports","card"), N("staff","Staff","staff"), N("timetable","Timetable","calendar"), N("calendar","Calendar","calendar"), N("notices","Notifications","bell")] },
    ],
    "class-teacher": [
      { group: "My arm", items: [N("dashboard","JSS 1A","dashboard"), N("scores","Score entry","clipboard"), N("results","Results","filetext"), N("attendance","Attendance","check")] },
      { group: "Assessment", items: [N("affective","Affective & psych.","star"), N("remarks","Remarks","pencil")] },
      { group: "More", items: [N("timetable","Timetable","calendar"), N("calendar","Calendar","calendar"), N("notices","Notifications","bell")] },
    ],
    "subject-teacher": [
      { group: "Teaching", items: [N("dashboard","My classes","dashboard"), N("scores","Score entry","clipboard",3), N("assignments","Assignments","clipboard")] },
      { group: "More", items: [N("timetable","Timetable","calendar"), N("calendar","Calendar","calendar"), N("notices","Notifications","bell")] },
    ],
    bursar: [
      { group: "Overview", items: [N("dashboard","Dashboard","dashboard"), N("approvals","Approvals","check",2)] },
      { group: "Money", items: [N("record","Record payment","card"), N("invoices","Invoices","filetext"), N("feestructure","Fee structure","tag"), N("discounts","Discounts","tag"), N("reports","Reports","chart")] },
    ],
  };

  window.HALO = {
    BRANDS, ROLES, IDENTITY, CLASSES, STATES, students, guardians,
    resultPublished, resultDraft, NAV, fmt: f, gradeOf: G,
    session: "2025/2026", term: "Second Term",
    feeStatus(s) { const { total, paid } = s.fee; return paid >= total ? "paid" : paid > 0 ? "partial" : "owing"; },
    studentById(id) { return students.find((s) => s.id === id); },
  };
})();
