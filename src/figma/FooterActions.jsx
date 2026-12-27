import React,{useState} from 'react';
import {createPortal} from 'react-dom';
const official='https://www.kyowonwells.com/';
const top=4404;
const external={
 as:'https://www.kyowonwells.com/Customer/EngineerAs',
 youtube:'https://www.youtube.com/channel/UCGmCXue8o7pY6fJh4K8GvQg',
 instagram:'https://www.instagram.com/wells.story/',
 facebook:'https://www.facebook.com/wells.story/'
};
function Hit({label,x,y,w,h,href,onClick,externalLink=false}){const style={left:x,top:top+y,width:w,height:h};return href?<a className="wf-footer-hit" aria-label={label} href={href} target={externalLink?'_blank':undefined} rel={externalLink?'noopener noreferrer':undefined} style={style}/>:<button type="button" className="wf-footer-hit" aria-label={label} onClick={onClick} style={style}/>}
export default function FooterActions({go}){
 const [dialog,setDialog]=useState('');
 const notices={
  email:{title:'이메일주소 무단수집거부',description:'이 홈페이지에 표시된 이메일 주소를 수집 프로그램이나 기타 기술적 장치로 무단 수집하는 것을 거부합니다.',detail:'자세한 사항은 교원웰스 공식 홈페이지에서 확인할 수 있습니다.'},
  seller:{title:'판매인조회',description:'실제 판매인 조회는 교원웰스 공식 홈페이지의 하단 판매인조회에서 이용할 수 있습니다.'},
  safe:{title:'고객본인인증(Safe-key 발급)',description:'개인정보 보호를 위해 실제 본인인증은 교원웰스 공식 홈페이지에서 진행해 주세요. 이 시연에서는 개인정보를 수집하지 않습니다.'}
 };
 return <>
  <div className="wf-footer-hits" aria-label="고객센터 및 기업정보 링크">
  <Hit label="고객센터 전화 1588-4113" x={24} y={228} w={162} h={39} href="tel:15884113"/>
  <Hit label="구매문의" x={27} y={359} w={94} h={107} onClick={()=>go('389:13675')}/>
  <Hit label="1:1문의" x={148} y={359} w={94} h={107} onClick={()=>go('468:1791')}/>
  <Hit label="AS접수" x={269} y={359} w={94} h={107} href={external.as} externalLink/>
  <Hit label="교원 공식 홈페이지" x={24} y={514} w={133} h={26} href="https://www.kyowon.co.kr/" externalLink/>
  <Hit label="이용약관" x={24} y={550} w={52} h={22} onClick={()=>go('389:12172')}/>
  <Hit label="개인정보처리방침" x={76} y={550} w={125} h={22} onClick={()=>go('389:12190')}/>
  <Hit label="이메일주소무단수집거부" x={24} y={574} w={130} h={22} onClick={()=>setDialog('email')}/>
  <Hit label="판매인조회" x={154} y={574} w={78} h={22} onClick={()=>setDialog('seller')}/>
  <Hit label="고객본인인증 Safe-key 발급" x={24} y={598} w={177} h={23} onClick={()=>setDialog('safe')}/>
  <Hit label="교원웰스 유튜브" x={269} y={596} w={31} h={31} href={external.youtube} externalLink/>
  <Hit label="교원웰스 인스타그램" x={301} y={596} w={31} h={31} href={external.instagram} externalLink/>
  <Hit label="교원웰스 페이스북" x={333} y={596} w={31} h={31} href={external.facebook} externalLink/>
  <Hit label="고객센터 1588-4113 전화" x={24} y={710} w={108} h={24} href="tel:15884113"/>
  </div>
  {dialog&&createPortal(<div className="wf-modal" role="dialog" aria-modal="true" aria-label={notices[dialog].title} onClick={e=>{if(e.target===e.currentTarget)setDialog('')}}><div className="wf-footer-dialog"><button className="wf-footer-close" aria-label="닫기" onClick={()=>setDialog('')}>×</button><h2>{notices[dialog].title}</h2><p>{notices[dialog].description}</p>{notices[dialog].detail&&<p>{notices[dialog].detail}</p>}<a href={official} rel="noopener noreferrer" target="_blank">교원웰스 공식 홈페이지 ↗</a><button onClick={()=>setDialog('')}>닫기</button></div></div>,document.body)}
 </>
}
