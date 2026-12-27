import React,{useEffect,useRef} from 'react';
export const chatIds=new Set(['389:12673','389:12704','389:12742','389:12786','389:12821','476:1726','476:1845']);
export const shortChatIds=new Set(['389:12673','389:12704','476:1726','476:1845']);
export function replyFor(q,state){
 if(/물|급수|수분|물통/.test(q))return '물통 잔량은 스마트 제어의 급수 탭에서 확인할 수 있어요. 물이 부족하면 전원을 끄고 물통을 분리해 표시선까지 채워 주세요.';
 if(/조명|빛|led|밝기/i.test(q))return '조명 탭에서 식물 성장 LED의 밝기를 조절할 수 있어요. 현재 체험에서 설정한 밝기는 '+state.light+'%예요.';
 if(/온도|더워|추워/.test(q))return '온도 탭에서 목표 온도를 확인하고 조절해 보세요. 현재 체험 설정은 '+state.temperature+'°C예요.';
 if(/수확|자라|키우|모종|재배|상추|청경채|케일/.test(q))return '모종을 장착하고 물과 빛을 확인해 주세요. 새잎의 변화를 성장 일지에 기록하고, 수확할 때는 사진을 남겨보세요.';
 if(/안녕|반가워|고마워|감사|좋아/.test(q))return '반가워요! 작은 정원을 돌보는 이야기를 함께 나눠요. 궁금한 점이 있다면 편하게 물어봐 주세요.';
 if(/기기|연결|등록|wifi|wi-fi/i.test(q))return '내 미니팜에서 기기를 등록하고 Wi-Fi 연결 상태를 확인할 수 있어요. 스마트 제어에서 온도와 조명, 급수 상태를 살펴보세요.';
 return '이야기해 줘서 고마워요. 팜이의 체험 상담에서는 재배, 물 보충, 온도, 조명과 기기 관리에 대해 안내할 수 있어요. 무엇이 궁금한가요?';
}
export function ChatComposer({id,frame,value,onChange,onSend,history,go}){
 const log=useRef(null);useEffect(()=>{if(log.current)log.current.scrollTop=log.current.scrollHeight},[history]);
 if(!chatIds.has(id))return null;
 const short=shortChatIds.has(id), y=frame.h-73;
 return <>
  {short&&<div className="wf-chat-cover" style={{top:408,height:frame.h-408}}/>}
  {!!history.length&&<div className="wf-chat-history" ref={log} role="log" aria-label="팜이와 나눈 대화" style={{top:86,height:y-110}}>{history.map((m,i)=><div key={i} className={'wf-chat-msg '+m.role}>{m.text}</div>)}</div>}
  {short&&!history.length&&<button type="button" className="wf-chat-register" style={{top:y-32}} onClick={()=>go('389:11937')}>미니팜이 등록되어 있으신가요? <u>등록하기</u></button>}
  <form className="wf-chat-composer" style={{top:y}} onSubmit={e=>{e.preventDefault();onSend()}}>
   <input aria-label="팜이에게 묻기" value={value} onChange={e=>onChange(e.target.value)} placeholder="팜이에게 묻기" maxLength={300} autoComplete="off"/>
   <button type="submit" aria-label="메시지 전송"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 19V5M5.5 11.5 12 5l6.5 6.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg></button>
  </form>
 </>
}
