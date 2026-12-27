import React from 'react';
export const lightIds=new Set(['389:13432','469:1632','469:1707']);
export const temperatureIds=new Set(['389:13384','468:1838','468:1887']);
export const controlIds=new Set(['389:13313','390:16288',...lightIds,...temperatureIds,'389:13506','389:13991','389:14085']);
const point=(deg,r=131)=>[171+r*Math.cos(deg*Math.PI/180),139+r*Math.sin(deg*Math.PI/180)];
const arc=(start,end,r=131)=>{const a=point(start,r),b=point(end,r);return `M ${a.join(' ')} A ${r} ${r} 0 ${end-start>180?1:0} 1 ${b.join(' ')}`};
function Toggle({label,on,change,x,y,w=60,h=34}){return <button type="button" role="switch" aria-label={label} aria-checked={on} onClick={change} className={'wf-control-switch '+(on?'on':'')} style={{left:x,top:y,width:w,height:h,'--thumb':(h-8)+'px'}}><span/></button>}
function LightDial({value,onChange}){
 const val=Math.max(0,Math.min(100,Number(value)||0)),end=135+270*val/100;
 const setFromPointer=e=>{const box=e.currentTarget.getBoundingClientRect(),x=(e.clientX-box.left)*342/box.width-171,y=(e.clientY-box.top)*310/box.height-139;let angle=(Math.atan2(y,x)*180/Math.PI+360)%360;let d=(angle-135+360)%360;if(d>270)d=d<315?270:0;onChange(Math.round(d/270*100))};
 return <div className="wf-light-control" style={{left:24,top:214,width:342,height:310}}>
 <svg className="wf-light-art" viewBox="0 0 342 310" aria-hidden="true">
  {Array.from({length:31},(_,i)=>{const d=135+270*i/30,a=point(d,i%5===0?140:145),b=point(d,148);return <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={i/30*100<=val?'#288d48':'#c9d6cc'} strokeWidth={i%5===0?1.6:1}/>})}
  <path d={arc(135,405)} stroke="#dbe8de" strokeWidth="2" fill="none"/>
  {val>0&&<path d={arc(135,end)} stroke="#288d48" strokeWidth="2" fill="none" strokeLinecap="round"/>}
  <circle cx={point(end)[0]} cy={point(end)[1]} r="7" stroke="#fff" strokeWidth="3" fill="#288d48"/>
 </svg>
 <div role="slider" aria-label="조명 밝기" aria-valuemin={0} aria-valuemax={100} aria-valuenow={val} aria-valuetext={val+'%'} tabIndex={0} className="wf-light-touch" onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);setFromPointer(e)}} onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))setFromPointer(e)}} onKeyDown={e=>{let n=val;if(['ArrowLeft','ArrowDown'].includes(e.key))n-=1;else if(['ArrowRight','ArrowUp'].includes(e.key))n+=1;else if(e.key==='Home')n=0;else if(e.key==='End')n=100;else return;e.preventDefault();onChange(Math.max(0,Math.min(100,n)))}}/>
 <button className="wf-dial-end" style={{left:43,top:241}} aria-label="밝기 0%" onClick={()=>onChange(0)}>0%</button><button className="wf-dial-end" style={{left:251,top:241}} aria-label="밝기 100%" onClick={()=>onChange(100)}>100%</button>
 </div>
}
export function InteractiveControls({id,state,commit,go}){
 if(!controlIds.has(id))return null;
 const power=id!=='389:13313',water=['389:13506','389:13991','389:14085'].includes(id);
 const toggle=()=>{commit(s=>({...s,power:!power}));go(power?'389:13313':'390:16288')};
 const setTemp=v=>commit(s=>({...s,temperature:Math.max(16,Math.min(30,Math.round(v)))}));
 const setLight=v=>commit(s=>({...s,light:Math.max(0,Math.min(100,Math.round(v))),power:true}));
 return <>
  <Toggle label="기기 전원" on={power} change={toggle} x={286} y={id==='389:13991'?673:580}/>
  {water&&<Toggle label="물 보충 알림 받기" on={(state.alertPrefs||[true,true,true,false])[0]} change={()=>commit(s=>{const prefs=[...(s.alertPrefs||[true,true,true,false])];prefs[0]=!prefs[0];return {...s,alertPrefs:prefs,alerts:prefs.some(Boolean)}})} x={197} y={178} w={36} h={21}/>}
  {lightIds.has(id)&&<LightDial value={state.light} onChange={setLight}/>}
  {temperatureIds.has(id)&&<div className="wf-temp-control">
    <button aria-label="온도 낮추기" onClick={()=>setTemp(state.temperature-1)}>−</button>
    <input aria-label="목표 온도" type="range" min="16" max="30" value={state.temperature} onChange={e=>setTemp(Number(e.target.value))} step="1" />
    <button aria-label="온도 높이기" onClick={()=>setTemp(state.temperature+1)}>+</button>
   </div>}
 </>
}
