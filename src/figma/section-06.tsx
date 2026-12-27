import React from "react";
// Wells design components: native editable JSX from the corresponding Figma screens.
// 회원가입 · 가입 방법 선택 [모바일] · Figma 389:11494
const S389_11494 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const img202610261241171 = `${assetPathPrefix}/23668469c56f646b.png`;
const imgPath = `${assetPathPrefix}/5d595a27db6f5ebd.svg`;
const imgWells = `${assetPathPrefix}/7660e8e95d3a0068.svg`;
const imgChatGpt2026102311452911 = `${assetPathPrefix}/307cda687649c519.png`;
const imgUnion = `${assetPathPrefix}/2c0b4d6b1d063e02.svg`;
const imgUnion1 = `${assetPathPrefix}/3ce4577db7cc2fce.svg`;
const imgUnion2 = `${assetPathPrefix}/3b31e528b0345dd1.svg`;

type WellsAuthSwitchPromptProps = {
  className?: string;
  propValue?: string;
  type?: "Link";
};

function WellsAuthSwitchPrompt({ className, propValue = "아직 계정이 없나요?  회원가입하기", type = "Link" }: WellsAuthSwitchPromptProps) {
  return (
    <div className={className || "content-stretch flex flex-col items-center overflow-clip relative w-[342px]"} data-node-id="394:2061">
      <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[12px] whitespace-pre" data-node-id="394:2060">
        {propValue}
      </p>
    </div>
  );
}

type WellsAuthSocialSignInButtonProps = {
  className?: string;
  provider?: "Naver" | "Google" | "Kakao continue";
};

function WellsAuthSocialSignInButton({ className, provider = "Naver" }: WellsAuthSocialSignInButtonProps) {
  const isGoogle = provider === "Google";
  const isKakaoContinue = provider === "Kakao continue";
  const isNaver = provider === "Naver";
  return (
    <div className={className || `content-stretch flex flex-col items-center overflow-clip px-[12px] py-[9px] relative rounded-[10px] w-[330px] ${isKakaoContinue ? "bg-[#fee500]" : isGoogle ? "bg-white border border-[#dae4da] border-solid" : "bg-[#03c75a]"}`} id={isKakaoContinue ? "node-485_1914" : isGoogle ? "node-394_1554" : "node-394_1544"}>
      <div className={`content-stretch flex items-center justify-center relative shrink-0 ${isGoogle ? "gap-[8px]" : "gap-[10px]"}`} id={isKakaoContinue ? "node-485_1911" : isGoogle ? "node-394_1551" : "node-394_1541"}>
        {isNaver && (
          <>
            <div className="flex items-center justify-center relative shrink-0" data-node-id="394:1542">
              <div className="-scale-y-100 flex-none">
                <div className="relative size-[14px]" data-name="Path">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPath} />
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[13px] text-white whitespace-nowrap" data-node-id="394:1543">
              네이버로 계속하기
            </p>
          </>
        )}
        {isGoogle && (
          <>
            <div className="h-[14.406px] relative shrink-0 w-[14px]" data-node-id="394:1552" data-name="화면 캡처 2026-10-26 124117 1">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img alt="" className="absolute h-[123.96%] left-[-5.8%] max-w-none top-[-15.5%] w-[117.39%]" src={img202610261241171} />
              </div>
            </div>
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[#202d25] text-[13px] whitespace-nowrap" data-node-id="394:1553">
              Google로 계속하기
            </p>
          </>
        )}
        {isKakaoContinue && (
          <>
            <div className="relative shrink-0 size-[14px]" data-node-id="485:1912" data-name="Wells / 시스템 / 카카오 로고">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWells} />
            </div>
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[#191919] text-[13px] whitespace-nowrap" data-node-id="485:1913">
              카카오로 계속하기
            </p>
          </>
        )}
      </div>
    </div>
  );
}

function Wells136X({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[136px]"} data-node-id="394:1531" data-name="Wells / 이미지 · 팜이 / 팜이 캐릭터 · 136x136">
      <div className="absolute left-0 size-[136px] top-0" data-node-id="394:1530" data-name="ChatGPT 이미지 2026년 10월 23일 오전 11_45_29-1 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgChatGpt2026102311452911} />
      </div>
    </div>
  );
}

type WellsAuthWelcomeHeadingProps = {
  className?: string;
  propValue?: string;
  propValue1?: string;
  state?: "Default";
};

function WellsAuthWelcomeHeading({ className, propValue = "다시 만나서 반가워요!", propValue1 = "우리 집 미니팜을 이어서 돌봐요.", state = "Default" }: WellsAuthWelcomeHeadingProps) {
  return (
    <div className={className || "[word-break:break-word] content-stretch flex flex-col gap-[10px] items-start leading-[normal] relative w-[342px]"} data-node-id="394:2040">
      <p className="font-['Noto_Sans_KR:Bold'] font-bold relative shrink-0 text-[#202d25] text-[23px] whitespace-nowrap" data-node-id="394:2038">
        {propValue}
      </p>
      <p className="font-['Noto_Sans_KR:Regular'] font-normal min-w-full relative shrink-0 text-[#59665d] text-[13px] w-[min-content]" data-node-id="394:2039">
        {propValue1}
      </p>
    </div>
  );
}

