export const moneyRound=n=>Math.round((n+Number.EPSILON)*100)/100;
export function nextRenewal(s,month,todayISO){
  const floor=todayISO?.startsWith(month)?todayISO:`${month}-01`;
  if(s.date>=floor)return s.date;
  const iso=d=>d.toISOString().slice(0,10);
  if(s.frequency==='weekly'){const start=new Date(`${s.date}T12:00:00Z`),end=new Date(`${floor}T12:00:00Z`);start.setUTCDate(start.getUTCDate()+Math.ceil((end-start)/86400000/7)*7);return iso(start);}
  const day=+s.date.slice(8,10),anchorMonth=+s.date.slice(5,7)-1;
  let year=+floor.slice(0,4),m=s.frequency==='annual'?anchorMonth:+floor.slice(5,7)-1;
  const make=()=>new Date(Date.UTC(year,m,Math.min(day,new Date(Date.UTC(year,m+1,0)).getUTCDate()),12));
  let d=make();if(iso(d)<floor){if(s.frequency==='annual')year++;else m++;d=make();}return iso(d);
}
export function monthlyCost(s){return moneyRound(s.frequency==='annual'?s.amount/12:s.frequency==='weekly'?s.amount*52/12:s.amount);}
export function categorySpent(plan,id){return moneyRound(plan.transactions.filter(t=>t.category===id).reduce((n,t)=>n+t.amount,0));}
export function totalsFor(state,month){const p=state.months[month]||{income:[],categories:[],transactions:[]};const sum=(rows,fn)=>moneyRound(rows.reduce((n,r)=>n+fn(r),0));const subs=state.subscriptions.filter(s=>s.active);const income=sum(p.income,i=>i.amount),essentialSubs=sum(subs.filter(s=>s.essential),monthlyCost),optionalSubs=sum(subs.filter(s=>!s.essential),monthlyCost),essentials=moneyRound(sum(p.categories.filter(c=>c.essential),c=>c.amount)+essentialSubs),wants=sum(p.categories.filter(c=>!c.essential),c=>c.amount),savings=sum(state.goals,g=>g.monthly),subscriptions=moneyRound(essentialSubs+optionalSubs),planned=moneyRound(essentials+wants+optionalSubs+savings),spent=sum(p.transactions,t=>t.amount),wantsSpent=sum(p.transactions.filter(t=>p.categories.some(c=>c.id===t.category&&!c.essential)),t=>t.amount);return {income,essentials,wants,savings,subscriptions,essentialSubs,optionalSubs,planned,free:moneyRound(income-planned),spent,wantsSpent};}
export function accountPlan(state,month,id){const a=state.accounts.find(a=>a.id===id);const p=state.months[month]||{categories:[],transfers:{}};const required=moneyRound(p.categories.filter(c=>c.account===id).reduce((n,c)=>n+c.amount,0)+state.subscriptions.filter(s=>s.active&&s.account===id).reduce((n,s)=>n+monthlyCost(s),0)+state.goals.filter(g=>g.account===id).reduce((n,g)=>n+g.monthly,0));const sent=p.transfers[id]||0;return {required,sent,toSend:moneyRound(Math.max(0,required-(a?.balance||0)-sent))};}
export function goalSaved(state,id){const goal=state.goals.find(g=>g.id===id);return moneyRound((goal?.opening||0)+Object.values(state.months).reduce((n,p)=>n+p.contributions.filter(c=>c.goal===id).reduce((s,c)=>s+c.amount,0),0));}
