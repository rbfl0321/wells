/* Figma field bounds in the 390px mobile reference. Native inputs remain local to the demo. */
const f=(key,label,x,y,w,h,type='text',sample='')=>({key,label,x,y,w,h,type,sample});
const login=(y=323,mailError=false)=>[f('email','이메일 주소를 입력해주세요',30,232,330,mailError?51:50,'email'),f('password','비밀번호를 입력해주세요',30,y,330,50,'password')];
const loginFilled=[f('email','이메일 주소를 입력해주세요',30,232,330,50,'email','minifarm@example.com'),f('password','비밀번호를 입력해주세요',30,323,330,50,'password','demo1234')];
const signup=(filled=false)=>[f('nickname','팜이가 부를 이름',30,232,330,50,'text',filled?'초록이':''),f('email','이메일 주소를 입력해주세요',30,323,330,50,'email',filled?'green@example.com':''),f('password','비밀번호를 입력해주세요',30,414,330,50,'password',filled?'demo1234':'')];
const social=(filled=false)=>[f('nickname','팜이가 부를 이름',30,242,330,50,'text',filled?'초록이':'')];
const rental=(filled=false)=>[f('contactName','이름을 입력해 주세요',24,286,342,52,'text',filled?'초록이':''),f('phone','010-0000-0000',24,386,342,52,'tel',filled?'010-0000-0000':'')];
const code=(y=310)=>[f('code','6자리 인증번호',45,y,300,50,'number','')];
export const fields={
'389:12439':login(),'389:12361':login(349,true),'389:12400':loginFilled,'468:1617':loginFilled,
'389:12571':[f('email','가입한 이메일 주소',30,279,330,50,'email')],
'389:11569':signup(),'389:11601':signup(true),'389:12617':[f('nickname','닉네임',30,232,330,50,'text','초록이'),f('email','이메일',30,315,330,50,'email','green@example.com'),f('password','비밀번호',30,426,330,50,'password','demo1234')],
'389:11543':code(),'469:1782':code(),'389:12604':code(302),
'389:11645':social(),'389:11673':social(true),'468:1529':social(),'468:1559':social(true),
'389:11713':[f('socialId','체험용 카카오 계정',24,247,342,50,'text'),f('socialPassword','체험용 비밀번호',24,317,342,50,'password')],
'389:12124':[f('oldPassword','비밀번호를 입력해 주세요',44,368,302,50,'password'),f('newEmail','새 이메일 주소를 입력해 주세요',44,460,302,50,'email')],
'389:12141':[f('code','6자리 인증번호 입력',44,326,302,50,'number')],
'468:1659':[f('oldPassword','현재 비밀번호를 입력해 주세요',24,262,342,52,'password'),f('newPassword','새 비밀번호를 입력해 주세요',24,365,342,52,'password'),f('confirmPassword','새 비밀번호를 다시 입력해 주세요',24,468,342,52,'password')],
'389:11881':[f('nickname','닉네임',30,178,330,48,'text','초록이')],
'389:11937':[f('serial','제품에 표시된 등록번호 입력',44,346,302,56,'text'),f('deviceName','기기 이름',44,463,302,50,'text','우리 집 미니팜')],
'389:12061':[f('wifi','연결할 Wi-Fi 이름',44,351,302,50),f('wifiPassword','비밀번호를 입력해 주세요',44,443,302,50,'password')],
'468:1731':[f('wifi','연결할 Wi-Fi 이름',24,263,342,52),f('wifiPassword','비밀번호를 입력해 주세요',24,378,342,52,'password')],
'389:13675':rental(),'468:1482':rental(true),
'389:12315':[f('journal','오늘의 한 줄 일기',24,766,342,110,'textarea')],
'389:12232':[f('journal','오늘의 한 줄 일기',24,766,342,110,'textarea','작은 잎이 보여서 신기했다.\n내일은 얼마나 자랄까?')],
'389:12265':[f('crop','채소 이름',24,573,342,48,'text','상추'),f('record','직접 키운 채소의 변화와 수확한 순간을 적어주세요.',24,674,342,120,'textarea')],
'389:12291':[f('crop','채소 이름',24,621,342,48,'text','상추'),f('record','나의 한 줄 기록',24,722,342,120,'textarea','처음으로 키운 상추를 수확했다.')],
'389:14128':[f('crop','채소 이름',24,544,342,48,'text','양상추'),f('record','나의 한 줄 기록',24,650,342,120,'textarea')],
'389:14145':[f('crop','채소 이름',24,544,342,48,'text','양상추'),f('record','나의 한 줄 기록',24,650,342,120,'textarea','처음으로 키운 양상추를 수확했다.')],
'468:1791':[f('inquiryTitle','제목을 입력해 주세요.',24,228,342,52),f('inquiry','문의 내용을 입력해 주세요.',24,305,342,166,'textarea')],
'389:12673':[f('question','팜이에게 묻기',24,414,298,47)],
'389:12704':[f('question','팜이에게 묻기',24,705,278,48)],
};
export const authForms=new Set(['389:12439','389:12361','389:12400','468:1617','389:12571','389:11569','389:11601','389:12617','389:11543','469:1782','389:12604','389:11713','389:11645','389:11673','468:1529','468:1559','389:12124','389:12141','468:1659']);
export const termsFrames=new Set(['389:11569','389:11601','389:12617','389:11645','389:11673','468:1529','468:1559']);
