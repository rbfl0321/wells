import registry from './registry.json';

const account = {
  title:'초록이의 미니팜을 만나보세요',
  text:'채소가 자라는 가상 미니팜을 준비했어요. 가입 없이 조명을 켜고 물을 주며 기기 관리를 체험해 보세요.',
  action:'샘플로 시작하기', target:'389:11824'
};
const device = {
  title:'가상 기기로 연결해 볼까요?',
  text:'기기 번호나 Wi-Fi 정보 없이 샘플 미니팜의 전원과 급수, 조명을 조절할 수 있어요.',
  action:'가상 기기 제어하기', target:'389:13313'
};
const rental = {
  title:'두 모델을 비교해 보세요',
  text:'이 화면은 렌탈 과정을 소개하는 디자인 데모예요. 실제 상담이나 결제가 진행되지 않아요.',
  action:'제품 비교로 돌아가기', target:'389:13607'
};
const support = {
  title:'팜이에게 물어보세요',
  text:'문의 접수 대신 예시 질문을 골라 가상 상담을 체험할 수 있어요.',
  action:'예시 질문 보기', target:'389:12673'
};

// Keep older bookmarks functional without mounting any account or contact form.
export function demoFor(id) {
  const section=registry[id]?.module;
  if ([4,5,6,7].includes(section) || (section===8 && id!=='389:11824')) return account;
  if (section===11 && id!=='389:13607') return rental;
  if (section===12 && !['389:11866','389:11915','468:1757','468:1688','468:1720'].includes(id)) return device;
  if (section===13 && !['389:12869','468:1773'].includes(id)) return support;
  return null;
}

export function SamplePage({demo,begin,home}){
  return <main className="sample-page">
    <button className="sample-back" onClick={home}>‹ 홈으로</button>
    <img src={import.meta.env.BASE_URL+'design/assets/fami.webp'} alt="미니팜 캐릭터 팜이"/>
    <h1>{demo.title}</h1>
    <p>{demo.text}</p>
    <button className="sample-start" onClick={begin}>{demo.action}</button>
    <small>개인정보 입력이나 실제 기기 연결 없이 체험할 수 있어요.</small>
  </main>
}
