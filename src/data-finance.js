/* ============================================================
   HALO SMS — Batch 3 data: finance (fee structures, invoices,
   payments ledger, discounts, approvals). Extends window.HALO.
   ============================================================ */
(function () {
  const H = window.HALO;

  const CHANNELS = ["Cash", "Transfer", "POS", "Paystack"];

  // fee structures per level × term (itemised)
  const FEE_STRUCTURES = [
    { id: "fs-pry", level: "Primary 4", term: "Second Term", items: [["Tuition", 90000], ["Development levy", 25000], ["Books & materials", 18000], ["PTA levy", 6000], ["Exam fee", 6000]] },
    { id: "fs-jss1", level: "JSS 1", term: "Second Term", items: [["Tuition", 110000], ["Development levy", 30000], ["Books & materials", 22000], ["ICT fee", 10000], ["PTA levy", 7000], ["Exam fee", 6000]] },
    { id: "fs-jss2", level: "JSS 2", term: "Second Term", items: [["Tuition", 118000], ["Development levy", 30000], ["Books & materials", 24000], ["ICT fee", 10000], ["PTA levy", 7000], ["Exam fee", 6000]] },
    { id: "fs-ss2", level: "SS 2", term: "Second Term", items: [["Tuition", 150000], ["Development levy", 35000], ["Books & materials", 28000], ["Lab fee", 12000], ["ICT fee", 9000], ["Exam fee", 6000]] },
    { id: "fs-ss3", level: "SS 3", term: "Second Term", items: [["Tuition", 160000], ["Development levy", 35000], ["Books & materials", 28000], ["Lab fee", 12000], ["WAEC reg.", 14000], ["Exam fee", 6000]] },
  ];
  function levelOf(cls) {
    if (cls.startsWith("Primary")) return "Primary 4";
    if (cls.startsWith("JSS 1")) return "JSS 1";
    if (cls.startsWith("JSS 2")) return "JSS 2";
    if (cls.startsWith("SS2") || cls.startsWith("SS 2")) return "SS 2";
    return "SS 3";
  }
  function structureFor(cls) { const lv = levelOf(cls); return FEE_STRUCTURES.find((f) => f.level === lv) || FEE_STRUCTURES[1]; }
  // build an invoice for a student: line items scaled to match their fee.total
  function invoiceFor(student) {
    const st = structureFor(student.cls);
    const baseTotal = st.items.reduce((a, i) => a + i[1], 0);
    const scale = student.fee.total / baseTotal;
    const items = st.items.map(([name, amt]) => [name, Math.round(amt * scale / 500) * 500]);
    // fix rounding to exact total
    let sum = items.reduce((a, i) => a + i[1], 0);
    items[0][1] += student.fee.total - sum;
    return { id: "INV/" + student.adm.split("/").join("-") + "/T2", student: student.id, term: "Second Term",
      items, total: student.fee.total, paid: student.fee.paid, balance: student.fee.total - student.fee.paid };
  }

  // today's payments ledger
  const TODAY_PAYMENTS = [
    { id: "pay-01", studentId: "st-142", amount: 82500, channel: "Paystack", ref: "PSK-7741920", by: "Online", time: "09:12", state: "posted" },
    { id: "pay-02", studentId: "st-151", amount: 50000, channel: "Transfer", ref: "TRF-552190", by: "Mrs. Grace Okoro", time: "09:48", state: "posted" },
    { id: "pay-03", studentId: "st-211", amount: 60000, channel: "POS", ref: "POS-119087", by: "Mrs. Grace Okoro", time: "10:22", state: "posted" },
    { id: "pay-04", studentId: "st-092", amount: 60000, channel: "Cash", ref: "CSH-0098", by: "Mrs. Grace Okoro", time: "11:05", state: "pending" },
    { id: "pay-05", studentId: "st-148", amount: 40000, channel: "Transfer", ref: "TRF-552260", by: "Mrs. Grace Okoro", time: "12:30", state: "pending" },
    { id: "pay-06", studentId: "st-090", amount: 120000, channel: "Paystack", ref: "PSK-7742001", by: "Online", time: "13:14", state: "posted" },
  ];

  const DISCOUNTS = [
    { id: "dsc-01", studentId: "st-060", type: "Percentage", value: "20%", amount: 51000, category: "Sibling discount", reason: "Two siblings enrolled this session", by: "Mrs. Grace Okoro", date: "2026-05-28" },
    { id: "dsc-02", studentId: "st-092", type: "Fixed", value: "₦30,000", amount: 30000, category: "Staff ward", reason: "Parent is a member of staff", by: "Mr. Tunde Bakare", date: "2026-05-21" },
    { id: "dsc-03", studentId: "st-151", type: "Percentage", value: "10%", amount: 19500, category: "Early payment", reason: "Full payment before resumption", by: "Mrs. Grace Okoro", date: "2026-05-10" },
  ];

  const DISCOUNT_CATEGORIES = ["Sibling discount", "Staff ward", "Scholarship", "Early payment", "Hardship / bursary", "Other"];

  Object.assign(H, {
    CHANNELS, FEE_STRUCTURES, DISCOUNTS, DISCOUNT_CATEGORIES, TODAY_PAYMENTS,
    levelOf, structureFor, invoiceFor,
    financeAgg(students) {
      let total = 0, paid = 0; (students || H.students).forEach((s) => { total += s.fee.total; paid += s.fee.paid; });
      const discounted = DISCOUNTS.reduce((a, d) => a + d.amount, 0);
      return { total, paid, outstanding: total - paid, discounted, pct: Math.round(paid / total * 100) };
    },
  });
})();
