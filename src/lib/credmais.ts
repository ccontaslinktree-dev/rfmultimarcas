export type Customer={id:string;name:string;phone:string;phone2?:string;rating?:"Bom"|"Médio"|"Ruim";renewalNote?:string;renewalPercent?:number;archived?:boolean;cpf:string;address:string;notes:string;docs:string[]};
export type Loan={id:string;customer:string;principal:number;rate:number;first:string;issued:string;weeks:number;parts:Part[]};
export type Part={id:string;date:string;principal:number;interest:number;paid:number;paidAt?:string};
export type Movement={id:string;type:"aporte"|"retirada"|"despesa";amount:number;date:string;note:string};
export type State={customers:Customer[];loans:Loan[];movements:Movement[]};
export const empty:State={customers:[],loans:[],movements:[]};
export const money=(c:number)=> (c/100).toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
const dateFormatter=new Intl.DateTimeFormat("en-CA",{timeZone:"America/Fortaleza",year:"numeric",month:"2-digit",day:"2-digit"});
export const today=()=>{const p=dateFormatter.formatToParts(new Date());return ["year","month","day"].map(k=>p.find(x=>x.type===k)?.value).join("-");};
export const validDate=(d:string)=>/^\d{4}-\d{2}-\d{2}$/.test(d)&&Number.isFinite(Date.parse(d+"T12:00:00Z"))&&new Date(d+"T12:00:00Z").toISOString().slice(0,10)===d;
export const newId=()=>globalThis.crypto.randomUUID?.()??Array.from(globalThis.crypto.getRandomValues(new Uint8Array(16)),v=>v.toString(16).padStart(2,"0")).join("");
export const plus=(d:string,n:number)=>{const t=new Date(d+"T12:00:00Z");t.setUTCDate(t.getUTCDate()+n);return t.toISOString().slice(0,10)};
export const amount=(p:Part)=>p.principal+p.interest;
export const balance=(p:Part)=>amount(p)-p.paid;
export const split=(v:number,n:number,i:number)=>Math.floor(v/n)+(i<v%n?1:0);
export function schedule(principal:number,rate:number,weeks:number,first:string,weekly?:number):Part[]{if(!Number.isSafeInteger(principal)||principal<=0||!Number.isFinite(rate)||rate<0||!Number.isInteger(weeks)||weeks<1||weeks>104||!validDate(first)||principal<weeks)throw Error("Condições inválidas");const interest=weekly===undefined?Math.round(principal*rate/100):weekly*weeks-principal;if(interest<0||!Number.isSafeInteger(interest))throw Error("Retorno inválido");if(!Number.isSafeInteger(interest+principal))throw Error("Valor excessivo");return Array.from({length:weeks},(_,i)=>({id:newId(),date:plus(first,i*7),principal:split(principal,weeks,i),interest:split(principal+interest,weeks,i)-split(principal,weeks,i),paid:0}));}
export const receivedPrincipal=(p:Part)=>Math.min(p.principal,p.paid);
export const receivedInterest=(p:Part)=>Math.max(0,p.paid-p.principal);
export function totals(s:State,date=today()){const ps=s.loans.flatMap(l=>l.parts);const sum=(a:number[])=>a.reduce((x,y)=>x+y,0);const principal=sum(s.loans.map(l=>l.principal));const received=sum(ps.map(p=>p.paid));const interest=sum(ps.map(receivedInterest));const expenses=sum(s.movements.filter(m=>m.type==="despesa").map(m=>m.amount));return {principal,received,interest,expenses,profit:interest-expenses,expected:sum(ps.map(p=>p.interest)),outstanding:sum(ps.map(balance)),street:principal-sum(ps.map(receivedPrincipal)),overdue:sum(ps.filter(p=>p.date<date).map(balance)),cash:sum(s.movements.map(m=>m.type==="aporte"?m.amount:-m.amount))-principal+received};}
