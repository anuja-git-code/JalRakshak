// Multinomial Naive Bayes, trained in the browser on hand-written examples
const DATA={
"Sewage contamination":["water smells like sewage","dirty water with foul smell from drain","gutter water mixing in tap","black stinking water from pipeline near drain","people have diarrhoea after drinking tap water","worms in drinking water","toilet waste smell in water","vomiting and stomach pain in our lane due to water","sewer line broken next to water pipe"],
"Chemical pollution":["water has chemical smell","factory releasing waste into river","oily layer on water","water is blue green colour near industry","bitter metallic taste in borewell water","dead fish in the lake","foam on river from factory discharge","skin rash and itching from chemical water","petrol smell in well water"],
"Muddy water":["muddy brown water from tap","water is cloudy and turbid","sand particles in water","yellow water after rain","soil and dirt settling in bucket","rusty reddish water","water looks brown since monsoon","hazy water with sediment"],
"Leak or shortage":["pipe burst and water wasting on road","no water supply since three days","very low pressure in taps","leaking pipeline on main road","tanker not coming water shortage","water tank overflowing wasting water","supply stopped in our area","broken valve leaking continuously","no water in our society"]};
const STOP=new Set("a an the is are in on of from our my to and with since after has have it at near water due like be we very".split(" "));
const words=t=>(t.toLowerCase().match(/[a-z]+/g)||[]).filter(w=>!STOP.has(w)).map(w=>w.length>3?w.replace(/(ing|s)$/,""):w);
const M={},V=new Set();
for(const[c,ex]of Object.entries(DATA)){const n={};let t=0;for(const e of ex)for(const w of words(e)){n[w]=(n[w]||0)+1;t++;V.add(w)}M[c]={n,t}}
function classify(text){
 const k=words(text).filter(w=>V.has(w));if(!k.length)return null;
 const s=Object.entries(M).map(([c,m])=>[c,k.reduce((a,w)=>a+Math.log(((m.n[w]||0)+1)/(m.t+V.size)),0)]);
 const max=Math.max(...s.map(x=>x[1])),sum=s.reduce((a,x)=>a+Math.exp(x[1]-max),0);
 s.sort((a,b)=>b[1]-a[1]);return{label:s[0][0],conf:Math.round(100/sum),keys:[...new Set(k)]}}
if(typeof module!="undefined")module.exports={classify};
