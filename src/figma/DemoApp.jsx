import React,{useEffect,useLayoutEffect,useMemo,useRef,useState,lazy,Suspense} from 'react';
import {useLocation,useNavigate} from 'react-router-dom';
import registry,{routeFor,screenFor,readState,persist,initial,loginVar,updateForDestination} from './flow';
import actions from './actions.json';
import {fields,authForms,termsFrames} from './fields';
import Prototype3D from '../Prototype3D';
import {InteractiveControls,controlIds,lightIds,temperatureIds} from './InteractiveControls';
import {ChatComposer,chatIds,replyFor} from './ChatComposer';
import FooterActions from './FooterActions';
import {CropProvider,preloadCrop} from './CropExperience';
const modules=import.meta.glob('./section-*.tsx');
const screensCache={};
function getScreen(id){if(!screensCache[id]){const f=registry[id];const load=modules[`./section-${String(f.module).padStart(2,'0')}.tsx`];screensCache[id]=lazy(()=>load().then(q=>({default:q.screens[id]})))}return screensCache[id]}
const px=(x)=>Math.round(x*100)/100;
const isEmail=v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v||'');
const actionLabel=a=>{let n=a.name||'이동';if(n==='‹'||n==='Frame'&&a.bounds?.[1]<100)return '이전 화면';return n.replace(/회원가입 \/ Primary button/g,'다음').replace(/컴포넌트 이동 /g,'').replace(/Frame \d+/g,'다음 화면')};
const base=import.meta.env.BASE_URL;
const fieldKeys=(id)=>new Set((fields[id]||[]).filter(f=>f.key!=='question').map(f=>f.key));
const isLogin=id=>['389:12439','389:12361','389:12400','468:1617'].includes(id);
const isSignup=id=>['389:11569','389:11601','389:12617'].includes(id);
const isRental=id=>['389:13675','468:1482'].includes(id);
const isSocial=id=>['389:11645','389:11673','468:1529','468:1559'].includes(id);
const isRecord=id=>['389:12265','389:12291','389:14128','389:14145'].includes(id);
const primaryId='389:15652';
function controlLabel(a,id){let n=actionLabel(a);if(n==='Frame'||n==='다음 화면'||n==='다음'){const dest=a.interactions.flatMap(x=>x.actions).find(x=>x.type==='NAVIGATE_TO')?.destinationId;return registry[dest]?.name?.replace(/\s*\[모바일\]/,'').replace(/^\(\d+\)\s*/,'')||'다음'}return n}
function overlap(a,b){if(!a||!b)return 0;let [x,y,w,h]=a;return Math.max(0,Math.min(x+w,b.x+b.w)-Math.max(x,b.x))*Math.max(0,Math.min(y+h,b.y+b.h)-Math.max(y,b.y))}
function InputLayer({id,draft,setDraft,submit}){return <div className="wf-input-layer">{(fields[id]||[]).filter(f=>f.key!=='question').map(f=>{const value=draft[f.key]??f.sample??'';const props={className:'wf-field'+(f.type==='textarea'?' wf-textarea':''),style:{left:f.x,top:f.y,width:f.w,height:f.h},value,onChange:e=>setDraft(o=>({...o,[f.key]:e.target.value})),placeholder:f.label,'aria-label':f.label,autoComplete:'off',onKeyDown:e=>{if(e.key==='Enter'&&f.type!=='textarea'){e.preventDefault();submit?.()}}};return f.type==='textarea'?<textarea key={f.key} {...props} maxLength={200}/>:<input key={f.key} {...props} inputMode={f.type==='number'?'numeric':f.type==='tel'?'tel':undefined} type={f.type==='number'?'text':f.type} maxLength={f.type==='number'?6:120} spellCheck={false}/>})}</div>}
function Check({x,y,size=20,label,checked,onChange}){return <button type="button" className={'wf-check '+(checked?'checked':'')} style={{left:x,top:y,width:size,height:size}} aria-label={label} role="checkbox" aria-checked={checked} onClick={onChange}>{checked?'✓':''}</button>}
function LocalForms({id,state,commit,draft,setDraft,send}){const terms=state.terms||[false,false,false];const all=terms.every(Boolean);const tY=isSocial(id)?431:510;const tx=isSocial(id)?45:49;return <>
<InputLayer id={id} draft={draft} setDraft={setDraft} submit={send}/>
{termsFrames.has(id)&&<>{[all,...terms].map((c,i)=><Check key={i} x={tx} y={tY+i*30+1} size={17} label={['전체 동의','이용약관 동의','개인정보 수집 및 이용 동의','소식 및 혜택 알림'][i]} checked={c} onChange={()=>commit(s=>({...s,terms:i===0?[!all,!all,!all]:s.terms.map((v,j)=>j===i-1?!v:v)}))}/>)}<button className="wf-hotspot" style={{left:tx+262,top:tY+30,width:38,height:25}} aria-label="이용약관 보기" onClick={()=>send('389:12172')}/><button className="wf-hotspot" style={{left:tx+262,top:tY+60,width:38,height:25}} aria-label="개인정보처리방침 보기" onClick={()=>send('389:12190')}/></>}
{isRental(id)&&<><Check x={24} y={663} size={22} label="상담 개인정보 제공 동의" checked={state.rentalConsent} onChange={()=>commit(s=>({...s,rentalConsent:!s.rentalConsent}))}/>{['Wide','Slim'].map((m,i)=><button key={m} className={'wf-choice '+(state.model===m?'selected':'')} style={{left:24+i*177,top:189,width:165,height:48}} onClick={()=>commit(s=>({...s,model:m}))} aria-pressed={state.model===m}>{m} · {m==='Wide'?'12':'6'}구</button>)}{['09–12시','12–15시','15–18시'].map((t,i)=><button key={t} className={'wf-choice '+(state.rentalTime===t?'selected':'')} style={{left:24+i*117,top:490,width:108,height:44}} onClick={()=>commit(s=>({...s,rentalTime:t}))} aria-pressed={state.rentalTime===t}>{t}</button>)}</>}
</>}
function InlineFarmModel(){
 const el=useRef(null);const [active,setActive]=useState(false);
 useEffect(()=>{const obs=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){setActive(true);obs.disconnect()}},{rootMargin:'280px'});if(el.current)obs.observe(el.current);return()=>obs.disconnect()},[]);
 return <div className="wf-inline-model" ref={el}>{active&&<Prototype3D inline/>}</div>
}
function DemoApp(){
 const loc=useLocation(),nav=useNavigate(),id=screenFor(loc.pathname),frame=registry[id];const Visual=getScreen(id);
 const [state,setState]=useState(readState),stateRef=useRef(state),[draft,setDraft]=useState({}),draftRef=useRef(draft),[scale,setScale]=useState(1),[toast,setToast]=useState(''),[photoOpen,setPhotoOpen]=useState(false),[modelOpen,setModelOpen]=useState(false),[photo,setPhoto]=useState(''),[photoTarget,setPhotoTarget]=useState(''),[day,setDay]=useState(12),[recordFilter,setRecordFilter]=useState('all'),[backBounds,setBackBounds]=useState(null),[chatHistory,setChatHistory]=useState([]);
 const content=useRef(null),photoRef=useRef(null),scrollMemory=useRef({}),prev=useRef(id),toastTimer=useRef(null);
 stateRef.current=state;draftRef.current=draft;
 useEffect(()=>{preloadCrop(state.vegetable)},[state.vegetable]);
 const commit=fn=>{const next=typeof fn==='function'?fn(stateRef.current):fn;stateRef.current=next;setState(next);persist(next)};
 function notify(t){setToast(t);clearTimeout(toastTimer.current);toastTimer.current=setTimeout(()=>setToast(''),2600)}
 function go(to,replace=false){if(!registry[to]){notify('준비된 화면이 없어요.');return}scrollMemory.current[id]=window.scrollY;commit(s=>updateForDestination(to,s));nav(routeFor(to),{replace});}
 function back(){if(window.history.length>1&&window.history.state?.idx>0)nav(-1);else if(id!==primaryId)go(primaryId)}
 useLayoutEffect(()=>{const resize=()=>setScale(Math.min(window.innerWidth/390,1.12));resize();window.addEventListener('resize',resize);return()=>window.removeEventListener('resize',resize)},[]);
 useLayoutEffect(()=>{window.scrollTo({top:id===primaryId?(scrollMemory.current[primaryId]||0):0,behavior:'instant'});prev.current=id},[id]);
 useEffect(()=>{const h=e=>commit(s=>({...s,model:e.detail}));window.addEventListener('wf-product',h);return()=>window.removeEventListener('wf-product',h)},[]);
 function checkCondition(c,s){if(!c)return true;const v=c.value;if(c.type==='EXPRESSION'){const args=v.expressionArguments?.map(a=>checkCondition(a,s))||[];if(v.expressionFunction==='AND')return args.every(Boolean);if(v.expressionFunction==='OR')return args.some(Boolean);if(v.expressionFunction==='NOT')return !args[0];return false}return v?.id===loginVar?s.loggedIn:typeof v==='boolean'?v:!!s.vars[v?.id]}
 function resolveActions(seq,s){let destination=null,next={...s};let scroll=null,goback=false;for(const a of seq){if(a.type==='SET_VARIABLE'){const value=a.variableValue?.value;next.vars={...next.vars,[a.variableId]:value};if(a.variableId===loginVar)next.loggedIn=!!value}else if(a.type==='NAVIGATE_TO'){destination=a.destinationId}else if(a.type==='GO_BACK'){goback=true}else if(a.type==='SCROLL_TO'){scroll=a.destinationId}else if(a.type==='CONDITIONAL'){const condition=a.conditionalBlocks?.find(b=>checkCondition(b.condition,next));if(condition){const sub=resolveActions(condition.actions,next);next=sub.next;destination=sub.destination||destination;scroll=sub.scroll||scroll;goback=sub.goback||goback}}}return {next,destination,scroll,goback}}
 function saveRecord(){const data=draftRef.current;const item={plant:data.crop||stateRef.current.vegetable||'상추',text:data.record||data.journal||'오늘의 재배를 기록했어요.',date:new Date().toISOString().slice(0,10)};commit(s=>({...s,records:[item,...s.records].slice(0,30),journal:data.journal??s.journal}));}
 function restartMain(){window.location.replace(new URL(base,window.location.origin).href)}
 function doAction(a,kind='ON_CLICK'){if(a.id==='394:2258'||(id==='389:12869'&&a.id==='389:12871')){restartMain();return}const i=a.interactions.find(q=>q.trigger.type===kind)||a.interactions.find(q=>q.trigger.type==='ON_CLICK');if(!i)return;const st=stateRef.current,d=draftRef.current;const n=a.name;const label=controlLabel(a,id);
 if(isLogin(id)&&n.includes('로그인하기')){const email=d.email??(id==='468:1617'?'minifarm@example.com':'');const pw=d.password??(id==='468:1617'?'demo1234':'');if(!isEmail(email)){go('389:12361');return}if(pw.length<8){go('389:12400');return}commit(s=>({...s,loggedIn:true,vars:{...s.vars,[loginVar]:true}}));setDraft(x=>({...x,password:''}));go('389:12348');return}
 if(isSignup(id)&&n.includes('인증번호 받기')){const em=d.email??(id==='389:11601'?'green@example.com':'');if(!isEmail(em)||!(d.nickname??(id==='389:11601'?'초록이':''))||(d.password??(id==='389:11601'?'demo1234':'')).length<8||!st.terms[0]||!st.terms[1]){notify('닉네임·이메일·8자리 이상 비밀번호와 필수 약관을 확인해 주세요.');return}if(em.toLowerCase()==='fail@example.com'){go('389:12591');return}if(em.toLowerCase()==='minifarm@example.com'){go('389:12617');return}commit(s=>({...s,nickname:d.nickname||'초록이'}));setDraft(o=>({...o,code:'',password:''}));go('389:11543');return}
 if(['389:11543','469:1782','389:12604','389:12141'].includes(id)&&/인증하고 가입하기|인증하기|다시 인증하기|이메일 변경/.test(n)){if((d.code||'')!=='123456'){notify('체험 인증번호는 123456이에요.');if(id!=='389:12141')go('389:12604');return}if(id==='389:12141'){go('389:12162');return}go('389:11555');return}
 if(['389:11543','469:1782','389:12604','389:12141'].includes(id)&&n.includes('다시 받기')){notify('시연용 인증번호: 123456 (실제 메일 발송 없음)')}
 if(isSocial(id)&&/동의하고/.test(n)){if(!st.terms[0]||!st.terms[1]){notify('필수 약관에 동의해 주세요.');return}commit(s=>({...s,nickname:d.nickname||'초록이'}));go(id.startsWith('389')?'389:11744':'468:1601');return}
 if(isRental(id)&&n.includes('상담 신청하기')){if(!(d.contactName??(id==='468:1482'?'초록이':'')).trim()||!(d.phone??(id==='468:1482'?'010-0000-0000':'')).trim()||!st.rentalConsent){notify('이름·연락처·필수 동의를 확인해 주세요.');return}clearTimeout(toastTimer.current);setToast('');go('468:1518');return}
 if(isRental(id)&&(/Wide|Slim|09–|12–|15–/.test(n)||n.includes('개인정보 제공 동의'))){return}
 if(id==='389:11881'&&/Primary button|저장|완료/.test(n))commit(s=>({...s,nickname:d.nickname||s.nickname}));
 if(id==='389:11937'&&/Primary button|다음/.test(n)){commit(s=>({...s,deviceName:d.deviceName||'우리 집 미니팜'}))}
 if(id==='389:12061'&&/Primary button/.test(n)){if(!d.wifi)notify('연결 과정은 체험용으로 진행해요.')}
 if(id==='468:1659'&&n.includes('비밀번호 변경하기')){if((d.newPassword||'').length<8||d.newPassword!==d.confirmPassword){notify('새 비밀번호 8자 이상 및 일치 여부를 확인해 주세요.');return}go('470:5019');return}
 if(id==='468:1791'&&n.includes('문의 접수하기')){if(!d.inquiryTitle||!d.inquiry){notify('문의 제목과 내용을 입력해 주세요.');return}setDraft(s=>({...s,inquiryTitle:'',inquiry:''}));}
 if(['389:12673','389:12704'].includes(id)&&/Group 21/.test(n)){submit();return}
 if(isRecord(id)&&/사진|Photo Upload/.test(n)){setPhotoTarget(id.startsWith('389:141')?'389:14145':'389:12291');setPhotoOpen(true);return}
 if(isRecord(id)&&/텍스트 입력/.test(n))return;
 if(['394:2574','394:2591'].includes(a.id)&&!(d.journal??(id==='389:12232'?'작은 잎이 보여서 신기했다.':''))){notify('오늘의 한 줄 일기를 입력해 주세요.');return}
 const target=resolveActions(i.actions,st);if(target.destination){if(id==='389:13804'&&target.destination==='389:12265')setDraft(d=>({...d,crop:st.vegetable}));
 if(['468:1816','389:14162'].includes(target.destination)&&(isRecord(id)||['389:12315','389:12232'].includes(id)))saveRecord();if(target.destination==='389:13226'&&target.next.loggedIn)target.destination='389:13269';if(target.destination==='389:12315'&&st.journal){}commit(s=>({...target.next,records:stateRef.current.records,journal:stateRef.current.journal}));go(target.destination);return}
 commit(target.next);if(target.goback){back();return}if(target.scroll){let el=content.current?.querySelector(`[data-node-id="${target.scroll}"]`);el?.scrollIntoView({behavior:'smooth',block:'start'});return}
 }
 function sendChat(){const q=(draftRef.current.question||'').trim();if(!q){if(id==='389:12673')go('389:12704');return}setChatHistory(h=>[...h,{role:'user',text:q},{role:'assistant',text:replyFor(q,stateRef.current)}]);setDraft(d=>({...d,question:''}));}
 function submit(){if(chatIds.has(id)){sendChat();return}const candidate=(actions[id]||[]).find(a=>/로그인하기|인증번호 받기|인증하고 가입|상담 신청하기|문의 접수하기|비밀번호 변경하기|Primary button/.test(a.name));if(candidate)doAction(candidate)}
 useEffect(()=>{let timers=[];for(const a of actions[id]||[])for(const i of a.interactions)if(i.trigger.type==='AFTER_DELAY')timers.push(setTimeout(()=>doAction(a,'AFTER_DELAY'),Math.max(250,(i.trigger.delay??i.trigger.timeout??1)*1000)));return()=>timers.forEach(clearTimeout)},[id]);
 useEffect(()=>{if(id==='389:11543'||id==='469:1782'||id==='389:12141')notify('시연 인증번호는 123456이에요. 실제 메일은 발송되지 않아요.')},[id]);
 const hot=useMemo(()=>{let nodes=(actions[id]||[]).filter(a=>a.bounds&&a.bounds[2]>0&&a.bounds[3]>0&&a.interactions.some(i=>['ON_CLICK','ON_DRAG'].includes(i.trigger.type)));
 // Visible editable inputs and options receive their own native control, not Figma's prefilled-state shortcut.
 nodes=nodes.filter(a=>!(fields[id]||[]).some(f=>overlap(a.bounds,f)>Math.min(f.w*f.h,a.bounds[2]*a.bounds[3])*.65&&/입력|이메일$|비밀번호$|회원가입 \/ Input|대화 속 입력|한 줄 기록/.test(a.name)));
 if(isRental(id))nodes=nodes.filter(a=>!/Wide|Slim|09–|12–|15–|개인정보 제공 동의/.test(a.name));
 if(id===primaryId)nodes=nodes.filter(a=>!['529:2407','389:15848','389:15849'].includes(a.id));
 if(controlIds.has(id))nodes=nodes.filter(a=>!(/전원 스위치|Device power row|컴포넌트 이동 Control label|알림 받기/.test(a.name)||a.id==='529:2852'||(temperatureIds.has(id)&&/Adjustment|^\+$/.test(a.name))||(lightIds.has(id)&&/회전 핸들|^0%$|^100%$/.test(a.name))));
 return nodes.sort((a,b)=>b.bounds[2]*b.bounds[3]-a.bounds[2]*a.bounds[3])},[id]);
 useEffect(()=>{setBackBounds(null);if(id===primaryId)return;const el=content.current;if(!el)return;function inspect(){const root=el.getBoundingClientRect();const controls=[...el.querySelectorAll('a,button,p,[data-name*="Chevron left" i]')];for(const x of controls){const r=x.getBoundingClientRect(),cx=(r.left+r.width/2-root.left)/scale,cy=(r.top+r.height/2-root.top)/scale;const isArrow=/^[‹←〈❮<]$/.test(x.textContent.trim())||/chevron left/i.test(x.dataset.name||'');if(!isArrow||cx<0||cx>80||cy<0||cy>120||!r.width||!r.height)continue;const exists=hot.some(a=>{const [ax,ay,aw,ah]=a.bounds;return cx>=ax-3&&cx<=ax+aw+3&&cy>=ay-3&&cy<=ay+ah+3});if(!exists)setBackBounds({left:Math.max(0,cx-22),top:Math.max(0,cy-22),width:44,height:44});return}};inspect();const observer=new MutationObserver(inspect);observer.observe(el,{childList:true,subtree:true});return()=>observer.disconnect()},[id,scale,hot]);
 useEffect(()=>{let obs=null,interval=null;const refresh=()=>{const el=content.current;if(!el)return;for(const x of el.querySelectorAll('[data-node-id] button,[data-node-id] a,button[data-node-id],a[data-node-id]')){if(!x.dataset.nativeAction&&!x.classList.contains('wf-hotspot'))x.tabIndex=-1}

 if(temperatureIds.has(id)){const n=el.querySelector('[data-node-id$="394:1041"]');if(n)n.textContent=String(state.temperature)}
 if(lightIds.has(id)){const n=el.querySelector('[data-node-id$="394:1096"]'),t=el.querySelector('[data-node-id$="394:1098"]');if(n)n.textContent=String(state.light);if(t)t.textContent='식물 성장 LED · '+(state.light>0?'켜짐':'꺼짐')}
 if(id===primaryId){const name=el.querySelector('[data-node-id="529:2412"]');if(name)name.textContent=state.loggedIn?`${state.nickname}님, 반가워요!`:'내 미니팜을 시작해요';const status=el.querySelector('[data-node-id="389:14584"]');if(status)status.textContent=state.registered?'연동 중':'등록 전';const feature=el.querySelector('[data-node-id="510:145"]');if(feature&&!obs){obs=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){feature.classList.add('wf-revealed');obs.disconnect()}},{threshold:.12});obs.observe(feature)}}
 if(id==='389:13977'){for(const x of el.querySelectorAll('p'))if(x.childElementCount===0&&x.textContent.startsWith('오늘 ·'))x.textContent=state.vars?.['VariableID:198:144']||'오늘 · 새로운 알림 2';}
 if(state.nickname!=='초록이'&&id!=='389:15652')for(const x of el.querySelectorAll('p'))if(x.childElementCount===0&&/초록이/.test(x.textContent))x.textContent=x.textContent.replaceAll('초록이',state.nickname);
 if((id==='389:12291'||id==='389:14145')&&photo){const upload=[...el.querySelectorAll('[data-name]')].find(x=>/Photo Upload|사진 첨부/.test(x.getAttribute('data-name')));const im=upload?.querySelector('img');if(im)im.src=photo;}
 if(id==='389:11768'&&state.records.length){const t=el.querySelector('[data-node-id="529:2706"]');if(t)t.textContent='나의 기록 '+state.records.length+'개 · 최근 '+state.records[0].plant;} 
 if(id==='389:11961'&&state.records.length){const r=state.records[0],n=el.querySelector('[data-node-id="389:12006"] p'),t=el.querySelector('[data-node-id="389:12007"]');if(n)n.textContent=r.plant;if(t)t.textContent=r.date;}
 if(id==='469:1840'&&state.records.length){const r=state.records[0],n=el.querySelector('[data-node-id="I469:1848;394:2605"]'),t=el.querySelector('[data-node-id="I469:1849;394:2647"]'),c=el.querySelector('[data-node-id="I469:1849;394:2648"]');if(n)n.textContent=r.plant;if(t){t.textContent=r.text;t.style.lineHeight='1.45';t.style.overflowWrap='anywhere'}if(c)c.textContent=r.text.length+' / 200';}
 if(id===primaryId){const t=el.querySelector('[data-node-id="389:14523"]');if(t)t.style.visibility=state.vegetable==='상추'?'visible':'hidden'}
 };refresh();interval=setInterval(refresh,450);return()=>{clearInterval(interval);obs?.disconnect()}},[id,state.nickname,state.registered,state.loggedIn,photo,state.records.length,state.vegetable,state.vars,state.temperature,state.light]);
 const pointer=useRef(null);
 const modalSelect=useRef(null);
 function selectPhoto(file){if(!file)return;if(!file.type.startsWith('image/')){notify('이미지 파일을 선택해 주세요.');return}const reader=new FileReader();reader.onload=()=>{setPhoto(String(reader.result));setPhotoOpen(false);go(photoTarget)};reader.readAsDataURL(file)}
 const mainVeg=['상추','루콜라','청경채','적소렐','케일'];
 const supplemental=id===primaryId?[
 {x:25,y:3509,w:65,h:69,label:'전원 조작 체험',fn:()=>go(state.power?'390:16288':'389:13313')},
 {x:93,y:3509,w:65,h:69,label:'스마트 제어 모드',fn:()=>go('389:13384')},
 {x:158,y:3509,w:65,h:69,label:'조명 조작 체험',fn:()=>go('389:13432')},
 {x:224,y:3509,w:65,h:69,label:'급수 조작 체험',fn:()=>go('389:13506')},
 {x:289,y:3509,w:65,h:69,label:'스마트 제어 열기',fn:()=>go('389:13313')},

 ]:id==='389:13991'?[{x:40,y:280,w:314,h:32,label:'물 보충 방법 보기',fn:()=>go('389:14055')}]:id==='468:1659'?[{x:24,y:555,w:342,h:52,label:'비밀번호 변경하기',fn:()=>{const d=draftRef.current;if((d.newPassword||'').length<8||d.newPassword!==d.confirmPassword){notify('새 비밀번호 8자 이상 및 일치 여부를 확인해 주세요.');return}go('470:5019')}}]:id==='389:12439'?[{x:24,y:668,w:342,h:28,label:'회원가입하기',fn:()=>go('389:11494')}]:[];
 return <div className="wf-shell">
 {authForms.has(id)&&<p className="wf-auth-note">체험용 정보만 입력해 주세요. 실제 계정·이메일과 연동하지 않아요.</p>}
 <main aria-label={frame.name} className="wf-view" style={{width:390*scale}}><div className="wf-canvas" data-view={id} style={{width:390,height:frame.h,zoom:scale}}><div ref={content} className="wf-design" style={{width:390,height:frame.h}} aria-label={frame.name}><Suspense fallback={<p className="wf-loading">화면을 준비하고 있어요.</p>}><CropProvider crop={state.vegetable}><Visual/></CropProvider></Suspense></div>
 <nav className="wf-action-layer" aria-label="화면 동작">{hot.map((a,j)=>{let [x,y,w,h]=a.bounds;if(x<85&&y<110&&w<44&&(/‹|뒤로|이전 화면|메뉴로 돌아가기|Chevron left/i.test(a.name))){x=Math.max(0,x+w/2-22);y=Math.max(0,y+h/2-22);w=44;h=44}const drag=a.interactions.some(i=>i.trigger.type==='ON_DRAG');return <button className="wf-hotspot" key={a.id+'-'+j} data-action-id={a.id} aria-label={registry[id]?.module===9?controlLabel(a,id).replaceAll("상추",state.vegetable):controlLabel(a,id)} title={registry[id]?.module===9?controlLabel(a,id).replaceAll("상추",state.vegetable):controlLabel(a,id)} style={{left:px(x),top:px(y),width:px(w),height:px(h)}} onPointerDown={drag?e=>pointer.current={x:e.clientX,y:e.clientY}:undefined} onPointerUp={drag?e=>{if(pointer.current&&Math.hypot(e.clientX-pointer.current.x,e.clientY-pointer.current.y)>10){pointer.current=null;doAction(a,'ON_DRAG')}}:undefined} onClick={()=>doAction(a,drag?'ON_DRAG':'ON_CLICK')}/>})}{supplemental.map((a,i)=><button key={i} className="wf-hotspot" aria-label={a.label} style={{left:a.x,top:a.y,width:a.w,height:a.h}} onClick={a.fn}/>)}</nav>
 {['389:12022','469:1799'].includes(id)&&<>{[268.25,318.75,369.25,499.25].map((y,i)=><button key={i} role='switch' aria-label={['물 보충 알림','수확 시기 알림','기기 연결 알림','새로운 소식과 이벤트'][i]} aria-checked={(state.alertPrefs||[true,true,true,false])[i]} className={'wf-switch '+((state.alertPrefs||[true,true,true,false])[i]?'enabled':'')} style={{left:304,top:y}} onClick={()=>{let prefs=(state.alertPrefs||[true,true,true,false]).map((x,j)=>j===i?!x:x);commit(s=>({...s,alertPrefs:prefs,alerts:prefs.some(Boolean)}));}}><span/></button>)}<button className='wf-hotspot' aria-label='알림 설정 저장' style={{left:24,top:689.5,width:342,height:48,zIndex:28}} onClick={()=>go((state.alertPrefs||[true,true,true,false]).some(Boolean)?'389:13977':'389:14169')}/></>}
 {id===primaryId&&<><InlineFarmModel/><div className="wf-veg-scroll" onScroll={e=>{const v=content.current?.querySelector('[data-node-id="389:14514"]');if(v)v.scrollLeft=e.currentTarget.scrollLeft}} style={{left:0,top:3823,width:390,height:186}} aria-label="재배할 채소 선택">{mainVeg.map((v,i)=><button key={v} aria-pressed={state.vegetable===v} aria-label={v+' 선택'} onClick={()=>{preloadCrop(v);commit(s=>({...s,vegetable:v}));}} style={{left:i*110,width:110,height:186}} className={state.vegetable===v?'sel':''}></button>)}</div></>}
 {id===primaryId&&<FooterActions go={go}/>}
 <InteractiveControls id={id} state={state} commit={commit} go={go}/>
 <ChatComposer id={id} frame={frame} value={draft.question||''} onChange={question=>setDraft(d=>({...d,question}))} onSend={sendChat} history={chatHistory} go={go}/>
 {['389:13226','389:13269'].includes(id)&&<button className="wf-back-fallback" style={{left:318,top:28,width:44,height:44}} aria-label="메뉴 닫기" onClick={()=>go(primaryId)}/>}
 {backBounds&&<button className="wf-back-fallback" style={backBounds} aria-label="뒤로가기" onClick={back}/>}
 <LocalForms id={id} state={state} commit={commit} draft={draft} setDraft={setDraft} send={to=>to?go(to):submit()}/>
 {isRental(id)&&<p className="wf-rental-validation" role="status" aria-live="polite">{toast}</p>}
 {['389:12315','389:12232'].includes(id)&&<div className="wf-journal-day" style={{top:216,left:24,width:342,height:51}} aria-label="재배 일차 선택">{[10,11,12,13,14].map(d=><button key={d} className={d===day?'active':''} onClick={()=>{setDay(d);notify(d===12?'12일차 일지':'다른 일차의 별도 기록은 아직 없어요.')}}>{d}일차</button>)}</div>}

 </div></main>
 {id===primaryId&&<button className="wf-floating-fami" aria-label="팜이와 상담하기" onClick={()=>go("389:12662")} style={{right:`max(14px, calc((100vw - ${390*scale}px) / 2 + 14px))`}}><img alt="팜이" src={base+"design/assets/fami.webp"}/><span aria-hidden="true">⌃</span></button>}
 {id===primaryId&&<aside className="wf-fixed-farm" aria-label="내 미니팜 바로가기" style={{width:390*scale}}>
  <button className="wf-farm-account" onClick={()=>go(state.loggedIn?'389:11824':'389:12439')} aria-label="내 미니팜"><span className="wf-farm-avatar" aria-hidden="true"/><span className="wf-farm-copy">{state.loggedIn?state.nickname+'님, 반가워요!':'내 미니팜을 시작해요'}<strong>내 미니팜 <span aria-hidden="true">›</span><span className="wf-farm-status">{state.registered?'연동 중':'등록 전'}</span></strong></span></button>
  <div className="wf-farm-actions">{[['전원','f81b0b1decbdc807.svg',state.power?'390:16288':'389:13313'],['급수','d4d44adbba941d32.svg','389:13506'],['조명','600550a9b7fca53a.svg','389:13432'],['스마트 제어','0000c676ed5a75f0.svg','389:13384']].map(([label,asset,target])=><button key={label} aria-label={label+' 제어'} onClick={()=>go(state.loggedIn?target:'389:12439')}><img alt="" src={base+'wells-figma/'+asset}/></button>)}</div>
 </aside>}
 <input ref={photoRef} hidden type="file" accept="image/*" onChange={e=>selectPhoto(e.target.files?.[0])}/>
 {photoOpen&&<div className="wf-modal" role="dialog" aria-modal="true" aria-label="사진 선택"><div><h2>재배 사진 추가</h2><button onClick={()=>photoRef.current.click()}>내 사진 선택</button><button onClick={()=>{setPhoto('');setPhotoOpen(false);go(photoTarget)}}>예시 사진으로 체험</button><button onClick={()=>setPhotoOpen(false)}>취소</button></div></div>}
 {modelOpen&&<div className="wf-modal wf-model-modal" role="dialog" aria-modal="true" aria-label="3D 구조 분해 체험"><div><header><h2>제품 구조 3D 체험</h2><button onClick={()=>setModelOpen(false)} aria-label="닫기">×</button></header><Prototype3D/></div></div>}
 {toast&&!isRental(id)&&<div className="wf-toast" role="status">{toast}</div>}
 </div>
}
export default DemoApp;
