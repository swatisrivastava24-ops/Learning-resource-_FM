const lessons = {
  intro: {
    title: "Introduction to Financial Management",
    html: `<p><b>Meaning:</b> Financial management is the planning, organising, directing and controlling of financial activities such as procurement and utilisation of funds.</p>
    <h4>Three important financial decisions</h4><ul><li><b>Investment decision:</b> Where should the business invest its funds?</li><li><b>Financing decision:</b> Should funds come from equity, debt or retained earnings?</li><li><b>Dividend decision:</b> How much profit should be distributed and how much retained?</li></ul>
    <p><b>Example:</b> A Lucknow-based food business deciding whether to open a second outlet is making an investment decision. It must also decide how to finance the outlet.</p>
    <p><b>Think:</b> Can a profitable business still face a cash shortage? Explain why.</p>`
  },
  tvm: {
    title: "Time Value of Money",
    html: `<p><b>Core idea:</b> A rupee today is generally worth more than a rupee received in the future because today's money can be invested to earn a return.</p>
    <p><b>Future Value:</b> FV = PV × (1 + r)<sup>n</sup></p><p><b>Present Value:</b> PV = FV ÷ (1 + r)<sup>n</sup></p>
    <p><b>Example:</b> If ₹10,000 is invested for one year at 10%, its future value is ₹11,000.</p>
    <p><b>Think:</b> Would you prefer ₹50,000 today or ₹50,000 after two years? What information would help you decide?</p>`
  },
  capital: {
    title: "Capital Budgeting",
    html: `<p><b>Meaning:</b> Capital budgeting evaluates long-term investment proposals such as buying machinery, opening a branch or launching a new product.</p>
    <ul><li><b>NPV:</b> Present value of expected cash inflows minus initial investment.</li><li><b>IRR:</b> Discount rate at which NPV becomes zero.</li><li><b>Payback period:</b> Time required to recover the initial investment from cash inflows.</li></ul>
    <p><b>Decision rule:</b> Under the standard NPV rule, accept an independent project if NPV is positive, subject to risk, resource and strategic considerations.</p>
    <p><b>Think:</b> Why might a company reject a project with a positive NPV?</p>`
  },
  ratios: {
    title: "Financial Statement Analysis",
    html: `<p>Financial ratios help interpret relationships in financial statements. Ratios should be compared across time, with competitors and against industry context.</p>
    <ul><li><b>Current ratio:</b> Current assets ÷ Current liabilities.</li><li><b>Net profit margin:</b> Net profit ÷ Revenue × 100.</li><li><b>Inventory turnover:</b> Cost of goods sold ÷ Average inventory.</li></ul>
    <p><b>Example:</b> Current assets of ₹4,00,000 and current liabilities of ₹2,00,000 give a current ratio of 2:1.</p>
    <p><b>Think:</b> Is a higher current ratio always better? Consider idle resources and the quality of current assets.</p>`
  }
};
document.querySelectorAll("[data-unit]").forEach(btn => btn.addEventListener("click", () => {
  const lesson = lessons[btn.dataset.unit];
  document.getElementById("lessonTitle").textContent = lesson.title;
  document.getElementById("lessonBody").innerHTML = lesson.html;
  const panel = document.getElementById("lessonPanel");
  panel.hidden = false;
  panel.scrollIntoView({behavior:"smooth", block:"nearest"});
}));
document.getElementById("closeLesson").addEventListener("click", () => document.getElementById("lessonPanel").hidden = true);

