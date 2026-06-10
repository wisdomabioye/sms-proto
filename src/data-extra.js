/* ============================================================
   HALO SMS — extra mock data (depth). Loads after all data-*.js
   to enrich rosters, staff, ledgers, audit and events.
   ============================================================ */
(function () {
  const H = window.HALO;

  const S = (o) => Object.assign({ nationality: "Nigerian", religion: "Christianity", bloodGroup: "O+", genotype: "AA",
    admissionType: "New", lifecycle: "Active", department: "—", middle: "", preferred: "", primary: false }, o);

  // deepen the five active arms so score entry / attendance / results feel real
  const more = [
    // JSS 1A
    S({ id: "st-143", adm: "BFA/2025/0143", surname: "Adeyemi", first: "Tolu", gender: "Male", dob: "2013-05-09", cls: "JSS 1A", state: "Ekiti", lga: "Ado-Ekiti", admDate: "2024-09-09", address: "5 Fajuyi Rd, Ado-Ekiti", fee: { total: 185000, paid: 185000 }, results: "draft", guardian: "g-x1", avg: 73.5, position: 6, ofN: 32, grade: "B" }),
    S({ id: "st-144", adm: "BFA/2025/0144", surname: "Yakubu", first: "Maryam", gender: "Female", dob: "2013-02-17", cls: "JSS 1A", state: "Niger", lga: "Minna", religion: "Islam", admDate: "2024-09-09", address: "10 Paiko Rd, Minna", fee: { total: 185000, paid: 92500 }, results: "draft", guardian: "g-x2", avg: 68.9, position: 11, ofN: 32, grade: "B" }),
    S({ id: "st-145", adm: "BFA/2025/0145", surname: "Obi", first: "Chiamaka", gender: "Female", dob: "2013-07-30", cls: "JSS 1A", state: "Anambra", lga: "Awka", admDate: "2024-09-09", address: "3 Zik Ave, Awka", fee: { total: 185000, paid: 0 }, results: "draft", guardian: "g-x3", avg: 81.2, position: 4, ofN: 32, grade: "A" }),
    // JSS 2B
    S({ id: "st-152", adm: "BFA/2025/0152", surname: "Danladi", first: "Amina", gender: "Female", dob: "2011-09-14", cls: "JSS 2B", state: "Bauchi", lga: "Bauchi", religion: "Islam", admDate: "2023-09-11", address: "7 Jos Rd, Bauchi", fee: { total: 195000, paid: 195000 }, results: "published", guardian: "g-x4", avg: 77.0, position: 3, ofN: 28, grade: "A" }),
    S({ id: "st-153", adm: "BFA/2025/0153", surname: "Effiong", first: "Itoro", gender: "Female", dob: "2011-12-01", cls: "JSS 2B", state: "Akwa Ibom", lga: "Uyo", admDate: "2023-09-11", address: "2 Oron Rd, Uyo", fee: { total: 195000, paid: 65000 }, results: "published", guardian: "g-x5", avg: 70.3, position: 9, ofN: 28, grade: "B" }),
    S({ id: "st-154", adm: "BFA/2025/0154", surname: "Garba", first: "Ibrahim", gender: "Male", dob: "2011-04-22", cls: "JSS 2B", state: "Sokoto", lga: "Sokoto North", religion: "Islam", admDate: "2023-09-11", address: "14 Kano Rd, Sokoto", fee: { total: 195000, paid: 0 }, results: "published", guardian: "g-x6", avg: 64.0, position: 18, ofN: 28, grade: "B" }),
    // SS2 Science
    S({ id: "st-093", adm: "BFA/2024/0093", surname: "Lawal", first: "Bukola", gender: "Female", dob: "2009-06-11", cls: "SS2 Science", department: "Science", state: "Kwara", lga: "Ilorin West", admDate: "2022-09-12", address: "9 Unity Rd, Ilorin", fee: { total: 240000, paid: 240000 }, results: "published", guardian: "g-x7", avg: 79.5, position: 3, ofN: 24, grade: "A" }),
    S({ id: "st-094", adm: "BFA/2024/0094", surname: "Chukwu", first: "Obinna", gender: "Male", dob: "2009-03-08", cls: "SS2 Science", department: "Science", state: "Ebonyi", lga: "Abakaliki", admDate: "2022-09-12", address: "1 Ogoja Rd, Abakaliki", fee: { total: 240000, paid: 120000 }, results: "published", guardian: "g-x8", avg: 72.1, position: 8, ofN: 24, grade: "B" }),
    S({ id: "st-095", adm: "BFA/2024/0095", surname: "Adeleke", first: "Damilola", gender: "Female", dob: "2009-10-19", cls: "SS2 Science", department: "Science", state: "Osun", lga: "Osogbo", admDate: "2022-09-12", address: "6 Gbongan Rd, Osogbo", fee: { total: 240000, paid: 0 }, results: "published", guardian: "g-x9", avg: 66.4, position: 14, ofN: 24, grade: "B" }),
    // SS3 Arts
    S({ id: "st-062", adm: "BFA/2023/0062", surname: "Usman", first: "Halima", gender: "Female", dob: "2008-05-25", cls: "SS3 Arts", department: "Arts", state: "Borno", lga: "Maiduguri", religion: "Islam", admDate: "2021-09-13", address: "4 Bama Rd, Maiduguri", fee: { total: 255000, paid: 255000 }, results: "published", guardian: "g-x10", avg: 75.8, position: 3, ofN: 19, grade: "A" }),
    S({ id: "st-063", adm: "BFA/2023/0063", surname: "Adekunle", first: "Gbenga", gender: "Male", dob: "2008-09-02", cls: "SS3 Arts", department: "Arts", state: "Ondo", lga: "Akure South", admDate: "2021-09-13", address: "8 Oba Adesida Rd, Akure", fee: { total: 255000, paid: 130000 }, results: "published", guardian: "g-x11", avg: 69.2, position: 7, ofN: 19, grade: "B" }),
    // Primary 4
    S({ id: "st-213", adm: "BFA/2025/0213", surname: "Nwosu", first: "Kelechi", gender: "Male", dob: "2015-11-12", cls: "Primary 4", state: "Abia", lga: "Umuahia", admDate: "2024-09-09", address: "11 Library Ave, Umuahia", fee: { total: 145000, paid: 145000 }, results: "none", guardian: "g-x12", avg: null, position: null, ofN: 26, grade: null }),
    S({ id: "st-214", adm: "BFA/2025/0214", surname: "Bassey", first: "Idara", gender: "Female", dob: "2015-06-28", cls: "Primary 4", state: "Cross River", lga: "Calabar", admDate: "2024-09-09", address: "2 Marian Rd, Calabar", fee: { total: 145000, paid: 72500 }, results: "none", guardian: "g-x13", avg: null, position: null, ofN: 26, grade: null }),
    S({ id: "st-215", adm: "BFA/2025/0215", surname: "Sani", first: "Aliyu", gender: "Male", dob: "2015-03-15", cls: "Primary 4", state: "Katsina", lga: "Katsina", religion: "Islam", admDate: "2024-09-09", address: "9 IBB Way, Katsina", fee: { total: 145000, paid: 0 }, results: "none", guardian: "g-x14", avg: null, position: null, ofN: 26, grade: null }),
  ];
  H.students.push(...more);

  // guardians for the new students
  const G = (id, name, rel, phone, occ, kids) => ({ id, name, rel, phone, email: name.split(" ").slice(-1)[0].toLowerCase() + "@gmail.com", occupation: occ, address: "", children: kids });
  Object.assign(H.guardians, {
    "g-x1": G("g-x1", "Mr. Femi Adeyemi", "Father", "0803 100 2001", "Architect", ["st-143"]),
    "g-x2": G("g-x2", "Mrs. Hauwa Yakubu", "Mother", "0806 100 2002", "Doctor", ["st-144"]),
    "g-x3": G("g-x3", "Mr. Emeka Obi", "Father", "0807 100 2003", "Banker", ["st-145"]),
    "g-x4": G("g-x4", "Alhaji Bello Danladi", "Father", "0802 100 2004", "Contractor", ["st-152"]),
    "g-x5": G("g-x5", "Mrs. Grace Effiong", "Mother", "0805 100 2005", "Civil servant", ["st-153"]),
    "g-x6": G("g-x6", "Mallam Sani Garba", "Father", "0809 100 2006", "Trader", ["st-154"]),
    "g-x7": G("g-x7", "Mrs. Sade Lawal", "Mother", "0803 100 2007", "Pharmacist", ["st-093"]),
    "g-x8": G("g-x8", "Mr. Paul Chukwu", "Father", "0806 100 2008", "Engineer", ["st-094"]),
    "g-x9": G("g-x9", "Mrs. Bisi Adeleke", "Mother", "0807 100 2009", "Teacher", ["st-095"]),
    "g-x10": G("g-x10", "Alhaji Musa Usman", "Father", "0802 100 2010", "Businessman", ["st-062"]),
    "g-x11": G("g-x11", "Mr. Tunde Adekunle", "Father", "0805 100 2011", "Lawyer", ["st-063"]),
    "g-x12": G("g-x12", "Mrs. Ada Nwosu", "Mother", "0809 100 2012", "Nurse", ["st-213"]),
    "g-x13": G("g-x13", "Mr. Etim Bassey", "Father", "0803 100 2013", "Surveyor", ["st-214"]),
    "g-x14": G("g-x14", "Alhaji Sani Abubakar", "Father", "0806 100 2014", "Trader", ["st-215"]),
  });

  // more staff
  const ST = (o) => Object.assign({ nationality: "Nigerian", employment: "Full-time", lifecycle: "Active", login: true, subjects: [], classTeacherOf: null }, o);
  H.staff.push(
    ST({ id: "sf-11", surname: "Ogundipe", first: "Kemi", gender: "Female", dob: "1991-02-11", phone: "0803 444 1101", email: "k.ogundipe@brightfuture.edu.ng", address: "12 Bode Thomas, Surulere", state: "Lagos", lga: "Surulere", title: "Biology Teacher", joined: "2022-09-05", roles: ["subject-teacher"], subjects: ["Biology"] }),
    ST({ id: "sf-12", surname: "Abdullahi", first: "Musa", gender: "Male", dob: "1984-07-19", phone: "0806 444 1102", email: "m.abdullahi@brightfuture.edu.ng", address: "3 Ahmadu Bello Way, Kaduna", state: "Kaduna", lga: "Kaduna South", title: "Further Maths Teacher", joined: "2020-01-13", roles: ["subject-teacher"], subjects: ["Further Mathematics", "Physics"] }),
    ST({ id: "sf-13", surname: "Chukwuma", first: "Adaeze", gender: "Female", dob: "1989-11-30", phone: "0807 444 1103", email: "a.chukwuma@brightfuture.edu.ng", address: "7 Okpara Ave, Enugu", state: "Enugu", lga: "Enugu North", title: "Literature Teacher", joined: "2021-09-06", roles: ["class-teacher", "subject-teacher"], subjects: ["Literature"], classTeacherOf: "SS3 Arts" }),
    ST({ id: "sf-14", surname: "Okon", first: "Emem", gender: "Female", dob: "1993-04-08", phone: "0805 444 1104", email: "e.okon@brightfuture.edu.ng", address: "5 Aka Rd, Uyo", state: "Akwa Ibom", lga: "Uyo", title: "Chemistry Teacher", joined: "2023-09-04", roles: ["subject-teacher"], subjects: ["Chemistry"], lifecycle: "Onboarding", login: false }),
    ST({ id: "sf-15", surname: "Adamu", first: "Zainab", gender: "Female", dob: "1987-08-22", phone: "0809 444 1105", email: "z.adamu@brightfuture.edu.ng", address: "1 Ribadu Rd, Abuja", state: "FCT", lga: "Abuja", title: "Economics Teacher", joined: "2019-09-02", roles: ["class-teacher", "subject-teacher"], subjects: ["Economics", "Government"], classTeacherOf: "SS2 Arts" }),
  );

  // more of today's payments (ledger depth)
  H.TODAY_PAYMENTS.push(
    { id: "pay-07", studentId: "st-093", amount: 240000, channel: "Transfer", ref: "TRF-552310", by: "Mrs. Grace Okoro", time: "13:40", state: "posted" },
    { id: "pay-08", studentId: "st-152", amount: 195000, channel: "Paystack", ref: "PSK-7742108", by: "Online", time: "14:02", state: "posted" },
    { id: "pay-09", studentId: "st-144", amount: 92500, channel: "POS", ref: "POS-119212", by: "Mrs. Grace Okoro", time: "14:25", state: "pending" },
    { id: "pay-10", studentId: "st-214", amount: 72500, channel: "Cash", ref: "CSH-0102", by: "Mrs. Grace Okoro", time: "14:48", state: "posted" },
  );

  // more audit entries
  H.AUDIT.push(
    { id: "a9", actor: "Mrs. Kemi Ogundipe", role: "Subject teacher", action: "Created assignment", target: "SS2 Science · Biology — Cell Division", cat: "Results", time: "2026-06-09 14:30", ip: "197.210.x.x" },
    { id: "a10", actor: "Mrs. Grace Okoro", role: "Bursar", action: "Reversed payment", target: "₦40,000 · Effiong Itoro", cat: "Finance", time: "2026-06-09 14:18", ip: "102.89.x.x" },
    { id: "a11", actor: "Mr. Tunde Bakare", role: "Admin", action: "Onboarded staff", target: "Emem Okon · Chemistry", cat: "People", time: "2026-06-09 09:40", ip: "102.89.x.x" },
    { id: "a12", actor: "System", role: "System", action: "SMS quota threshold", target: "80% of monthly credits used", cat: "System", time: "2026-06-08 22:10", ip: "—" },
  );

  // a couple more calendar events
  H.EVENTS.push(
    { id: "ev-7", date: "2026-06-18", title: "JSS mock exams", type: "Exam", time: "08:00", desc: "Junior secondary mock examinations begin." },
    { id: "ev-8", date: "2026-06-26", title: "Speech & prize-giving day", type: "Activity", time: "10:00", desc: "Annual awards ceremony for outstanding pupils." },
  );
})();
