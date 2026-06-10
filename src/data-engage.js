/* ============================================================
   HALO SMS — Batch 4 data: attendance, timetable, assignments,
   calendar, notifications. Extends window.HALO.
   ============================================================ */
(function () {
  const H = window.HALO;

  const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  const PERIODS = [
    { id: "p1", label: "08:00", end: "08:40" },
    { id: "p2", label: "08:40", end: "09:20" },
    { id: "p3", label: "09:20", end: "10:00" },
    { id: "brk", label: "10:00", end: "10:20", isBreak: true, name: "Short break" },
    { id: "p4", label: "10:20", end: "11:00" },
    { id: "p5", label: "11:00", end: "11:40" },
    { id: "p6", label: "11:40", end: "12:20" },
    { id: "lunch", label: "12:20", end: "13:00", isBreak: true, name: "Lunch" },
    { id: "p7", label: "13:00", end: "13:40" },
    { id: "p8", label: "13:40", end: "14:20" },
  ];

  // timetable per arm: { day: { periodId: {subject, teacher} } }
  function buildTimetable(arm) {
    const subs = H.subjectsForArm(arm);
    const teachers = { "Mathematics": "Mr. Bello", "English Language": "Mrs. Eze", "Basic Science": "Mrs. Adeyinka", "Civic Education": "Mr. Bakare", "Computer Studies": "Mr. Nwachukwu", "Social Studies": "Mrs. Yusuf", "Physics": "Mr. Bello", "Chemistry": "Mrs. Adeyinka", "Biology": "Mrs. Ibrahim", "Cultural & Creative Arts": "Mrs. Adebayo" };
    const grid = {};
    let si = arm.length; // seed
    DAYS.forEach((d) => {
      grid[d] = {};
      PERIODS.filter((p) => !p.isBreak).forEach((p) => {
        const sub = subs[si % subs.length]; si++;
        grid[d][p.id] = { subject: sub, teacher: teachers[sub] || "Mr. Bello" };
      });
    });
    return grid;
  }

  // assignments
  const ASSIGNMENTS = [
    { id: "as-01", arm: "SS2 Science", subject: "Mathematics", title: "Quadratic Equations — Problem Set 4", type: "Theory", due: "2026-06-12", state: "published", submitted: 18, total: 24, graded: 6,
      instructions: "Solve all 10 questions showing full working. Submit as text or a clear photo of your workbook. Late submissions lose 10%.", points: 20 },
    { id: "as-02", arm: "SS2 Science", subject: "Chemistry", title: "Periodic Table — Objective Quiz", type: "Objective", due: "2026-06-10", state: "published", submitted: 22, total: 24, graded: 22,
      instructions: "20 multiple-choice questions on periodic trends. Auto-graded on submission.", points: 20 },
    { id: "as-03", arm: "JSS 1A", subject: "English Language", title: "Composition: My Best Holiday", type: "Theory", due: "2026-06-14", state: "draft", submitted: 0, total: 32, graded: 0,
      instructions: "Write a composition of at least 200 words about your best holiday. Pay attention to paragraphing and punctuation.", points: 15 },
    { id: "as-04", arm: "SS2 Science", subject: "Physics", title: "Newton's Laws — Lab Report", type: "Theory", due: "2026-06-08", state: "closed", submitted: 24, total: 24, graded: 24,
      instructions: "Submit your lab report from the trolley experiment. Include diagrams, observations and conclusion.", points: 25 },
  ];

  // calendar events (June 2026)
  const EVENTS = [
    { id: "ev-1", date: "2026-06-10", title: "Mid-term assessment begins", type: "Exam", time: "08:00", desc: "All arms. Normal timetable suspended for the morning." },
    { id: "ev-2", date: "2026-06-13", title: "PTA general meeting", type: "Meeting", time: "09:00", desc: "Assembly hall. All parents invited." },
    { id: "ev-3", date: "2026-06-16", title: "Inter-house sports", type: "Activity", time: "08:30", desc: "Annual inter-house athletics competition." },
    { id: "ev-4", date: "2026-06-20", title: "End of term — results published", type: "Academic", time: "12:00", desc: "Second term results released to parents." },
    { id: "ev-5", date: "2026-06-23", title: "Vacation begins", type: "Holiday", time: "13:00", desc: "Third term resumes 8 September 2026." },
    { id: "ev-6", date: "2026-06-12", title: "Founders' Day", type: "Activity", time: "10:00", desc: "Celebrating 18 years of the school." },
  ];
  const EVENT_TYPES = ["Exam", "Meeting", "Activity", "Academic", "Holiday"];

  // notifications inbox
  const NOTICES = [
    { id: "n-1", title: "Second term results coming soon", body: "Results will be published on 20 June. Ensure fees are fully settled to view them.", from: "Principal's office", time: "2h ago", type: "Academic", unread: true, channels: ["In-app", "Email"] },
    { id: "n-2", title: "PTA meeting — Friday 13 June", body: "All parents are invited to the general PTA meeting at 9:00am in the assembly hall.", from: "Admin", time: "1d ago", type: "Meeting", unread: true, channels: ["In-app", "SMS", "Email"] },
    { id: "n-3", title: "Outstanding fees reminder", body: "A gentle reminder that second term fees are due. Kindly settle the balance via the app.", from: "Bursary", time: "2d ago", type: "Finance", unread: false, channels: ["In-app", "SMS"] },
    { id: "n-4", title: "Founders' Day — 12 June", body: "Join us as we celebrate 18 years. Pupils should come in house colours.", from: "Admin", time: "3d ago", type: "Activity", unread: false, channels: ["In-app", "Email"] },
  ];

  // notification preferences: event -> channels
  const NOTIF_MATRIX = [
    { event: "Results published", inapp: true, email: true, sms: true },
    { event: "Fee reminders", inapp: true, email: true, sms: true },
    { event: "Payment receipts", inapp: true, email: true, sms: false },
    { event: "New assignment", inapp: true, email: false, sms: false },
    { event: "Attendance alerts", inapp: true, email: true, sms: false },
    { event: "School announcements", inapp: true, email: true, sms: false },
    { event: "Calendar events", inapp: true, email: false, sms: false },
  ];

  Object.assign(H, {
    DAYS, PERIODS, buildTimetable, ASSIGNMENTS, EVENTS, EVENT_TYPES, NOTICES, NOTIF_MATRIX,
  });
})();