const money = n => new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:2}).format(n);
document.getElementById("calcNpv").addEventListener("click", () => {
  const initial = Number(document.getElementById("investment").value);
  const flow = Number(document.getElementById("cashflow").value);
  const years = Number(document.getElementById("years").value);
  const rate = Number(document.getElementById("rate").value);
  const out = document.getElementById("npvResult");
  if (![initial,flow,years,rate].every(Number.isFinite) || initial < 0 || flow < 0 || years < 1 || years > 40 || rate < 0 || rate > 100) { out.textContent = "Please enter valid non-negative values. Project life must be 1–40 years."; return; }
  let pv = 0;
  for(let t=1;t<=years;t++) pv += flow / Math.pow(1 + rate/100,t);
  const npv = pv - initial;
  out.innerHTML = `NPV: ${money(npv)}<br><span style="font-weight:500">${npv >= 0 ? "Positive NPV: the project meets the required return under these assumptions." : "Negative NPV: the project does not meet the required return under these assumptions."}</span>`;
});
document.getElementById("calcRoi").addEventListener("click", () => {
  const gain = Number(document.getElementById("gain").value), cost = Number(document.getElementById("cost").value);
  const out = document.getElementById("roiResult");
  if (!Number.isFinite(gain) || !Number.isFinite(cost) || cost <= 0) { out.textContent = "Enter a valid net gain and a cost greater than zero."; return; }
  out.textContent = `ROI: ${(gain/cost*100).toFixed(2)}%`;
});
document.getElementById("calcPayback").addEventListener("click", () => {
  const initial = Number(document.getElementById("pbInvestment").value), flow = Number(document.getElementById("pbCashflow").value);
  const out = document.getElementById("paybackResult");
  if (!Number.isFinite(initial) || !Number.isFinite(flow) || initial < 0 || flow <= 0) { out.textContent = "Enter a non-negative investment and a cash inflow greater than zero."; return; }
  out.textContent = `Payback period: ${(initial/flow).toFixed(2)} years (assuming equal annual inflows).`;
});

const quiz = [
 ["The primary objective traditionally associated with financial management is:",["Maximising sales volume","Wealth maximisation","Minimising all expenditure","Increasing employee numbers"],1,"Wealth maximisation focuses on creating value for owners over time."],
 ["Which is an investment decision?",["Choosing a debt-equity mix","Deciding the dividend payout","Purchasing a new production machine","Selecting a bank account"],2,"Purchasing a long-term asset is a capital investment decision."],
 ["The time value of money suggests that:",["Money has the same value at all times","A rupee today can be worth more than a rupee later","Inflation never affects money","Future cash flows need no evaluation"],1,"Money available today can potentially earn a return before a future date."],
 ["NPV is calculated as:",["Initial cost minus sales","PV of inflows minus initial investment","Profit divided by sales","Cash inflow multiplied by project life"],1,"NPV compares discounted cash inflows with the initial outlay."],
 ["If NPV is positive, the standard decision rule for an independent project is to:",["Reject it automatically","Accept it, subject to relevant constraints","Ignore the discount rate","Assume there is no risk"],1,"A positive NPV indicates value creation at the selected required return, under the model assumptions."],
 ["IRR is the discount rate at which:",["NPV equals zero","Payback equals one year","Profit margin is 100%","Sales equal fixed assets"],0,"IRR is the rate that makes the present value of inflows equal the initial investment."],
 ["The current ratio is:",["Current liabilities ÷ current assets","Current assets ÷ current liabilities","Net profit ÷ sales","Sales ÷ inventory"],1,"The current ratio compares current assets with current liabilities."],
 ["ROI is commonly expressed as:",["A percentage return relative to investment cost","A number of operating days","A ratio of current assets to liabilities","A measure of employee productivity"],0,"ROI expresses net gain relative to the cost of investment, usually as a percentage."],
 ["Which item is a financing decision?",["Opening a new factory","Choosing between debt and equity","Setting a product price","Selecting inventory levels"],1,"A financing decision determines the sources and mix of funds."],
 ["A limitation of the simple payback method is that it:",["Always discounts cash flows","Ignores cash flows after the payback point","Cannot use annual cash flows","Measures profitability directly"],1,"Traditional payback does not consider cash flows received after the initial investment is recovered."]
];
const qWrap = document.getElementById("questions");
quiz.forEach((q,i)=>{
  const div=document.createElement("div"); div.className="question";
  const h=document.createElement("h3"); h.textContent=`${i+1}. ${q[0]}`; div.appendChild(h);
  q[1].forEach((opt,j)=>{
    const label=document.createElement("label"), input=document.createElement("input");
    input.type="radio";input.name=`q${i}`;input.value=j;
    input.addEventListener("change",updateProgress);
    label.append(input,document.createTextNode(opt));div.appendChild(label);
  });
  qWrap.appendChild(div);
});
function updateProgress(){const n=quiz.filter((q,i)=>document.querySelector(`input[name="q${i}"]:checked`)).length;document.getElementById("progressText").textContent=`${n} of ${quiz.length} answered`;document.getElementById("progressBar").style.width=`${n/quiz.length*100}%`;}
document.getElementById("quizForm").addEventListener("submit",e=>{
  e.preventDefault();let score=0;
  quiz.forEach((q,i)=>{
    const chosen=document.querySelector(`input[name="q${i}"]:checked`);
    const old=document.getElementById(`fb${i}`);if(old)old.remove();
    const feedback=document.createElement("p");feedback.id=`fb${i}`;feedback.className="feedback";
    if(chosen && Number(chosen.value)===q[2]){score++;feedback.classList.add("correct");feedback.textContent="Correct. "+q[3];}
    else{feedback.classList.add("incorrect");feedback.textContent="Review: "+q[3];}
    qWrap.children[i].appendChild(feedback);
  });
  document.getElementById("quizResult").textContent=`Your score: ${score}/${quiz.length} (${Math.round(score/quiz.length*100)}%). Review the explanations and retry to strengthen your understanding.`;
});

