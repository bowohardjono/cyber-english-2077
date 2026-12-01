/* v0.10.1 — five initial forms, independently shuffled word banks */
const CE101=(()=>{
function randomInt(n){if(!Number.isInteger(n)||n<1)throw Error('invalid range');const a=new Uint32Array(1),limit=Math.floor(4294967296/n)*n;do{crypto.getRandomValues(a)}while(a[0]>=limit);return a[0]%n}
function initialVariant(){return 1+randomInt(5)}
function seed(){const a=new Uint32Array(1);crypto.getRandomValues(a);return a[0]}
function mix(value){let x=value>>>0;return ()=>{x=(x+0x6D2B79F5)>>>0;let t=Math.imul(x^(x>>>15),1|x);t^=t+Math.imul(t^(t>>>7),61|t);return ((t^(t>>>14))>>>0)/4294967296}}
function scrambled(q,seed,index){const original=q.answers[0].trim().replace(/[.?]$/,'').split(' '),legacy=q.tokens,rev=[...original].reverse(),forbidden=[original.join(' '),rev.join(' '),legacy.join(' ')];const rand=mix((seed^Math.imul(index+1,0x9E3779B1))>>>0);let t;
for(let k=0;k<64;k++){t=[...original];for(let j=t.length-1;j>0;j--){const i=Math.floor(rand()*(j+1));[t[j],t[i]]=[t[i],t[j]]}if(!forbidden.includes(t.join(' ')))return t}
// Only necessary for extremely short or repetitive sentences.
for(let i=0;i<original.length;i++)for(let j=i+1;j<original.length;j++){t=[...original];[t[i],t[j]]=[t[j],t[i]];if(!forbidden.includes(t.join(' ')))return t}
return [...legacy]}
function task(m,v,shuffleSeed){const base=m.id.startsWith('02.')?hardwareTask(m,v):CE05.task(m,v);if(!Number.isInteger(shuffleSeed))return base;return {...base,questions:base.questions.map((q,i)=>q.kind==='order'?{...q,tokens:scrambled(q,shuffleSeed,i)}:q)}}
return {initialVariant,seed,task};
})();