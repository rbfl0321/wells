import registry from './registry.json';
const prefixes=['home','control','fami','social','login','signup','account','my','experience','journal','rental','device','support','notifications'];
const paths={}; const indexes={};
Object.values(registry).forEach(r=>{let i=indexes[r.module]=(indexes[r.module]||0)+1;paths[r.id]=r.id==='389:15652'?'/':`/${prefixes[r.module-1]}/${i}`;});
const reverse=Object.fromEntries(Object.entries(paths).map(([k,v])=>[v,k]));
export const routeFor=id=>paths[id]||'/';
export const screenFor=path=>reverse[path]||({'/menu':'389:13226','/login':'389:12439','/signup':'389:11494','/ai':'389:12662','/control':'389:13313','/support':'389:12869','/register':'389:11937','/rental':'389:13607','/experience':'389:13708','/my':'389:11824','/journal':'389:12315'}[path])||'389:15652';
export const loginVar='VariableID:461ea6c134164c404d1930ee4f122c69847c6dd8/1159:1';
export const initial={loggedIn:false,nickname:'초록이',deviceName:'우리 집 미니팜',registered:false,model:'Wide',vegetable:'상추',power:false,temperature:22,light:70,water:false,alerts:true,alertPrefs:[true,true,true,false],journal:'',records:[],vars:{'VariableID:198:142':true,'VariableID:198:143':true,'VariableID:203:1013':true,'VariableID:214:76':false,'VariableID:214:77':false},rentalConsent:false,terms:[false,false,false],rentalTime:'09–12시'};
export function readState(){try{const data=JSON.parse(localStorage.getItem('wells-demo-v2')||'{}');return {...initial,...data,vars:{...initial.vars,...(data.vars||{})}}}catch{return {...initial}}}
export function persist(state){try{const {terms,rentalConsent,...safe}=state;localStorage.setItem('wells-demo-v2',JSON.stringify(safe))}catch{}}
export function updateForDestination(id,s){
 const n={...s};if(['389:12348','389:11555','389:11744','468:1601'].includes(id)){n.loggedIn=true;n.vars={...n.vars,[loginVar]:true}}
 if(id==='389:12104'){n.registered=true;n.loggedIn=true}
 if(id==='468:1720')n.registered=false;
 if(id==='389:13313')n.power=false;if(['390:16288','389:13384','468:1838','468:1887','389:13432','469:1632','469:1707','389:13506'].includes(id))n.power=true;

 
 if(id==='389:14085'||id==='389:12821'){n.water=true;n.vars={...n.vars,'VariableID:214:76':true}}
 if(id==='389:14162')n.vars={...n.vars,'VariableID:214:77':true};
 return n
}
export default registry;
