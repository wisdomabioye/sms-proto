/* ============================================================
   HALO SMS — Batch 2 data: academic structure, assessment,
   score/result data. Extends window.HALO.
   ============================================================ */
(function () {
  const H = window.HALO;

  // ---------- academic structure ----------
  const STRUCTURE = {
    session: "2025/2026", activeTerm: "Second Term",
    terms: ["First Term", "Second Term", "Third Term"],
    departments: ["Science", "Arts", "Commercial"],
    levels: [
      { id: "pry4", name: "Primary 4", section: "Primary", arms: ["Primary 4"], dept: false },
      { id: "jss1", name: "JSS 1", section: "Junior Secondary", arms: ["JSS 1A", "JSS 1B"], dept: false },
      { id: "jss2", name: "JSS 2", section: "Junior Secondary", arms: ["JSS 2A", "JSS 2B"], dept: false },
      { id: "ss2", name: "SS 2", section: "Senior Secondary", arms: ["SS2 Science", "SS2 Arts"], dept: true },
      { id: "ss3", name: "SS 3", section: "Senior Secondary", arms: ["SS3 Science", "SS3 Arts"], dept: true },
    ],
  };

  const JUNIOR_SUBJECTS = ["Mathematics","English Language","Basic Science","Civic Education","Social Studies","Computer Studies","Agricultural Science","C.R.S.","Cultural & Creative Arts","Business Studies"];
  const SCIENCE_SUBJECTS = ["English Language","Mathematics","Physics","Chemistry","Biology","Further Mathematics","Geography","Agricultural Science","Civic Education"];
  const ARTS_SUBJECTS = ["English Language","Mathematics","Literature","Government","Economics","C.R.S.","History","Geography","Civic Education"];
  function subjectsForArm(arm) {
    if (arm.includes("Science")) return SCIENCE_SUBJECTS;
    if (arm.includes("Arts")) return ARTS_SUBJECTS;
    return JUNIOR_SUBJECTS;
  }

  // ---------- assessment config ----------
  const ASSESSMENT = {
    components: [ { id: "ca1", name: "CA 1", max: 20 }, { id: "ca2", name: "CA 2", max: 20 }, { id: "exam", name: "Exam", max: 60 } ],
    ranking: true,
    promotionThreshold: 45, // cumulative % to be promoted
    gradeBands: [
      { grade: "A1", min: 75, remark: "Excellent" }, { grade: "B2", min: 70, remark: "Very good" },
      { grade: "B3", min: 65, remark: "Good" }, { grade: "C4", min: 60, remark: "Credit" },
      { grade: "C5", min: 55, remark: "Credit" }, { grade: "C6", min: 50, remark: "Credit" },
      { grade: "D7", min: 45, remark: "Pass" }, { grade: "E8", min: 40, remark: "Pass" },
      { grade: "F9", min: 0, remark: "Fail" },
    ],
    affectiveItems: ["Punctuality", "Neatness", "Politeness", "Honesty", "Attentiveness", "Leadership", "Cooperation"],
    psychomotorItems: ["Handwriting", "Sports", "Drawing & Painting", "Music", "Handling Tools", "Public Speaking"],
  };
  function gradeFor(total, bands) { const b = (bands || ASSESSMENT.gradeBands).find((x) => total >= x.min); return b || { grade: "F9", remark: "Fail" }; }

  // ---------- score generation for a given arm × subject ----------
  // deterministic pseudo-random per student+subject
  function seeded(str) { let s = 0; for (let i = 0; i < str.length; i++) s = (s * 31 + str.charCodeAt(i)) % 100000; return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }
  function rosterForArm(arm, students) { return (students || H.students).filter((s) => s.cls === arm); }

  // arm overview: subjects × status. Some arms draft, some published, some incomplete.
  const ARM_STATE = {
    "JSS 1A": { state: "draft", teacher: "Mrs. Ngozi Eze" },
    "JSS 2B": { state: "draft", teacher: "Mrs. Funke Adeyinka" },
    "SS2 Science": { state: "published", teacher: "Mr. Sani Bello" },
    "SS3 Arts": { state: "published", teacher: "Mr. Adewale Okonkwo" },
    "Primary 4": { state: "none", teacher: "Mrs. Folake Adebayo" },
  };

  function armSubjectStatus(arm, students) {
    const subs = subjectsForArm(arm);
    const total = rosterForArm(arm, students).length || 1;
    const armState = (ARM_STATE[arm] || { state: "draft" }).state;
    const rnd = seeded(arm);
    return subs.map((name, i) => {
      let entered, state;
      if (armState === "none") { entered = 0; state = "empty"; }
      else if (armState === "published") { entered = total; state = "published"; }
      else { // draft: most entered, one or two incomplete
        const miss = i === 2 ? Math.ceil(total * 0.3) : (rnd() < 0.2 ? 1 : 0);
        entered = total - miss; state = miss > 0 ? "incomplete" : "entered";
      }
      return { name, entered, total, state };
    });
  }

  Object.assign(H, {
    STRUCTURE, ASSESSMENT, gradeFor, subjectsForArm, rosterForArm, armSubjectStatus, seeded, ARM_STATE,
    armState: (arm) => (ARM_STATE[arm] || { state: "draft" }).state,
  });
})();