function Component() {
  return (
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="389:11494" data-name="회원가입 · 가입 방법 선택 [모바일]">
      <div className="[word-break:break-word] absolute content-stretch flex gap-[12px] items-center left-[24px] text-[#202d25] top-[28px] w-[342px]" data-node-id="650:1871" data-name="Wells / Navigation / Screen Header">
        <button className="block cursor-pointer font-['Noto_Sans_KR:Regular'] font-normal leading-[0] relative shrink-0 text-[22px] text-left whitespace-nowrap" data-node-id="I650:1871;394:2396">
          <p className="leading-[1.5]">‹</p>
        </button>
        <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] relative shrink-0 text-[18px] text-center w-[310px]" data-node-id="I650:1871;394:2397">
          회원가입
        </p>
      </div>
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] left-[129px] text-[#117539] text-[10px] top-[739px] whitespace-nowrap" data-node-id="389:11497">
        YOUR LITTLE GREEN WORLD
      </p>
      <WellsAuthWelcomeHeading className="[word-break:break-word] absolute content-stretch flex flex-col gap-[10px] items-start leading-[normal] left-[24px] top-[112px] w-[342px]" propValue="팜이와 처음 만나나요?" propValue1="나만의 작은 초록 세상을 시작해보세요," />
      <div className="absolute h-[45.673px] left-[46px] top-[243px] w-[137px]" data-node-id="389:11501" data-name="Union">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgUnion} />
      </div>
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] left-[56px] text-[#202d25] text-[12px] top-[253px] tracking-[-3%] whitespace-nowrap" data-node-id="389:11507">
        저는 정원 친구 팜이에요
      </p>
      <div className="absolute flex h-[37.672px] items-center justify-center left-[205px] top-[236px] w-[113px]" data-node-id="389:11508">
        <div className="-scale-y-100 flex-none rotate-180">
          <div className="h-[37.672px] relative w-[113px]" data-name="Union">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgUnion1} />
          </div>
        </div>
      </div>
      <div className="absolute h-[29.743px] left-[151px] top-[199px] w-[89px]" data-node-id="389:11514" data-name="Union">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgUnion2} />
      </div>
      <div className="-translate-x-1/2 absolute content-stretch flex flex-col gap-[20px] items-center left-1/2 top-[267px] w-[330px]" data-node-id="389:11520">
        <Wells136X className="relative shrink-0 size-[136px]" />
        <a className="bg-[#14452b] content-stretch cursor-pointer flex h-[48px] items-center justify-center relative rounded-[25px] shrink-0 w-full" data-node-id="394:1537" data-name="로그인하기">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[14px] text-[color:var(--color-white,white)] text-left whitespace-nowrap" data-node-id="I394:1537;519:2120">
            이메일로 가입하기
          </p>
        </a>
      </div>
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] left-[232px] text-[#28352b99] text-[12px] top-[243px] tracking-[-2%] whitespace-nowrap" data-node-id="389:11524">
        안녕하세요!
      </p>
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] left-[174px] text-[#28352b4d] text-[11px] top-[203px] tracking-[-2%] whitespace-nowrap" data-node-id="389:11525">
        어서와요!
      </p>
      <div className="absolute content-stretch flex flex-col gap-[20px] items-center left-[24px] top-[499px] w-[342px]" data-node-id="389:11526">
        <div className="content-stretch flex flex-col gap-[8px] items-center overflow-clip relative shrink-0 w-[330px]" data-node-id="389:11527" data-name="간편 로그인">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[11px] whitespace-nowrap" data-node-id="389:11528">
            또는 소셜 계정으로 가입
          </p>
          <WellsAuthSocialSignInButton className="bg-[#fee500] content-stretch cursor-pointer flex flex-col items-center overflow-clip px-[12px] py-[9px] relative rounded-[10px] shrink-0 w-[330px]" provider="Kakao continue" />
          <WellsAuthSocialSignInButton className="bg-[#03c75a] content-stretch cursor-pointer flex flex-col items-center overflow-clip px-[12px] py-[9px] relative rounded-[10px] shrink-0 w-[330px]" />
          <WellsAuthSocialSignInButton className="bg-white border border-[#dae4da] border-solid content-stretch cursor-pointer flex flex-col items-center overflow-clip px-[12px] py-[9px] relative rounded-[10px] shrink-0 w-[330px]" provider="Google" />
        </div>
        <WellsAuthSwitchPrompt className="content-stretch cursor-pointer flex flex-col items-center overflow-clip relative shrink-0 w-full" propValue="이미 함께하고 있나요? 로그인하기" />
      </div>
    </div>
  );
}

