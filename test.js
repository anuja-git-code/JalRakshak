const{classify}=require("./model.js");
const T=[["tap water stinks of drain","Sewage"],["family got diarrhoea, water has foul smell","Sewage"],["insects and worms coming in tap","Sewage"],["industry dumping chemical in the river","Chemical"],["oil floating on well water","Chemical"],["strange metallic taste","Chemical"],["brown cloudy water today","Muddy"],["lots of mud in bucket","Muddy"],["pipeline burst on our street","Leak"],["no supply since morning","Leak"],["pressure is very low","Leak"],["yellowish water with particles","Muddy"]];
let ok=0;for(const[t,c]of T){const r=classify(t);if(r&&r.label.startsWith(c))ok++;else console.log("missed:",t,r&&r.label)}
console.log(`${ok}/${T.length} correct`);
