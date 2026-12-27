import {Link} from 'react-router-dom';
export default function Login({onLogin}){
 return <section className="experience-page"><h1>비공식 UX/UI 포트폴리오</h1>
 <p>교원웰스 공식 사이트가 아닙니다. 가상 기기로만 체험합니다.</p>
 <Link to="/control" onClick={onLogin}>샘플로 체험하기</Link></section>
}
export function LoginComplete(){return <Link to="/control">가상 기기 제어</Link>}
export function AccountHelp(){return <Link to="/login">샘플 체험 안내</Link>}
