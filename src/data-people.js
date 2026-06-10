/* ============================================================
   HALO SMS — Batch 1 data: staff, RBAC, expanded guardians
   Extends window.HALO.
   ============================================================ */
(function () {
  const H = window.HALO;

  // ---------- permission catalog (Appendix A) ----------
  const PERMISSIONS = {
    Students: [["view_students","View students"],["create_student","Admit / create student"],["edit_student","Edit student"],["student_lifecycle_actions","Lifecycle actions"],["bulk_import_students","Bulk import"],["manage_guardian_links","Manage guardian links"]],
    Staff: [["view_staff","View staff"],["create_staff","Onboard staff"],["edit_staff","Edit staff"],["staff_lifecycle_actions","Lifecycle actions"],["assign_roles","Assign roles"],["bulk_import_staff","Bulk import"]],
    Guardians: [["view_guardians","View guardians"],["create_guardian","Create guardian"],["edit_guardian","Edit guardian"],["bulk_import_guardians","Bulk import"]],
    Results: [["enter_scores","Enter scores"],["edit_scores","Edit scores"],["view_results_all","View all results"],["view_results_scoped","View scoped results"],["publish_results","Publish results"],["enter_affective_psychomotor","Enter affective / psychomotor"],["enter_remarks","Enter remarks"],["bulk_import_results","Bulk import results"]],
    Attendance: [["mark_attendance","Mark attendance"],["view_attendance","View attendance"]],
    Timetable: [["view_timetable","View timetable"],["edit_timetable","Edit timetable"]],
    Finance: [["view_finance_dashboard","Finance dashboard"],["record_payment","Record payment"],["approve_payment","Approve payment"],["manage_fee_structure","Manage fee structure"],["apply_discount","Apply discount"],["view_financial_reports","Financial reports"],["reverse_payment","Reverse payment"]],
    Assignments: [["create_assignment","Create assignment"],["grade_assignment","Grade assignment"],["view_assignments","View assignments"]],
    "Admin & system": [["manage_academic_structure","Manage academic structure"],["manage_settings","Manage settings"],["manage_branding","Manage branding"],["manage_integrations","Manage integrations"],["manage_roles","Manage roles"],["toggle_feature_modules","Toggle feature modules"],["view_audit_log","View audit log"],["manage_backups","Manage backups"],["reset_user_password","Reset user password"],["manage_account_status","Manage account status"]],
  };
  const ALL_PERMS = Object.values(PERMISSIONS).flat().map((p) => p[0]);
  const permLabel = (key) => { for (const g in PERMISSIONS) { const f = PERMISSIONS[g].find((p) => p[0] === key); if (f) return f[1]; } return key; };

  // ---------- roles ----------
  const ROLE_DEFS = [
    { id: "super-admin", name: "Super-admin", predefined: true, desc: "Owner account with unrestricted access.", perms: ALL_PERMS.slice() },
    { id: "admin", name: "Admin", predefined: true, desc: "Manages people, settings and the school's day-to-day.", perms: ALL_PERMS.filter((p) => !["manage_backups","reverse_payment"].includes(p)) },
    { id: "principal", name: "Principal", predefined: true, desc: "School-wide oversight; publishes results.", perms: ["view_students","view_staff","view_guardians","view_results_all","publish_results","enter_remarks","view_attendance","view_timetable","view_finance_dashboard","view_financial_reports","view_audit_log","view_assignments"] },
    { id: "class-teacher", name: "Class teacher", predefined: true, desc: "Owns an arm; enters affective, remarks, attendance.", perms: ["view_students","enter_scores","edit_scores","view_results_scoped","enter_affective_psychomotor","enter_remarks","publish_results","mark_attendance","view_attendance","view_timetable","view_assignments"] },
    { id: "subject-teacher", name: "Subject teacher", predefined: true, desc: "Teaches subjects; enters scores, grades work.", perms: ["view_students","enter_scores","edit_scores","view_results_scoped","create_assignment","grade_assignment","view_assignments","view_timetable"] },
    { id: "bursar", name: "Bursar", predefined: true, desc: "Records payments, fees, discounts and reports.", perms: ["view_students","view_finance_dashboard","record_payment","manage_fee_structure","apply_discount","view_financial_reports","reverse_payment"] },
    { id: "parent", name: "Parent", predefined: true, desc: "Views own children's results and pays fees.", perms: ["view_results_scoped","view_attendance","view_timetable"] },
    { id: "student", name: "Student", predefined: true, desc: "Views own results, assignments and fee balance.", perms: ["view_results_scoped","view_assignments","view_timetable"] },
    { id: "exam-officer", name: "Exam officer", predefined: false, desc: "Custom role — coordinates result entry and publishing.", perms: ["view_students","view_results_all","enter_scores","edit_scores","publish_results","bulk_import_results","view_attendance"] },
  ];

  // ---------- staff (lean model) ----------
  const ST = (o) => Object.assign({ nationality: "Nigerian", employment: "Full-time", lifecycle: "Active", login: true }, o);
  const staff = [
    ST({ id: "sf-01", surname: "Okonkwo", first: "Adewale", gender: "Male", dob: "1976-02-14", phone: "0803 221 9087", email: "principal@brightfuture.edu.ng", address: "12 Allen Ave, Ikeja", state: "Anambra", lga: "Onitsha", title: "Principal", joined: "2018-09-01", roles: ["principal"], subjects: [], classTeacherOf: null }),
    ST({ id: "sf-02", surname: "Eze", first: "Ngozi", gender: "Female", dob: "1985-07-21", phone: "0806 553 1120", email: "n.eze@brightfuture.edu.ng", address: "5 Awolowo Rd, Ikoyi", state: "Enugu", lga: "Nsukka", title: "Senior Teacher", joined: "2020-01-13", roles: ["class-teacher","subject-teacher"], subjects: ["English Language"], classTeacherOf: "JSS 1A" }),
    ST({ id: "sf-03", surname: "Bello", first: "Sani", gender: "Male", dob: "1989-11-03", phone: "0802 990 4471", email: "s.bello@brightfuture.edu.ng", address: "22 Bompai Rd, Kano", state: "Kano", lga: "Nassarawa", title: "Mathematics Teacher", joined: "2021-09-06", roles: ["subject-teacher"], subjects: ["Mathematics"], classTeacherOf: null }),
    ST({ id: "sf-04", surname: "Okoro", first: "Grace", gender: "Female", dob: "1982-04-30", phone: "0805 667 2231", email: "bursar@brightfuture.edu.ng", address: "9 Ring Rd, Ibadan", state: "Imo", lga: "Owerri", title: "Bursar", joined: "2019-03-04", roles: ["bursar"], subjects: [], classTeacherOf: null }),
    ST({ id: "sf-05", surname: "Adeyinka", first: "Funke", gender: "Female", dob: "1987-09-12", phone: "0807 112 8890", email: "f.adeyinka@brightfuture.edu.ng", address: "3 Kuto Rd, Abeokuta", state: "Ogun", lga: "Abeokuta South", title: "Senior Teacher", joined: "2020-09-07", roles: ["class-teacher","subject-teacher"], subjects: ["Basic Science"], classTeacherOf: "JSS 2B" }),
    ST({ id: "sf-06", surname: "Bakare", first: "Tunde", gender: "Male", dob: "1979-12-25", phone: "0803 778 1290", email: "vp@brightfuture.edu.ng", address: "18 Adeniyi Jones, Ikeja", state: "Oyo", lga: "Ibadan North", title: "Vice Principal", joined: "2018-09-01", roles: ["admin","subject-teacher"], subjects: ["Civic Education"], classTeacherOf: null }),
    ST({ id: "sf-07", surname: "Yusuf", first: "Halima", gender: "Female", dob: "1994-06-08", phone: "0809 334 5567", email: "h.yusuf@brightfuture.edu.ng", address: "7 Yakubu Ave, Kaduna", state: "Kaduna", lga: "Kaduna North", title: "Subject Teacher", joined: "2025-05-12", roles: ["subject-teacher"], subjects: ["Social Studies"], classTeacherOf: null, employment: "Part-time", lifecycle: "Onboarding", login: false }),
    ST({ id: "sf-08", surname: "Nwachukwu", first: "Peter", gender: "Male", dob: "1990-03-19", phone: "0806 221 9981", email: "p.nwachukwu@brightfuture.edu.ng", address: "16 Wetheral Rd, Owerri", state: "Imo", lga: "Owerri", title: "Computer Teacher", joined: "2022-09-05", roles: ["subject-teacher"], subjects: ["Computer Studies"], classTeacherOf: null, lifecycle: "Suspended" }),
    ST({ id: "sf-09", surname: "Adebayo", first: "Folake", gender: "Female", dob: "1986-05-02", phone: "0803 412 9087", email: "folake.adebayo@brightfuture.edu.ng", address: "14 Adeniyi Jones Ave, Ikeja", state: "Lagos", lga: "Ikeja", title: "Senior Teacher", joined: "2019-09-02", roles: ["class-teacher"], subjects: ["Cultural & Creative Arts"], classTeacherOf: "Primary 4", note: "Also a parent — single identity, two contexts." }),
    ST({ id: "sf-10", surname: "Olawale", first: "James", gender: "Male", dob: "1983-08-15", phone: "0805 990 3321", email: "j.olawale@brightfuture.edu.ng", address: "2 Aba Rd, Port Harcourt", state: "Rivers", lga: "Port Harcourt", title: "Sports Master", joined: "2021-01-11", roles: ["subject-teacher"], subjects: ["Physical Education"], classTeacherOf: null, lifecycle: "Resigned", login: false }),
  ];

  // ---------- expand guardians (add relationships, occupations already present) ----------
  Object.assign(H.guardians, {
    "g-ibr": { id: "g-ibr", name: "Alhaji Sani Ibrahim", rel: "Father", phone: "0803 556 7711", email: "s.ibrahim@gmail.com", occupation: "Civil servant", address: "11 Yakubu Ave, Kaduna", children: ["st-090"] },
    "g-adey": { id: "g-adey", name: "Mrs. Grace Adeyemi", rel: "Mother", phone: "0806 224 5590", email: "grace.adeyemi@gmail.com", occupation: "Nurse", address: "3 Kuto Rd, Abeokuta", children: ["st-092"] },
    "g-nwa": { id: "g-nwa", name: "Mr. Obinna Nwankwo", rel: "Father", phone: "0807 889 1234", email: "o.nwankwo@yahoo.com", occupation: "Businessman", address: "9 Ogui Rd, Enugu", children: ["st-060"] },
    "g-oka": { id: "g-oka", name: "Mrs. Chioma Okafor", rel: "Mother", phone: "0803 667 9912", email: "chioma.okafor@gmail.com", occupation: "Lawyer", address: "16 Wetheral Rd, Owerri", children: ["st-061"] },
    "g-moh": { id: "g-moh", name: "Mallam Idris Mohammed", rel: "Father", phone: "0805 334 7780", email: "i.mohammed@gmail.com", occupation: "Trader", address: "2 Aba Rd, Port Harcourt", children: ["st-210"] },
    "g-eze": { id: "g-eze", name: "Mrs. Patience Eze", rel: "Mother", phone: "0806 112 3345", email: "patience.eze@gmail.com", occupation: "Teacher", address: "8 Effurun Rd, Warri", children: ["st-211"] },
    "g-oko": { id: "g-oko", name: "Mr. Emmanuel Okonkwo", rel: "Father", phone: "0803 998 2210", email: "e.okonkwo@gmail.com", occupation: "Accountant", address: "4 New Market Rd, Onitsha", children: ["st-212"] },
  });
  // Mrs. Adebayo also relates to both her children (already children: st-142, st-088)

  const EMPLOYMENT = ["Full-time", "Part-time"];
  const STAFF_LIFECYCLE = ["Onboarding", "Active", "Suspended", "Banned", "Resigned", "Transferred", "Terminated"];

  Object.assign(H, {
    PERMISSIONS, ALL_PERMS, permLabel, ROLE_DEFS, staff, EMPLOYMENT, STAFF_LIFECYCLE,
    roleDef: (id) => ROLE_DEFS.find((r) => r.id === id),
    guardianById: (id) => H.guardians[id],
    staffById: (id) => staff.find((s) => s.id === id),
    SUBJECTS: ["Mathematics","English Language","Basic Science","Civic Education","Social Studies","Computer Studies","Agricultural Science","C.R.S.","Cultural & Creative Arts","Physical Education","Physics","Chemistry","Biology","Literature","Government","Economics"],
  });
})();
