/* ============================================================
   HALO SMS — Batch 5 data: integrations, feature modules,
   audit log, backups, branding. Extends window.HALO.
   ============================================================ */
(function () {
  const H = window.HALO;

  const INTEGRATIONS = [
    { id: "paystack", name: "Paystack", category: "Payments", desc: "Accept card, transfer & USSD fee payments online.", connected: true, fields: ["Public key", "Secret key"], status: "Live", account: "Bright Future Academy" },
    { id: "zeptomail", name: "ZeptoMail", category: "Email", desc: "Transactional email — receipts, results, invites.", connected: true, fields: ["API token", "From address"], status: "Live", account: "noreply@brightfuture.edu.ng" },
    { id: "termii", name: "Termii", category: "SMS", desc: "SMS alerts for fees, results and announcements.", connected: false, fields: ["API key", "Sender ID"], status: "Not connected" },
    { id: "openrouter", name: "OpenRouter (AI)", category: "AI", desc: "Powers assignment drafts and remark suggestions.", connected: true, fields: ["API key", "Model"], status: "Live", account: "anthropic/claude" },
    { id: "push", name: "Web Push", category: "Notifications", desc: "Browser push for parents and staff.", connected: false, fields: ["VAPID public", "VAPID private"], status: "Not connected" },
    { id: "gdrive", name: "Google Drive", category: "Backups", desc: "Off-site automatic backup destination.", connected: true, fields: ["Service account"], status: "Live", account: "backups@bf-school" },
  ];

  const MODULES = [
    { id: "results", name: "Results & report sheets", desc: "Score entry, grade bands, publishing.", on: true, core: true },
    { id: "finance", name: "Finance & fees", desc: "Invoices, payments, discounts, reports.", on: true, core: true },
    { id: "attendance", name: "Attendance", desc: "Daily registers and summaries.", on: true, core: false },
    { id: "timetable", name: "Timetable", desc: "Weekly period scheduling.", on: true, core: false },
    { id: "assignments", name: "Assignments", desc: "Create, submit and grade work (with AI).", on: true, core: false },
    { id: "calendar", name: "Calendar & events", desc: "Term events, exams and holidays.", on: true, core: false },
    { id: "ai", name: "AI assistance", desc: "Draft assignments and remark suggestions.", on: true, core: false },
    { id: "parent_pay", name: "Online parent payments", desc: "Let parents pay fees in-app via Paystack.", on: true, core: false },
    { id: "sms", name: "SMS notifications", desc: "Requires an SMS integration.", on: false, core: false, blocked: "Connect Termii first" },
  ];

  const AUDIT = [
    { id: "a1", actor: "Mr. Adewale Okonkwo", role: "Principal", action: "Published results", target: "SS2 Science · Second Term", cat: "Results", time: "2026-06-09 13:42", ip: "102.89.x.x" },
    { id: "a2", actor: "Mrs. Grace Okoro", role: "Bursar", action: "Recorded payment", target: "₦82,500 · Adebayo Chidinma", cat: "Finance", time: "2026-06-09 13:14", ip: "102.89.x.x" },
    { id: "a3", actor: "Mr. Sani Bello", role: "Subject teacher", action: "Entered scores", target: "JSS 1A · Mathematics", cat: "Results", time: "2026-06-09 12:51", ip: "197.210.x.x" },
    { id: "a4", actor: "Mrs. Grace Okoro", role: "Bursar", action: "Applied discount", target: "20% · Nwankwo Chinedu", cat: "Finance", time: "2026-06-09 11:30", ip: "102.89.x.x" },
    { id: "a5", actor: "Mrs. Folake Adebayo", role: "Admin", action: "Edited student", target: "Okeke Emeka · JSS 1A", cat: "People", time: "2026-06-09 10:08", ip: "105.112.x.x" },
    { id: "a6", actor: "System", role: "System", action: "Nightly backup completed", target: "Google Drive · 248 MB", cat: "System", time: "2026-06-09 02:00", ip: "—" },
    { id: "a7", actor: "Mr. Tunde Bakare", role: "Admin", action: "Reset password", target: "Halima Yusuf", cat: "Security", time: "2026-06-08 16:22", ip: "102.89.x.x" },
    { id: "a8", actor: "Mr. Adewale Okonkwo", role: "Principal", action: "Sent announcement", target: "All parents · PTA meeting", cat: "Comms", time: "2026-06-08 09:15", ip: "102.89.x.x" },
  ];
  const AUDIT_CATS = ["All", "Results", "Finance", "People", "Security", "System", "Comms"];

  const BACKUPS = [
    { id: "b1", when: "2026-06-09 02:00", size: "248 MB", type: "Automatic", dest: "Google Drive", status: "ok" },
    { id: "b2", when: "2026-06-08 02:00", size: "247 MB", type: "Automatic", dest: "Google Drive", status: "ok" },
    { id: "b3", when: "2026-06-07 14:30", size: "246 MB", type: "Manual", dest: "Download", status: "ok" },
    { id: "b4", when: "2026-06-07 02:00", size: "246 MB", type: "Automatic", dest: "Google Drive", status: "ok" },
    { id: "b5", when: "2026-06-06 02:00", size: "245 MB", type: "Automatic", dest: "Google Drive", status: "failed" },
  ];

  Object.assign(H, { INTEGRATIONS, MODULES, AUDIT, AUDIT_CATS, BACKUPS });
})();
