const stages=[
["Recruit","Line Manager, HR, Recruiter",["A Line Manager requests a new position.","HR approves or rejects the request.","The Recruiter publishes the vacancy, receives applications, shortlists and arranges interviews.","The Recruiter prepares the offer."],"Only approved vacancies can be published."],
["Onboard","HR, manager, new employee, Asset Officer",["The candidate accepts an approved offer.","HR converts the candidate into an employee.","StaffHub creates the profile and onboarding checklist.","Each person completes their assigned tasks."],"Conversion happens only after an accepted, approved offer."],
["Records","HR, Employee",["HR creates and maintains staff profiles.","Employees update permitted contact details."],"Legal name and bank detail changes need HR approval."],
["Attendance","Employee, Line Manager",["Employees sign in, then check in and check out.","Managers review team attendance.","Employees request a correction after a mistake."],"Corrections are approved by the Line Manager."],
["Leave","Employee, Line Manager, HR",["Employee submits dates and a reason.","The Line Manager reviews the request.","HR also approves when the organisation’s rules require it."],"Approved leave feeds into payroll."],
["Payroll","Payroll Officer, approver",["Prepare monthly pay from salary, approved leave and the locked attendance summary.","Check deductions.","The authorised approver approves payroll.","Payslips are released."],"Payslips are released only after approval."],
["Assets","Asset Officer, Employee",["The Asset Officer records items and assigns them.","Employees acknowledge receipt.","Returns, damage and loss are recorded."],"Every issued item needs an acknowledgement."],
["Performance","Line Manager",["Managers review their team’s performance."],"Managers see only their own team."],
["Offboard","HR, employee",["HR opens the exit process.","The employee returns property and completes handover and clearance.","The account is deactivated after the last working day."],"Access ends after the last working day."]];
const roles=[["System Administrator","Creates accounts, assigns roles, manages settings."],["HR Manager","Staff records, policies, recruitment approvals, leave, exits and reports."],["Recruiter","Publishes vacancies, receives applications, arranges interviews, prepares offers."],["Line Manager","Requests staff, approves leave and attendance corrections, reviews performance."],["Payroll Officer","Prepares payroll, checks deductions, produces payslips and payment reports."],["Asset Officer","Records company property, issues it and records returns."],["Employee","Views own information, checks in and out, requests leave, views payslips and assets."],["Job Applicant","Views jobs and applies without a StaffHub account.",1]];
const jobs=[["Accountant","Finance","Kampala · Full time"],["Field Officer","Operations","Gulu · Full time"],["Customer Care Agent","Customer Service","Kampala · Full time"],["IT Support Technician","ICT","Kampala · Contract"],["HR Assistant","Human Resources","Entebbe · Full time"]];
const $=id=>document.getElementById(id);
const sb=$("stagebox"),st=$("stages");
function show(i){[...st.children].forEach((b,k)=>b.setAttribute("aria-selected",k===i));const s=stages[i];
sb.innerHTML=`<div><h3>${s[0]}</h3><p class="lead" style="margin-top:6px">${s[1]}</p><ol>${s[2].map(x=>`<li>${x}</li>`).join("")}</ol></div><div class="rule"><b>Rule</b>${s[3]}</div>`}
stages.forEach((s,i)=>{const b=document.createElement("button");b.role="tab";b.textContent=`${i+1}. ${s[0]}`;b.onclick=()=>show(i);st.appendChild(b)});show(0);
$("roleGrid").innerHTML=roles.map(r=>`<div class="role${r[2]?" pub":""}"><h3>${r[0]}</h3><p>${r[1]}</p></div>`).join("");
const sel=$("j");
function list(){const q=$("q").value.toLowerCase();const m=jobs.filter(j=>j.join(" ").toLowerCase().includes(q));
$("jobList").innerHTML=m.length?m.map(j=>`<div class="job"><div><h3>${j[0]}</h3><p>${j[1]} · ${j[2]}</p></div><button class="btn alt" data-j="${j[0]}">Apply</button></div>`).join(""):'<p class="lead">No jobs match your search. Try a shorter word.</p>'}
jobs.forEach(j=>sel.add(new Option(j[0],j[0])));list();$("q").oninput=list;
$("jobList").onclick=e=>{const j=e.target.dataset.j;if(j){sel.value=j;$("applyTitle").textContent="Apply: "+j;$("n").focus()}};
$("form").onsubmit=e=>{e.preventDefault();const o=$("ok");o.hidden=false;o.textContent=`Thank you, ${$("n").value}. Your application for ${sel.value} is received. The Recruiter will contact you at ${$("e").value}.`;e.target.reset()};
const tf=new Intl.DateTimeFormat("en-GB",{timeZone:"Africa/Kampala",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false});
const df=new Intl.DateTimeFormat("en-GB",{timeZone:"Africa/Kampala",weekday:"long",day:"numeric",month:"long",year:"numeric"});
const tm=()=>{const d=new Date();$("time").textContent=tf.format(d);$("date").textContent=df.format(d)};tm();setInterval(tm,1000);
let state=0;
$("chk").onclick=()=>{const t=tf.format(new Date()).slice(0,5);
if(state===0){$("in").textContent=t;$("out").textContent="--";$("chk").textContent="Check out";$("st").textContent="You checked in at "+t+".";state=1}
else{$("out").textContent=t;$("chk").textContent="Check in";$("st").textContent="You checked out at "+t+". Made a mistake? Request a correction.";state=0}};
$("signin").onclick=()=>$("dlg").showModal();