document.getElementById("showGuidance").addEventListener("click",()=>{
  const el=document.getElementById("caseGuidance");el.hidden=!el.hidden;
  document.getElementById("showGuidance").textContent=el.hidden?"Reveal discussion prompts":"Hide discussion prompts";
});

const coachReplies = [
  {keys:["npv","net present"],answer:"Net Present Value (NPV) is the present value of expected future cash inflows minus the initial investment. It recognises that money received in the future is worth less than money today. A positive NPV means the project is expected to earn more than the required return, based on the assumptions used."},
  {keys:["time value","tvm"],answer:"The time value of money means money available now can be invested and may earn a return. Therefore, ₹1,000 today is generally worth more than ₹1,000 received in the future. Interest rates, time and risk affect the comparison."},
  {keys:["profit","cash flow"],answer:"Profit is an accounting measure calculated using recognised revenues and expenses. Cash flow tracks actual cash entering and leaving the business. A business can report profit but still face a cash shortage if customers have not paid or cash is tied up in inventory."},
  {keys:["irr"],answer:"Internal Rate of Return (IRR) is the discount rate at which a project's NPV becomes zero. It is often compared with the required rate of return. Be careful: unusual cash-flow patterns can produce multiple IRRs or misleading rankings."},
  {keys:["payback"],answer:"The payback period estimates how long it takes to recover the initial investment from cash inflows. The simple method is easy to understand but ignores the time value of money and cash flows after the payback point."},
  {keys:["ratio","current"],answer:"Financial ratios summarise relationships in financial statements. For example, the current ratio is current assets divided by current liabilities. Interpret ratios with trends, industry benchmarks and the quality of the underlying figures."}
];
function answerCoach(text){
  const q=text.toLowerCase();
  const match=coachReplies.find(r=>r.keys.some(k=>q.includes(k)));
  return match?match.answer:"A useful way to approach this question is to define the finance concept, identify the relevant figures or assumptions, apply the appropriate method, and interpret the result in the business context. Try asking about NPV, IRR, payback, the time value of money, financial ratios, or profit versus cash flow. This is a prepared demo response, not a live generative-AI answer.";
}
function sendCoach(q){
  if(!q.trim())return;
  const reply=document.getElementById("coachReply");
  reply.hidden=false;reply.textContent=answerCoach(q);
}
document.getElementById("coachForm").addEventListener("submit",e=>{e.preventDefault();const input=document.getElementById("coachQuestion");sendCoach(input.value);input.value="";});
document.querySelectorAll("[data-prompt]").forEach(b=>b.addEventListener("click",()=>sendCoach(b.dataset.prompt)));
document.getElementById("menuBtn").addEventListener("click",()=>document.querySelector(".topbar nav").classList.toggle("open"));
document.querySelectorAll(".topbar nav a").forEach(a=>a.addEventListener("click",()=>document.querySelector(".topbar nav").classList.remove("open")));
