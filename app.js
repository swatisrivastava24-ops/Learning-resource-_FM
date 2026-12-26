(() => {
  'use strict';
  const STORAGE_KEY = 'financeLearningHubProgress_v2';
  const state = loadState();
  const $ = (id) => document.getElementById(id);
  const money = (n) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 }).format(n);
  const safeNumber = (id) => Number($(id).value);
  function loadState() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { units: [], quizScore: null, quizPassed: false }; }
    catch (_) { return { units: [], quizScore: null, quizPassed: false }; }
  }
  function saveState() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {} }

  // Mobile navigation
  $('menuToggle').addEventListener('click', () => {
    const nav = $('mainNav'); const open = nav.classList.toggle('open');
    $('menuToggle').setAttribute('aria-expanded', String(open));
  });
  document.querySelectorAll('#mainNav a').forEach(a => a.addEventListener('click', () => {
    $('mainNav').classList.remove('open'); $('menuToggle').setAttribute('aria-expanded', 'false');
  }));

  // Unit completion and persistent progress
  document.querySelectorAll('.complete-btn').forEach(button => {
    const id = Number(button.dataset.unit);
    const updateButton = () => {
      const done = state.units.includes(id); button.classList.toggle('done', done);
      button.textContent = done ? '✓ Completed' : 'Mark complete';
      button.setAttribute('aria-pressed', String(done));
    };
    updateButton();
    button.addEventListener('click', () => {
      state.units = state.units.includes(id) ? state.units.filter(x => x !== id) : [...state.units, id];
      saveState(); updateButton(); updateProgress();
    });
  });

  // Calculators
  $('calcNpv').addEventListener('click', () => {
    const initial = safeNumber('npvInitial'), flow = safeNumber('npvFlow'), years = safeNumber('npvYears'), rate = safeNumber('npvRate') / 100;
    if (![initial, flow, years, rate].every(Number.isFinite) || initial < 0 || flow < 0 || years < 1 || years > 30 || rate < 0) return $('npvResult').textContent = 'Enter valid non-negative values and a project life from 1 to 30 years.';
    let pv = 0; for (let t = 1; t <= Math.floor(years); t++) pv += flow / Math.pow(1 + rate, t);
    const npv = pv - initial;
    $('npvResult').textContent = `NPV: ${money(npv)} · ${npv >= 0 ? 'Positive NPV at the stated discount rate.' : 'Negative NPV at the stated discount rate.'}`;
  });
  $('calcRoi').addEventListener('click', () => {
    const gain = safeNumber('roiGain'), cost = safeNumber('roiCost');
    if (!Number.isFinite(gain) || !Number.isFinite(cost) || gain < 0 || cost <= 0) return $('roiResult').textContent = 'Enter a non-negative gain and an investment cost greater than zero.';
    $('roiResult').textContent = `ROI: ${(gain / cost * 100).toFixed(2)}% · Net gain as a proportion of investment cost.`;
  });
  $('calcPay').addEventListener('click', () => {
    const initial = safeNumber('payInitial'), flow = safeNumber('payFlow');
    if (!Number.isFinite(initial) || !Number.isFinite(flow) || initial < 0 || flow <= 0) return $('payResult').textContent = 'Enter a non-negative investment and annual inflow greater than zero.';
    const years = initial / flow;
    $('payResult').textContent = `Payback period: ${years.toFixed(2)} years · Assumes equal annual cash inflows.`;
  });

  // Quiz with explanations and score
  const answers = { q1: 'b', q2: 'c', q3: 'a', q4: 'b', q5: 'a', q6: 'b', q7: 'c', q8: 'a', q9: 'b', q10: 'a' };
  const explanations = {
    1: 'Shareholders’ wealth maximisation is a widely used financial management objective, subject to legal and ethical responsibilities.',
    2: 'Money today can be invested to earn a return, so it is generally worth more than the same nominal amount received later.',
    3: 'NPV discounts expected future cash flows using a required rate of return and subtracts the initial investment.',
    4: 'A positive NPV means expected returns exceed the required return under the assumptions used.',
    5: 'ROI is commonly expressed as a percentage of the investment cost.',
    6: 'The payback period estimates the time needed for cash inflows to recover the initial outlay.',
    7: 'A balance sheet presents assets, liabilities and equity at a particular date.',
    8: 'The current ratio compares current assets with current liabilities and indicates short-term liquidity.',
    9: 'Net profit margin relates net profit to revenue and is a profitability measure.',
    10: 'The investment decision concerns selecting long-term assets and projects in which funds should be invested.'
  };
  function answeredCount() { return Object.keys(answers).filter(q => document.querySelector(`input[name="${q}"]:checked`)).length; }
  document.querySelectorAll('#quizForm input[type="radio"]').forEach(input => input.addEventListener('change', () => $('quizStatus').textContent = `${answeredCount()} / 10 answered`));
  function resetQuiz() {
    $('quizForm').reset(); document.querySelectorAll('.explanation').forEach(el => el.textContent = '');
    $('scorePanel').hidden = true; $('quizStatus').textContent = '0 / 10 answered';
  }
  $('quizForm').addEventListener('submit', event => {
    event.preventDefault();
    const count = answeredCount();
    if (count < 10) { $('quizStatus').textContent = `${count} / 10 answered · Please answer every question.`; return; }
    let score = 0;
    Object.entries(answers).forEach(([q, correct]) => {
      const selected = document.querySelector(`input[name="${q}"]:checked`).value;
      const n = Number(q.slice(1)); const el = document.querySelector(`[data-explain="${n}"]`);
      if (selected === correct) { score++; el.textContent = `Correct. ${explanations[n]}`; }
      else { el.textContent = `Review this concept. ${explanations[n]}`; }
    });
    state.quizScore = score; state.quizPassed = score >= 7; saveState();
    $('scoreValue').textContent = `${score} / 10`;
    $('scoreMessage').textContent = score >= 7 ? 'Well done! You have met the 70% learning threshold.' : 'Keep practising. Review the explanations and try again.';
    $('scorePanel').hidden = false; $('quizStatus').textContent = `Submitted · ${score} / 10`; updateProgress();
  });
  $('resetQuiz').addEventListener('click', resetQuiz);
  $('retryQuiz').addEventListener('click', () => { resetQuiz(); $('practice').scrollIntoView({ behavior: 'smooth' }); });

  // Case study prompt
  $('caseReveal').addEventListener('click', () => {
    $('casePrompts').hidden = !$('casePrompts').hidden;
    $('caseReveal').textContent = $('casePrompts').hidden ? 'Reveal discussion prompts' : 'Hide discussion prompts';
  });

  // Demo learning coach: prepared, transparent, non-connected responses
  const coachResponses = [
    { keys: ['npv', 'net present'], text: 'Net Present Value (NPV) tells us what a project’s future cash inflows are worth today after discounting them at the required rate of return.\n\nFormula: NPV = Present value of future cash inflows − Initial investment.\n\nExample: If the present value of inflows is ₹5,80,000 and the initial investment is ₹5,00,000, NPV = ₹80,000. A positive NPV suggests the project adds value at the chosen discount rate, based on the assumptions.' },
    { keys: ['time value', 'present value', 'future value', 'compounding'], text: 'The time value of money means that ₹1 today is generally worth more than ₹1 received in the future because today’s money can be invested and earn a return.\n\nCompounding moves money forward in time. Discounting brings future money back to today’s value.\n\nTry asking: “What is the present value of ₹1,000 received after one year at 10%?”' },
    { keys: ['profit', 'cash flow'], text: 'Profit is an accounting measure calculated using recognised revenue and expenses. Cash flow records actual cash moving into and out of a business.\n\nA credit sale may increase revenue and profit before the customer pays. That is why a profitable business can still face a cash shortage.' },
    { keys: ['current ratio', 'liquidity'], text: 'Current Ratio = Current Assets ÷ Current Liabilities.\n\nExample: Current assets of ₹4,00,000 divided by current liabilities of ₹2,00,000 gives a current ratio of 2:1.\n\nIt is a short-term liquidity indicator. Interpretation depends on the industry and the quality of current assets.' },
    { keys: ['roi', 'return on investment'], text: 'ROI = (Net Gain ÷ Cost of Investment) × 100.\n\nExample: A net gain of ₹30,000 on an investment of ₹1,50,000 gives an ROI of 20%. Always clarify the period and how net gain has been calculated when comparing investments.' },
    { keys: ['payback'], text: 'Payback Period = Initial Investment ÷ Annual Cash Inflow when annual inflows are equal.\n\nExample: ₹5,00,000 ÷ ₹1,25,000 = 4 years. The simple payback method is easy to understand but ignores the time value of money and cash flows after the payback point.' },
    { keys: ['capital budget', 'investment decision'], text: 'Capital budgeting is the process of evaluating long-term investment proposals, such as opening a new outlet or purchasing machinery. Common methods include NPV, IRR and Payback Period. Consider both financial estimates and non-financial factors such as demand, competition, location and risk.' },
    { keys: ['ratio', 'financial statement', 'balance sheet', 'profitability'], text: 'Financial statement analysis helps users understand a business’s performance and position. Common categories include liquidity ratios (short-term payment ability), profitability ratios (earning performance), solvency ratios (long-term financial risk) and activity/turnover ratios (asset utilisation).' }
  ];
  function addMessage(text, who) {
    const node = document.createElement('div'); node.className = `chat-message ${who === 'student' ? 'student-message' : 'coach-message'}`;
    node.textContent = text; $('chatBody').appendChild(node); $('chatBody').scrollTop = $('chatBody').scrollHeight;
  }
  function respondTo(question) {
    const q = question.toLowerCase(); const match = coachResponses.find(item => item.keys.some(k => q.includes(k)));
    addMessage(match ? match.text : 'That is a useful finance question. In this demonstration, I can guide you on NPV, ROI, payback period, time value of money, liquidity and financial statement analysis. Try one of the topic prompts, or discuss your question with your instructor for a course-specific explanation.', 'coach');
  }
  document.querySelectorAll('[data-prompt]').forEach(button => button.addEventListener('click', () => { const prompt = button.dataset.prompt; addMessage(prompt, 'student'); respondTo(prompt); }));
  $('chatForm').addEventListener('submit', event => { event.preventDefault(); const input = $('chatInput'); const value = input.value.trim(); if (!value) return; addMessage(value, 'student'); respondTo(value); input.value = ''; });

  // Progress, local persistence and certificate eligibility
  function updateProgress() {
    const unitDone = state.units.length; const quizDone = state.quizPassed; const milestones = unitDone + (quizDone ? 1 : 0); const percent = Math.round(milestones / 5 * 100);
    $('unitCount').textContent = `${unitDone} of 4 completed`; $('unitProgressBar').style.width = `${unitDone / 4 * 100}%`;
    $('progressPercent').textContent = `${percent}%`; $('progressRing').style.background = `conic-gradient(var(--green) ${percent * 3.6}deg, #e6ecef 0deg)`;
    $('overallProgressBar').style.width = `${percent}%`; $('progressDetail').textContent = `${milestones} of 5 milestones completed${state.quizScore !== null ? ` · Latest quiz: ${state.quizScore}/10` : ''}`;
    $('progressHeadline').textContent = percent === 100 ? 'Congratulations! Learning pathway completed.' : unitDone === 0 ? 'Your learning journey starts here.' : 'Good progress. Keep going!';
    $('progressText').textContent = percent === 100 ? 'You have completed all four units and achieved at least 70% in the knowledge check. You can now generate your completion certificate.' : 'Complete all four units and score at least 70% in the knowledge check to unlock your completion summary.';
    $('certificateBtn').disabled = !(unitDone === 4 && quizDone);
  }
  $('certificateBtn').addEventListener('click', () => {
    const name = $('studentName').value.trim(); if (!name) { $('studentName').focus(); $('studentName').setCustomValidity('Please enter your full name.'); $('studentName').reportValidity(); $('studentName').setCustomValidity(''); return; }
    $('certificateName').textContent = name; $('certificateDate').textContent = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date());
    $('certificatePreview').hidden = false; $('certificatePreview').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  $('printCertificate').addEventListener('click', () => window.print());
  updateProgress();
})();