return Component;
})();
// 이메일 가입 (1) 정보 입력 [모바일] · Figma 389:11569
const S389_11569 = (() => {
type Wells342XProps = {
  className?: string;
  title?: string;
};

function Wells342X({ className, title = "팜이가 부를 이름을\n알려주세요" }: Wells342XProps) {
  return (
    <div className={className || "content-stretch flex flex-col items-start overflow-clip relative w-[342px]"} data-node-id="394:1567" data-name="Wells / 인증·회원가입 / 인사말 · 342x64">
      <div className="[word-break:break-word] font-['Noto_Sans_KR:Bold'] font-bold leading-[0] relative shrink-0 text-[#202d25] text-[23px] tracking-[-1%] w-[342px]" data-node-id="394:1566">
        {title ? (
          <p className="leading-[1.4] mb-0">{title}</p>
        ) : (
          <>
            <p className="leading-[1.4] mb-0">팜이가 부를 이름을</p>
            <p className="leading-[1.4]">알려주세요</p>
          </>
        )}
      </div>
    </div>
  );
}

function Component() {
  return (
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="389:11569" data-name="이메일 가입 (1) 정보 입력 [모바일]">
      <div className="[word-break:break-word] absolute content-stretch flex gap-[12px] items-center left-[24px] text-[#202d25] top-[28px] w-[342px]" data-node-id="650:1875" data-name="Wells / Navigation / Screen Header">
        <button className="block cursor-pointer font-['Noto_Sans_KR:Regular'] font-normal leading-[0] relative shrink-0 text-[22px] text-left whitespace-nowrap" data-node-id="I650:1875;394:2396">
          <p className="leading-[1.5]">‹</p>
        </button>
        <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] relative shrink-0 text-[18px] text-center w-[310px]" data-node-id="I650:1875;394:2397">
          회원가입
        </p>
      </div>
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] left-[129px] text-[#117539] text-[10px] top-[739px] whitespace-nowrap" data-node-id="389:11572">
        YOUR LITTLE GREEN WORLD
      </p>
      <Wells342X className="absolute content-stretch flex flex-col items-start left-[24px] overflow-clip top-[112px] w-[342px]" />
      <div className="absolute content-stretch cursor-pointer flex flex-col gap-[16px] items-start left-[24px] overflow-clip p-[6px] rounded-[28px] top-[201px] w-[342px]" data-node-id="394:1584" data-name="계정 입력 카드">
        <a className="content-stretch flex flex-col gap-[7px] items-start overflow-clip relative shrink-0 w-full" data-node-id="I394:1584;394:1571" data-name="이메일">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[#202d25] text-[12px] text-left whitespace-nowrap" data-node-id="I394:1584;394:1572">
            닉네임
          </p>
          <div className="bg-[#f3f5f4] border border-[#dbe5db] border-solid content-stretch flex flex-col items-start overflow-clip p-[14px] relative rounded-[12px] shrink-0 w-[330px]" data-node-id="I394:1584;394:1573" data-name="이메일 입력">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[13px] text-left whitespace-nowrap" data-node-id="I394:1584;394:1574">
              팜이가 부를 이름
            </p>
          </div>
        </a>
        <a className="content-stretch flex flex-col gap-[7px] items-start overflow-clip relative shrink-0 w-full" data-node-id="I394:1584;394:1575" data-name="이메일">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[#202d25] text-[12px] text-left whitespace-nowrap" data-node-id="I394:1584;394:1576">
            이메일
          </p>
          <div className="bg-[#f3f5f4] border border-[#dbe5db] border-solid content-stretch flex flex-col items-start overflow-clip p-[14px] relative rounded-[12px] shrink-0 w-[330px]" data-node-id="I394:1584;394:1577" data-name="이메일 입력">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[13px] text-left whitespace-nowrap" data-node-id="I394:1584;394:1578">
              이메일 주소를 입력해주세요
            </p>
          </div>
        </a>
        <a className="content-stretch flex flex-col gap-[7px] items-start overflow-clip relative shrink-0 w-[330px]" data-node-id="I394:1584;394:1579" data-name="비밀번호">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[#202d25] text-[12px] text-left whitespace-nowrap" data-node-id="I394:1584;394:1580">
            비밀번호
          </p>
          <div className="bg-[#f3f5f4] border border-[#dbe5db] border-solid content-stretch flex flex-col items-start overflow-clip p-[14px] relative rounded-[12px] shrink-0 w-full" data-node-id="I394:1584;394:1581" data-name="비밀번호 입력">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[13px] text-left whitespace-nowrap" data-node-id="I394:1584;394:1582">
              비밀번호를 입력해주세요
            </p>
          </div>
        </a>
      </div>
      <div className="-translate-x-1/2 absolute bg-[#ffffffcc] content-stretch flex flex-col gap-[16px] items-start left-1/2 overflow-clip p-[21px] rounded-[12px] top-[489px] w-[334px]" data-node-id="389:11588" data-name="계정 입력 카드">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[10px] items-start overflow-clip relative shrink-0 w-[300px]" data-node-id="394:1609" data-name="약관 동의">
          <a className="block cursor-pointer font-['Noto_Sans_KR:Medium'] font-medium h-[20px] leading-[0] relative shrink-0 text-[#202d25] text-[0px] w-[300px]" data-node-id="I394:1609;394:1598">
            <p className="whitespace-pre-wrap">
              <span className="leading-[normal] text-[13px]">{`□  `}</span>
              <span className="leading-[normal] text-[14px]">전체 동의</span>
            </p>
          </a>
          <a className="content-stretch cursor-pointer flex font-['Noto_Sans_KR:Regular'] font-normal gap-[4px] items-start leading-[normal] overflow-clip relative shrink-0 text-[11px] text-left w-[300px]" data-node-id="I394:1609;394:1599" data-name="Frame">
            <p className="h-[20px] relative shrink-0 text-[#202d25] w-[262px] whitespace-pre-wrap" data-node-id="I394:1609;394:1600">{`□  [필수] 이용약관 동의`}</p>
            <p className="h-[20px] relative shrink-0 text-[#59665d] w-[34px]" data-node-id="I394:1609;394:1601">
              보기
            </p>
          </a>
          <a className="content-stretch cursor-pointer flex font-['Noto_Sans_KR:Regular'] font-normal gap-[4px] items-start leading-[normal] overflow-clip relative shrink-0 text-[11px] text-left w-[300px]" data-node-id="I394:1609;394:1602" data-name="Frame">
            <p className="h-[20px] relative shrink-0 text-[#202d25] w-[262px] whitespace-pre-wrap" data-node-id="I394:1609;394:1603">{`□  [필수] 개인정보 수집·이용 동의`}</p>
            <p className="h-[20px] relative shrink-0 text-[#59665d] w-[34px]" data-node-id="I394:1609;394:1604">
              보기
            </p>
          </a>
          <div className="content-stretch flex font-['Noto_Sans_KR:Regular'] font-normal gap-[4px] items-start leading-[normal] overflow-clip relative shrink-0 text-[11px] w-[300px]" data-node-id="I394:1609;394:1605" data-name="Frame">
            <p className="h-[20px] relative shrink-0 text-[#202d25] w-[262px] whitespace-pre-wrap" data-node-id="I394:1609;394:1606">{`□  [선택] 소식 및 혜택 알림 받기`}</p>
            <p className="h-[20px] relative shrink-0 text-[#59665d] w-[34px]" data-node-id="I394:1609;394:1607">
              보기
            </p>
          </div>
        </div>
        <a className="bg-[var(--surface-disabled,#e1e6e2)] content-stretch cursor-pointer flex h-[48px] items-center justify-center relative rounded-[25px] shrink-0 w-[300px]" data-node-id="394:1625" data-name="인증번호 받기">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[22px] relative shrink-0 text-[14px] text-[color:var(--text-secondary,#5b6b62)] text-left tracking-[-2%] whitespace-nowrap" data-node-id="I394:1625;524:2232">
            인증번호 받기
          </p>
        </a>
      </div>
    </div>
  );
}

return Component;
})();
// 이메일 가입 (2) 정보 입력 완료 [모바일] · Figma 389:11601
const S389_11601 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const imgGroup22 = `${assetPathPrefix}/4319562c13f5d2cc.svg`;
const imgGroup23 = `${assetPathPrefix}/2fb8e24b26932639.svg`;

type WellsFormSignupDetailsProps = {
  className?: string;
  state?: "Filled";
};

function WellsFormSignupDetails({ className, state = "Filled" }: WellsFormSignupDetailsProps) {
  return (
    <div className={className || "content-stretch flex flex-col gap-[16px] items-start overflow-clip p-[6px] relative rounded-[28px] w-[342px]"} data-node-id="394:1642">
      <div className="content-stretch flex flex-col gap-[7px] items-start overflow-clip relative shrink-0 w-full" data-node-id="394:1630" data-name="이메일">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[#202d25] text-[12px] whitespace-nowrap" data-node-id="394:1631">
          닉네임
        </p>
        <div className="bg-[#f3f5f4] border border-[#dbe5db] border-solid content-stretch flex flex-col items-start overflow-clip p-[14px] relative rounded-[12px] shrink-0 w-[330px]" data-node-id="394:1632" data-name="이메일 입력">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#202d25] text-[13px] whitespace-nowrap" data-node-id="394:1633">
            초록이
          </p>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[7px] items-start overflow-clip relative shrink-0 w-full" data-node-id="394:1634" data-name="이메일">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[#202d25] text-[12px] whitespace-nowrap" data-node-id="394:1635">
          이메일
        </p>
        <div className="bg-[#f3f5f4] border border-[#dbe5db] border-solid content-stretch flex flex-col items-start overflow-clip p-[14px] relative rounded-[12px] shrink-0 w-[330px]" data-node-id="394:1636" data-name="이메일 입력">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[13px] whitespace-nowrap" data-node-id="394:1637">
            green@example.com
          </p>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[7px] items-start overflow-clip relative shrink-0 w-[330px]" data-node-id="394:1638" data-name="비밀번호">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[#202d25] text-[12px] whitespace-nowrap" data-node-id="394:1639">
          비밀번호
        </p>
        <div className="bg-[#f3f5f4] border border-[#dbe5db] border-solid content-stretch flex flex-col items-start overflow-clip p-[14px] relative rounded-[12px] shrink-0 w-full" data-node-id="394:1640" data-name="비밀번호 입력">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[13px] whitespace-nowrap" data-node-id="394:1641">
            ••••••••••••
          </p>
        </div>
      </div>
    </div>
  );
}

type Wells342XProps = {
  className?: string;
  title?: string;
};

function Wells342X({ className, title = "팜이가 부를 이름을\n알려주세요" }: Wells342XProps) {
  return (
    <div className={className || "content-stretch flex flex-col items-start overflow-clip relative w-[342px]"} data-node-id="394:1567" data-name="Wells / 인증·회원가입 / 인사말 · 342x64">
      <div className="[word-break:break-word] font-['Noto_Sans_KR:Bold'] font-bold leading-[0] relative shrink-0 text-[#202d25] text-[23px] tracking-[-1%] w-[342px]" data-node-id="394:1566">
        {title ? (
          <p className="leading-[1.4] mb-0">{title}</p>
        ) : (
          <>
            <p className="leading-[1.4] mb-0">팜이가 부를 이름을</p>
            <p className="leading-[1.4]">알려주세요</p>
          </>
        )}
      </div>
    </div>
  );
}

function Component() {
  return (
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="389:11601" data-name="이메일 가입 (2) 정보 입력 완료 [모바일]">
      <div className="[word-break:break-word] absolute content-stretch flex gap-[12px] items-center left-[24px] text-[#202d25] top-[28px] w-[342px]" data-node-id="650:1879" data-name="Wells / Navigation / Screen Header">
        <button className="block cursor-pointer font-['Noto_Sans_KR:Regular'] font-normal leading-[0] relative shrink-0 text-[22px] text-left whitespace-nowrap" data-node-id="I650:1879;394:2396">
          <p className="leading-[1.5]">‹</p>
        </button>
        <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] relative shrink-0 text-[18px] text-center w-[310px]" data-node-id="I650:1879;394:2397">
          회원가입
        </p>
      </div>
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] left-[129px] text-[#117539] text-[10px] top-[739px] whitespace-nowrap" data-node-id="389:11604">
        YOUR LITTLE GREEN WORLD
      </p>
      <Wells342X className="absolute content-stretch flex flex-col items-start left-[24px] overflow-clip top-[112px] w-[342px]" />
      <WellsFormSignupDetails className="absolute content-stretch flex flex-col gap-[16px] items-start left-[24px] overflow-clip p-[6px] rounded-[28px] top-[201px] w-[342px]" />
      <div className="-translate-x-1/2 absolute bg-[#ffffffcc] content-stretch flex flex-col gap-[16px] items-start left-1/2 overflow-clip p-[21px] rounded-[12px] top-[489px] w-[334px]" data-node-id="389:11620" data-name="계정 입력 카드">
        <div className="content-stretch flex flex-col gap-[10px] items-start overflow-clip relative shrink-0 w-[300px]" data-node-id="394:1680" data-name="약관 동의">
          <a className="[word-break:break-word] block cursor-pointer font-['Noto_Sans_KR:Medium'] font-medium h-[20px] leading-[0] relative shrink-0 text-[0px] text-[color:var(--chat-ink,#28352b)] w-[300px]" data-node-id="I394:1680;394:1657">
            <p className="whitespace-pre-wrap">
              <span className="leading-[normal] text-[13px] text-white">□</span>
              <span className="leading-[normal] text-[13px]">{`  `}</span>
              <span className="leading-[normal] text-[14px]">전체 동의</span>
            </p>
          </a>
          <div className="absolute left-px size-[11px] top-[4px]" data-node-id="I394:1680;394:1658">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup22} />
          </div>
          <a className="content-stretch cursor-pointer flex gap-[6px] items-center overflow-clip relative shrink-0 w-[300px]" data-node-id="I394:1680;394:1661" data-name="Frame">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[normal] relative shrink-0 text-[#202d25] text-[11px] text-left w-[262px] whitespace-pre-wrap" data-node-id="I394:1680;394:1662">{`      [필수] 이용약관 동의`}</p>
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[normal] relative shrink-0 text-[#59665d] text-[11px] text-left w-[34px]" data-node-id="I394:1680;394:1663">
              보기
            </p>
            <div className="absolute left-0 size-[9px] top-[3.5px]" data-node-id="I394:1680;394:1664">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup23} />
            </div>
          </a>
          <a className="content-stretch cursor-pointer flex gap-[6px] items-center overflow-clip relative shrink-0 w-[300px]" data-node-id="I394:1680;394:1667" data-name="Frame">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[normal] relative shrink-0 text-[#202d25] text-[11px] text-left w-[262px] whitespace-pre-wrap" data-node-id="I394:1680;394:1668">{`      [필수] 개인정보 수집·이용 동의`}</p>
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[normal] relative shrink-0 text-[#59665d] text-[11px] text-left w-[34px]" data-node-id="I394:1680;394:1669">
              보기
            </p>
            <div className="absolute left-0 size-[9px] top-[3.5px]" data-node-id="I394:1680;394:1670">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup23} />
            </div>
          </a>
          <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0 w-[300px]" data-node-id="I394:1680;394:1673" data-name="Frame">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[normal] relative shrink-0 text-[#202d25] text-[11px] w-[262px] whitespace-pre-wrap" data-node-id="I394:1680;394:1674">{`      [선택] 소식 및 혜택 알림 받기`}</p>
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[normal] relative shrink-0 text-[#59665d] text-[11px] w-[34px]" data-node-id="I394:1680;394:1675">
              보기
            </p>
            <div className="absolute left-0 size-[9px] top-[3.5px]" data-node-id="I394:1680;394:1676">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup23} />
            </div>
          </div>
        </div>
        <a className="bg-[#14452b] content-stretch cursor-pointer flex h-[48px] items-center justify-center relative rounded-[25px] shrink-0 w-[300px]" data-node-id="394:1708" data-name="인증번호 받기">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[14px] text-[color:var(--color-white,white)] text-left whitespace-nowrap" data-node-id="I394:1708;519:2120">
            인증번호 받기
          </p>
        </a>
      </div>
    </div>
  );
}

return Component;
})();
// 이메일 가입 (3) 인증 [모바일] · Figma 389:11543
const S389_11543 = (() => {
type WellsAuthVerificationCodeProps = {
  className?: string;
  state?: "Default";
};

function WellsAuthVerificationCode({ className, state = "Default" }: WellsAuthVerificationCodeProps) {
  return (
    <div className={className || "content-stretch flex flex-col gap-[7px] items-start overflow-clip relative w-[300px]"} data-node-id="394:1718">
      <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[#202d25] text-[12px] whitespace-nowrap" data-node-id="394:1715">
        인증번호
      </p>
      <div className="bg-[#f3f5f4] border border-[#dbe5db] border-solid content-stretch flex flex-col items-start overflow-clip p-[14px] relative rounded-[12px] shrink-0 w-[300px]" data-node-id="394:1716" data-name="닉네임 입력">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[13px] whitespace-nowrap" data-node-id="394:1717">
          123456
        </p>
      </div>
    </div>
  );
}

function Component() {
  return (
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="389:11543" data-name="이메일 가입 (3) 인증 [모바일]">
      <div className="[word-break:break-word] absolute content-stretch flex gap-[12px] items-center left-[24px] text-[#202d25] top-[28px] w-[342px]" data-node-id="650:1883" data-name="Wells / Navigation / Screen Header">
        <button className="block cursor-pointer font-['Noto_Sans_KR:Regular'] font-normal leading-[0] relative shrink-0 text-[22px] text-left whitespace-nowrap" data-node-id="I650:1883;394:2396">
          <p className="leading-[1.5]">‹</p>
        </button>
        <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] relative shrink-0 text-[18px] text-center w-[310px]" data-node-id="I650:1883;394:2397">
          이메일 인증
        </p>
      </div>
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] left-[129px] text-[#117539] text-[10px] top-[739px] whitespace-nowrap" data-node-id="389:11546">
        YOUR LITTLE GREEN WORLD
      </p>
      <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[10px] items-start left-[24px] top-[112px] w-[342px]" data-node-id="389:11547">
        <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[normal] relative shrink-0 text-[#202d25] text-[23px] whitespace-nowrap" data-node-id="389:11548">
          이메일을 확인해 주세요
        </p>
        <div className="font-['Noto_Sans_KR:Regular'] font-normal leading-[0] min-w-full relative shrink-0 text-[#59665d] text-[13px] w-[min-content]" data-node-id="389:11549">
          <p className="leading-[normal] mb-0">green@example.com으로</p>
          <p className="leading-[normal]">인증번호를 보내드렸어요.</p>
        </div>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-white content-stretch flex flex-col gap-[16px] items-start left-1/2 overflow-clip p-[21px] rounded-[24px] top-1/2 w-[342px]" data-node-id="389:11550" data-name="계정 입력 카드">
        <WellsAuthVerificationCode className="content-stretch cursor-pointer flex flex-col gap-[7px] items-start overflow-clip relative shrink-0 w-[300px]" />
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[normal] relative shrink-0 text-[12px] text-[color:var(--color-red,#d64545)] w-[300px]" data-node-id="389:11552">
          남은 시간 03:00
        </p>
        <a className="bg-[#14452b] content-stretch cursor-pointer flex h-[48px] items-center justify-center relative rounded-[25px] shrink-0 w-[300px]" data-node-id="394:1728" data-name="인증하고 가입하기">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[14px] text-[color:var(--color-white,white)] text-left whitespace-nowrap" data-node-id="I394:1728;519:2120">
            인증하고 가입하기
          </p>
        </a>
        <a className="[word-break:break-word] block cursor-pointer font-['Noto_Sans_KR:Medium'] font-medium h-[20px] leading-[0] relative shrink-0 text-[#117539] text-[12px] text-center w-[300px]" data-node-id="389:11554">
          <p className="leading-[normal]">인증번호 다시 받기</p>
        </a>
      </div>
    </div>
  );
}

return Component;
})();
// 이메일 인증 (4) 재발송 완료 [모바일] · Figma 469:1782
const S469_1782 = (() => {
type WellsAuthVerificationCodeProps = {
  className?: string;
  state?: "Default";
};

function WellsAuthVerificationCode({ className, state = "Default" }: WellsAuthVerificationCodeProps) {
  return (
    <div className={className || "content-stretch flex flex-col gap-[7px] items-start overflow-clip relative w-[300px]"} data-node-id="394:1718">
      <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[#202d25] text-[12px] whitespace-nowrap" data-node-id="394:1715">
        인증번호
      </p>
      <div className="bg-[#f3f5f4] border border-[#dbe5db] border-solid content-stretch flex flex-col items-start overflow-clip p-[14px] relative rounded-[12px] shrink-0 w-[300px]" data-node-id="394:1716" data-name="닉네임 입력">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[13px] whitespace-nowrap" data-node-id="394:1717">
          123456
        </p>
      </div>
    </div>
  );
}

function Component() {
  return (
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="469:1782" data-name="이메일 인증 (4) 재발송 완료 [모바일]">
      <div className="[word-break:break-word] absolute content-stretch flex gap-[12px] items-center left-[24px] text-[#202d25] top-[28px] w-[342px]" data-node-id="650:1887" data-name="Wells / Navigation / Screen Header">
        <a className="block cursor-pointer font-['Noto_Sans_KR:Regular'] font-normal leading-[0] relative shrink-0 text-[22px] whitespace-nowrap" data-node-id="I650:1887;394:2396">
          <p className="leading-[1.5]">‹</p>
        </a>
        <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] relative shrink-0 text-[18px] text-center w-[310px]" data-node-id="I650:1887;394:2397">
          이메일 인증
        </p>
      </div>
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] left-[129px] text-[#117539] text-[10px] top-[739px] whitespace-nowrap" data-node-id="469:1785">
        YOUR LITTLE GREEN WORLD
      </p>
      <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[10px] items-start leading-[normal] left-[24px] top-[112px] w-[342px]" data-node-id="469:1786">
        <p className="font-['Noto_Sans_KR:Bold'] font-bold relative shrink-0 text-[#202d25] text-[23px] whitespace-nowrap" data-node-id="469:1787">
          이메일을 확인해 주세요
        </p>
        <p className="font-['Noto_Sans_KR:Regular'] font-normal min-w-full relative shrink-0 text-[#59665d] text-[13px] w-[min-content]" data-node-id="469:1788">
          green@example.com으로 인증번호를 다시 보내드렸어요.
        </p>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-white content-stretch flex flex-col gap-[16px] items-start left-1/2 overflow-clip p-[21px] rounded-[24px] top-1/2 w-[342px]" data-node-id="469:1789" data-name="계정 입력 카드">
        <WellsAuthVerificationCode className="content-stretch cursor-pointer flex flex-col gap-[7px] items-start overflow-clip relative shrink-0 w-[300px]" />
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[normal] relative shrink-0 text-[12px] text-[color:var(--color-red,#d64545)] w-[300px]" data-node-id="469:1791">
          남은 시간 03:00
        </p>
        <a className="bg-[#14452b] content-stretch cursor-pointer flex h-[48px] items-center justify-center relative rounded-[25px] shrink-0 w-[300px]" data-node-id="469:1792" data-name="인증하고 가입하기">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[14px] text-[color:var(--color-white,white)] text-left whitespace-nowrap" data-node-id="I469:1792;519:2120">
            인증하고 가입하기
          </p>
        </a>
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium h-[20px] leading-[normal] relative shrink-0 text-[#117539] text-[12px] text-center w-[300px]" data-node-id="469:1793">
          인증번호 다시 받기
        </p>
      </div>
    </div>
  );
}

return Component;
})();
// 이메일 가입 (5) 완료 [모바일] · Figma 389:11555
const S389_11555 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const img = `${assetPathPrefix}/67166fd24a8df890.png`;

function Component() {
  return (
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="389:11555" data-name="이메일 가입 (5) 완료 [모바일]">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] left-[195px] text-[#202d25] text-[18px] text-center top-[35px] w-[342px]" data-node-id="389:11556">
        회원가입 완료
      </p>
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] left-[129px] text-[#117539] text-[10px] top-[738px] whitespace-nowrap" data-node-id="389:11557">
        YOUR LITTLE GREEN WORLD
      </p>
      <div className="absolute content-stretch flex flex-col gap-[30px] items-start left-[30px] top-[171px] w-[330px]" data-node-id="389:11558">
        <div className="content-stretch flex flex-col gap-[12px] items-center relative shrink-0 w-full" data-node-id="389:11559">
          <div className="relative shrink-0 size-[170px]" data-node-id="394:1732" data-name="ChatGPT 이미지 2026년 10월 23일 오전 11_45_33-4 1">
            <div className="absolute left-0 size-[170px] top-0" data-node-id="I394:1732;394:3160" data-name="팜이">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img} />
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-center justify-center overflow-clip p-[20px] relative rounded-[24px] shrink-0 w-full" data-node-id="389:11561" data-name="환영 안내">
            <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] relative shrink-0 text-[#202d25] text-[24px] whitespace-nowrap" data-node-id="389:11562">
              회원가입 완료
            </p>
            <div className="font-['Noto_Sans_KR:Regular'] font-normal leading-[0] relative shrink-0 text-[#59665d] text-[14px] text-center w-[290px]" data-node-id="389:11563">
              <p className="leading-[1.5] mb-0">궁금했던 식물 이야기부터 오늘의 일상까지</p>
              <p className="leading-[1.5]">언제든 편하게 물어보세요.</p>
            </div>
          </div>
        </div>
        <div className="content-stretch cursor-pointer flex flex-col gap-[20px] items-start overflow-clip relative shrink-0 w-full" data-node-id="389:11564" data-name="계정 안내">
          <a className="bg-[#14452b] content-stretch flex h-[48px] items-center justify-center relative rounded-[25px] shrink-0 w-[330px]" data-node-id="394:1737" data-name="팜이와 대화 시작하기">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[14px] text-left text-white whitespace-nowrap" data-node-id="I394:1737;519:2120">
              로그인하기
            </p>
          </a>
          <a className="border border-[var(--chat-accent,#228b38)] border-solid content-stretch flex h-[47px] items-center justify-center relative rounded-[25px] shrink-0 w-[330px]" data-node-id="394:1743" data-name="내 미니팜 등록하기">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[#117539] text-[14px] text-left whitespace-nowrap" data-node-id="I394:1743;519:2126">
              내 미니팜 등록하기
            </p>
          </a>
        </div>
      </div>
    </div>
  );
}

return Component;
})();
// 이미 가입된 이메일 [모바일] · Figma 389:12617
const S389_12617 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const imgGroup22 = `${assetPathPrefix}/4319562c13f5d2cc.svg`;
const imgGroup23 = `${assetPathPrefix}/2fb8e24b26932639.svg`;

type Wells342XProps = {
  className?: string;
  title?: string;
};

function Wells342X({ className, title = "팜이가 부를 이름을\n알려주세요" }: Wells342XProps) {
  return (
    <div className={className || "content-stretch flex flex-col items-start overflow-clip relative w-[342px]"} data-node-id="394:1567" data-name="Wells / 인증·회원가입 / 인사말 · 342x64">
      <div className="[word-break:break-word] font-['Noto_Sans_KR:Bold'] font-bold leading-[0] relative shrink-0 text-[#202d25] text-[23px] tracking-[-1%] w-[342px]" data-node-id="394:1566">
        {title ? (
          <p className="leading-[1.4] mb-0">{title}</p>
        ) : (
          <>
            <p className="leading-[1.4] mb-0">팜이가 부를 이름을</p>
            <p className="leading-[1.4]">알려주세요</p>
          </>
        )}
      </div>
    </div>
  );
}

function Component() {
  return (
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="389:12617" data-name="이미 가입된 이메일 [모바일]">
      <div className="[word-break:break-word] absolute content-stretch flex gap-[12px] items-center left-[24px] text-[#202d25] top-[28px] w-[342px]" data-node-id="650:1891" data-name="Wells / Navigation / Screen Header">
        <button className="block cursor-pointer font-['Noto_Sans_KR:Regular'] font-normal leading-[0] relative shrink-0 text-[22px] text-left whitespace-nowrap" data-node-id="I650:1891;394:2396">
          <p className="leading-[1.5]">‹</p>
        </button>
        <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] relative shrink-0 text-[18px] text-center w-[310px]" data-node-id="I650:1891;394:2397">
          회원가입
        </p>
      </div>
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] left-[129px] text-[#117539] text-[10px] top-[739px] whitespace-nowrap" data-node-id="389:12620">
        YOUR LITTLE GREEN WORLD
      </p>
      <Wells342X className="absolute content-stretch flex flex-col items-start left-[24px] overflow-clip top-[112px] w-[342px]" />
      <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-[24px] overflow-clip p-[6px] rounded-[28px] top-[201px] w-[342px]" data-node-id="394:1939" data-name="계정 입력 카드">
        <div className="content-stretch flex flex-col gap-[7px] items-start overflow-clip relative shrink-0 w-full" data-node-id="I394:1939;394:1925" data-name="이메일">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[#202d25] text-[12px] whitespace-nowrap" data-node-id="I394:1939;394:1926">
            닉네임
          </p>
          <div className="bg-[#f3f5f4] border border-[#dbe5db] border-solid content-stretch flex flex-col items-start overflow-clip p-[14px] relative rounded-[12px] shrink-0 w-[330px]" data-node-id="I394:1939;394:1927" data-name="이메일 입력">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#202d25] text-[13px] whitespace-nowrap" data-node-id="I394:1939;394:1928">
              초록이
            </p>
          </div>
        </div>
        <a className="content-stretch cursor-pointer flex flex-col gap-[7px] items-start overflow-clip relative shrink-0 w-full" data-node-id="I394:1939;394:1929" data-name="이메일">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[#202d25] text-[12px] text-left whitespace-nowrap" data-node-id="I394:1939;394:1930">
            이메일
          </p>
          <div className="bg-[#f3f5f4] border border-[#d14038] border-solid content-stretch flex flex-col items-start overflow-clip p-[14px] relative rounded-[12px] shrink-0 w-[330px]" data-node-id="I394:1939;394:1931" data-name="이메일 입력">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[13px] text-left whitespace-nowrap" data-node-id="I394:1939;394:1932">
              green@example.com
            </p>
          </div>
        </a>
        <a className="[word-break:break-word] block cursor-pointer font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[0] relative shrink-0 text-[#d14038] text-[11px] w-[330px]" data-node-id="I394:1939;394:1933">
          <p className="leading-[1.5]">이미 가입된 이메일이에요. 로그인해주세요.</p>
        </a>
        <div className="content-stretch flex flex-col gap-[7px] items-start overflow-clip relative shrink-0 w-[330px]" data-node-id="I394:1939;394:1934" data-name="비밀번호">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[#202d25] text-[12px] whitespace-nowrap" data-node-id="I394:1939;394:1935">
            비밀번호
          </p>
          <div className="bg-[#f3f5f4] border border-[#dbe5db] border-solid content-stretch flex flex-col items-start overflow-clip p-[14px] relative rounded-[12px] shrink-0 w-full" data-node-id="I394:1939;394:1936" data-name="비밀번호 입력">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[13px] whitespace-nowrap" data-node-id="I394:1939;394:1937">
              ••••••••••••
            </p>
          </div>
        </div>
      </div>
      <div className="-translate-x-1/2 absolute bg-[#ffffffcc] content-stretch flex flex-col gap-[16px] items-start left-1/2 overflow-clip px-[21px] py-[14px] rounded-[12px] top-[496px] w-[334px]" data-node-id="389:12637" data-name="계정 입력 카드">
        <div className="content-stretch flex flex-col gap-[10px] items-start overflow-clip relative shrink-0 w-[300px]" data-node-id="394:1953" data-name="약관 동의">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium h-[20px] leading-[0] relative shrink-0 text-[0px] text-[color:var(--chat-ink,#28352b)] w-[300px] whitespace-pre-wrap" data-node-id="I394:1953;394:1657">
            <span className="leading-[normal] text-[13px] text-white">□</span>
            <span className="leading-[normal] text-[13px]">{`  `}</span>
            <span className="leading-[normal] text-[14px]">전체 동의</span>
          </p>
          <div className="absolute left-px size-[11px] top-[4px]" data-node-id="I394:1953;394:1658">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup22} />
          </div>
          <a className="content-stretch cursor-pointer flex gap-[6px] items-center overflow-clip relative shrink-0 w-[300px]" data-node-id="I394:1953;394:1661" data-name="Frame">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[normal] relative shrink-0 text-[#202d25] text-[11px] text-left w-[262px] whitespace-pre-wrap" data-node-id="I394:1953;394:1662">{`      [필수] 이용약관 동의`}</p>
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[normal] relative shrink-0 text-[#59665d] text-[11px] text-left w-[34px]" data-node-id="I394:1953;394:1663">
              보기
            </p>
            <div className="absolute left-0 size-[9px] top-[3.5px]" data-node-id="I394:1953;394:1664">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup23} />
            </div>
          </a>
          <a className="content-stretch cursor-pointer flex gap-[6px] items-center overflow-clip relative shrink-0 w-[300px]" data-node-id="I394:1953;394:1667" data-name="Frame">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[normal] relative shrink-0 text-[#202d25] text-[11px] text-left w-[262px] whitespace-pre-wrap" data-node-id="I394:1953;394:1668">{`      [필수] 개인정보 수집·이용 동의`}</p>
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[normal] relative shrink-0 text-[#59665d] text-[11px] text-left w-[34px]" data-node-id="I394:1953;394:1669">
              보기
            </p>
            <div className="absolute left-0 size-[9px] top-[3.5px]" data-node-id="I394:1953;394:1670">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup23} />
            </div>
          </a>
          <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0 w-[300px]" data-node-id="I394:1953;394:1673" data-name="Frame">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[normal] relative shrink-0 text-[#202d25] text-[11px] w-[262px] whitespace-pre-wrap" data-node-id="I394:1953;394:1674">{`      [선택] 소식 및 혜택 알림 받기`}</p>
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[normal] relative shrink-0 text-[#59665d] text-[11px] w-[34px]" data-node-id="I394:1953;394:1675">
              보기
            </p>
            <div className="absolute left-0 size-[9px] top-[3.5px]" data-node-id="I394:1953;394:1676">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup23} />
            </div>
          </div>
        </div>
        <a className="bg-[var(--surface-disabled,#e1e6e2)] content-stretch cursor-pointer flex h-[48px] items-center justify-center relative rounded-[25px] shrink-0 w-[300px]" data-node-id="394:1976" data-name="인증번호 받기">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[22px] relative shrink-0 text-[14px] text-[color:var(--text-secondary,#5b6b62)] text-left tracking-[-2%] whitespace-nowrap" data-node-id="I394:1976;524:2232">
            인증번호 받기
          </p>
        </a>
      </div>
    </div>
  );
}

return Component;
})();
// 인증번호 불일치 [모바일] · Figma 389:12604
const S389_12604 = (() => {
type WellsAuthVerificationCodeProps = {
  className?: string;
  state?: "Error";
};

function WellsAuthVerificationCode({ className, state = "Error" }: WellsAuthVerificationCodeProps) {
  return (
    <div className={className || "content-stretch flex flex-col gap-[7px] items-start overflow-clip relative w-[300px]"} data-node-id="394:1986">
      <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[#202d25] text-[12px] whitespace-nowrap" data-node-id="394:1983">
        인증번호
      </p>
      <div className="bg-[#f3f5f4] border border-[#d14038] border-solid content-stretch flex flex-col items-start overflow-clip p-[14px] relative rounded-[12px] shrink-0 w-[300px]" data-node-id="394:1984" data-name="닉네임 입력">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[13px] whitespace-nowrap" data-node-id="394:1985">
          123456
        </p>
      </div>
    </div>
  );
}

function Component() {
  return (
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="389:12604" data-name="인증번호 불일치 [모바일]">
      <div className="[word-break:break-word] absolute content-stretch flex gap-[12px] items-center left-[24px] text-[#202d25] top-[28px] w-[342px]" data-node-id="650:1895" data-name="Wells / Navigation / Screen Header">
        <button className="block cursor-pointer font-['Noto_Sans_KR:Regular'] font-normal leading-[0] relative shrink-0 text-[22px] text-left whitespace-nowrap" data-node-id="I650:1895;394:2396">
          <p className="leading-[1.5]">‹</p>
        </button>
        <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] relative shrink-0 text-[18px] text-center w-[310px]" data-node-id="I650:1895;394:2397">
          이메일 인증
        </p>
      </div>
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] left-[129px] text-[#117539] text-[10px] top-[739px] whitespace-nowrap" data-node-id="389:12607">
        YOUR LITTLE GREEN WORLD
      </p>
      <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[10px] items-start left-[24px] top-[112px] w-[342px]" data-node-id="389:12608">
        <p className="font-['Noto_Sans_KR:Bold'] font-bold h-[32px] leading-[normal] relative shrink-0 text-[#202d25] text-[23px] w-[342px]" data-node-id="389:12609">
          인증번호를 다시 확인해주세요
        </p>
        <div className="font-['Noto_Sans_KR:Regular'] font-normal leading-[0] min-w-full relative shrink-0 text-[#59665d] text-[13px] w-[min-content]" data-node-id="389:12610">
          <p className="leading-[normal] mb-0">green@example.com으로</p>
          <p className="leading-[normal]">인증번호를 보내드렸어요.</p>
        </div>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-white content-stretch flex flex-col gap-[14px] items-start left-1/2 overflow-clip p-[21px] rounded-[24px] top-1/2 w-[342px]" data-node-id="389:12611" data-name="계정 입력 카드">
        <WellsAuthVerificationCode className="content-stretch cursor-pointer flex flex-col gap-[7px] items-start overflow-clip relative shrink-0 w-[300px]" />
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[1.5] relative shrink-0 text-[#d14038] text-[11px] w-[300px]" data-node-id="389:12613">
          인증번호가 일치하지 않아요. 다시 입력해주세요.
        </p>
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[normal] relative shrink-0 text-[#59665d] text-[12px] w-[300px]" data-node-id="389:12614">
          남은 시간 02:41
        </p>
        <a className="bg-[#14452b] content-stretch cursor-pointer flex h-[48px] items-center justify-center relative rounded-[25px] shrink-0 w-[300px]" data-node-id="394:1996" data-name="다시 인증하기">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[14px] text-[color:var(--color-white,white)] text-left whitespace-nowrap" data-node-id="I394:1996;519:2120">
            다시 인증하기
          </p>
        </a>
        <a className="[word-break:break-word] block cursor-pointer font-['Noto_Sans_KR:Medium'] font-medium leading-[0] relative shrink-0 text-[#117539] text-[12px] text-center w-[300px]" data-node-id="389:12616">
          <p className="leading-[normal]">인증번호 다시 받기</p>
        </a>
      </div>
    </div>
  );
}

return Component;
})();
// 가입 처리 실패 [모바일] · Figma 389:12591
const S389_12591 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const img1 = `${assetPathPrefix}/d1916685a31b4db6.png`;

function Wells170X({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[170px]"} data-node-id="394:1999" data-name="Wells / 이미지 · 팜이 / 팜이 캐릭터 · 170x170 · 2">
      <div className="absolute left-0 size-[170px] top-0" data-node-id="394:1998" data-name="슬픈 표정의 정원사 로봇 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img1} />
      </div>
    </div>
  );
}

function Component() {
  return (
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="389:12591" data-name="가입 처리 실패 [모바일]">
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] left-[129px] text-[#117539] text-[10px] top-[738px] whitespace-nowrap" data-node-id="389:12592">
        YOUR LITTLE GREEN WORLD
      </p>
      <div className="absolute content-stretch flex flex-col gap-[30px] items-start left-[30px] top-[151px] w-[330px]" data-node-id="389:12593">
        <div className="content-stretch flex flex-col gap-[12px] items-center relative shrink-0 w-full" data-node-id="389:12594">
          <Wells170X className="relative shrink-0 size-[170px]" />
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-center justify-center overflow-clip p-[20px] relative rounded-[24px] shrink-0 text-center w-full" data-node-id="389:12596" data-name="환영 안내">
            <p className="font-['Noto_Sans_KR:Bold'] font-bold h-[40px] leading-[1.5] relative shrink-0 text-[#202d25] text-[23px] w-[290px]" data-node-id="389:12597">
              가입을 완료하지 못했어요
            </p>
            <div className="font-['Noto_Sans_KR:Regular'] font-normal leading-[0] relative shrink-0 text-[#59665d] text-[14px] w-[290px]" data-node-id="389:12598">
              <p className="leading-[1.5] mb-0">연결 상태를 확인한 뒤 다시 시도해주세요.</p>
              <p className="leading-[1.5]">입력한 정보는 유지돼요.</p>
            </div>
          </div>
        </div>
        <div className="content-stretch cursor-pointer flex flex-col gap-[20px] items-start overflow-clip relative shrink-0 w-full" data-node-id="389:12599" data-name="계정 안내">
          <a className="bg-[var(--color-ui-deep-forest,#14452b)] content-stretch flex h-[45px] items-center justify-center relative rounded-[44px] shrink-0 w-[330px]" data-node-id="394:2005" data-name="다시 시도하기">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[14px] text-left text-white whitespace-nowrap" data-node-id="I394:2005;519:2120">
              다시 시도하기
            </p>
          </a>
          <a className="border border-[var(--chat-accent,#228b38)] border-solid content-stretch flex h-[47px] items-center justify-center relative rounded-[25px] shrink-0 w-[330px]" data-node-id="394:2011" data-name="로그인으로 돌아가기">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[#117539] text-[14px] text-left whitespace-nowrap" data-node-id="I394:2011;519:2126">
              로그인으로 돌아가기
            </p>
          </a>
        </div>
      </div>
    </div>
  );
}

return Component;
})();

export const screens = {"389:11494":S389_11494,"389:11569":S389_11569,"389:11601":S389_11601,"389:11543":S389_11543,"469:1782":S469_1782,"389:11555":S389_11555,"389:12617":S389_12617,"389:12604":S389_12604,"389:12591":S389_12591};
