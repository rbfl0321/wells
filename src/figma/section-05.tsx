import React from "react";
// Wells design components: native editable JSX from the corresponding Figma screens.
// 로그인 [모바일] · Figma 389:12439
const S389_12439 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const img202610261241171 = `${assetPathPrefix}/23668469c56f646b.png`;
const imgPath = `${assetPathPrefix}/5d595a27db6f5ebd.svg`;
const imgWells = `${assetPathPrefix}/7660e8e95d3a0068.svg`;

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

type WellsFormLabeledInputProps = {
  className?: string;
  type?: "Email";
};

function WellsFormLabeledInput({ className, type = "Email" }: WellsFormLabeledInputProps) {
  return (
    <div className={className || "content-stretch flex flex-col gap-[7px] items-start overflow-clip relative w-[330px]"} data-node-id="394:2017">
      <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[#202d25] text-[12px] whitespace-nowrap" data-node-id="394:2014">
        이메일
      </p>
      <div className="bg-[#f3f5f4] border border-[#dbe5db] border-solid content-stretch flex flex-col items-start overflow-clip p-[14px] relative rounded-[12px] shrink-0 w-[330px]" data-node-id="394:2015" data-name="이메일 입력">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[13px] whitespace-nowrap" data-node-id="394:2016">
          이메일 주소를 입력해주세요
        </p>
      </div>
    </div>
  );
}

function Component() {
  return (
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="389:12439" data-name="로그인 [모바일]">
      <div className="[word-break:break-word] absolute content-stretch flex gap-[12px] items-center left-[24px] text-[#202d25] top-[28px] w-[342px]" data-node-id="650:1899" data-name="Wells / Navigation / Screen Header">
        <a className="block cursor-pointer font-['Noto_Sans_KR:Regular'] font-normal leading-[0] relative shrink-0 text-[22px] whitespace-nowrap" data-node-id="I650:1899;394:2396">
          <p className="leading-[1.5]">‹</p>
        </a>
        <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] relative shrink-0 text-[18px] text-center w-[310px]" data-node-id="I650:1899;394:2397">
          로그인
        </p>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[16px] items-start left-[24px] overflow-clip p-[6px] rounded-[28px] top-[201px] w-[342px]" data-node-id="389:12442" data-name="계정 입력 카드">
        <WellsFormLabeledInput className="content-stretch cursor-pointer flex flex-col gap-[7px] items-start overflow-clip relative shrink-0 w-full" />
        <a className="content-stretch cursor-pointer flex flex-col gap-[7px] items-start overflow-clip relative shrink-0 w-[330px]" data-node-id="394:2027" data-name="비밀번호">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[#202d25] text-[12px] text-left whitespace-nowrap" data-node-id="I394:2027;394:2014">
            비밀번호
          </p>
          <div className="bg-[#f3f5f4] border border-[#dbe5db] border-solid content-stretch flex flex-col items-start overflow-clip p-[14px] relative rounded-[12px] shrink-0 w-[330px]" data-node-id="I394:2027;394:2015" data-name="이메일 입력">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[13px] text-left whitespace-nowrap" data-node-id="I394:2027;394:2016">
              비밀번호를 입력해주세요
            </p>
          </div>
        </a>
        <a className="[word-break:break-word] block cursor-pointer font-['Noto_Sans_KR:Regular'] font-normal leading-[0] relative shrink-0 text-[#59665d] text-[11px] whitespace-nowrap" data-node-id="389:12451">
          <p className="leading-[1.5]">비밀번호를 잊으셨나요?</p>
        </a>
        <a className="bg-[var(--surface-disabled,#e1e6e2)] content-stretch cursor-pointer flex h-[49px] items-center justify-center relative rounded-[25px] shrink-0 w-[330px]" data-node-id="394:2034" data-name="로그인하기">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[22px] relative shrink-0 text-[14px] text-[color:var(--text-secondary,#5b6b62)] text-left tracking-[-2%] whitespace-nowrap" data-node-id="I394:2034;524:2232">
            로그인하기
          </p>
        </a>
      </div>
      <WellsAuthWelcomeHeading className="[word-break:break-word] absolute content-stretch flex flex-col gap-[10px] items-start leading-[normal] left-[24px] top-[112px] w-[342px]" />
      <div className="absolute content-stretch flex flex-col items-center left-[24px] overflow-clip top-[738px] w-[342px]" data-node-id="529:2561" data-name="Help">
        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#117539] text-[10px] whitespace-nowrap" data-node-id="529:2562">
          YOUR LITTLE GREEN WORLD
        </p>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[20px] items-center left-[24px] top-[499px] w-[342px]" data-node-id="389:12459">
        <div className="content-stretch flex flex-col items-center overflow-clip relative shrink-0 w-[330px]" data-node-id="389:12460" data-name="간편 로그인">
          <div className="content-stretch flex flex-col gap-[8px] items-center overflow-clip relative shrink-0 w-[330px]" data-node-id="389:12461" data-name="간편 로그인">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[11px] whitespace-nowrap" data-node-id="389:12462">
              또는 간편하게 로그인
            </p>
            <WellsAuthSocialSignInButton className="bg-[#fee500] content-stretch cursor-pointer flex flex-col items-center overflow-clip px-[12px] py-[9px] relative rounded-[10px] shrink-0 w-[330px]" provider="Kakao continue" />
            <WellsAuthSocialSignInButton className="bg-[#03c75a] content-stretch cursor-pointer flex flex-col items-center overflow-clip px-[12px] py-[9px] relative rounded-[10px] shrink-0 w-[330px]" />
            <WellsAuthSocialSignInButton className="bg-white border border-[#dae4da] border-solid content-stretch cursor-pointer flex flex-col items-center overflow-clip px-[12px] py-[9px] relative rounded-[10px] shrink-0 w-[330px]" provider="Google" />
          </div>
        </div>
        <WellsAuthSwitchPrompt className="content-stretch flex flex-col items-center overflow-clip relative shrink-0 w-full" />
      </div>
    </div>
  );
}

return Component;
})();
// 로그인 (1) 이메일 오류 [모바일] · Figma 389:12361
const S389_12361 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const img202610261241171 = `${assetPathPrefix}/23668469c56f646b.png`;
const imgPath = `${assetPathPrefix}/5d595a27db6f5ebd.svg`;
const imgWells = `${assetPathPrefix}/7660e8e95d3a0068.svg`;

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

type WellsFormInputFieldProps = {
  className?: string;
  type?: "Email error" | "Password filled";
};

function WellsFormInputField({ className, type = "Email error" }: WellsFormInputFieldProps) {
  const isPasswordFilled = type === "Password filled";
  return (
    <div className={className || `border-solid content-stretch flex flex-col items-start overflow-clip p-[14px] relative rounded-[12px] w-[330px] ${isPasswordFilled ? "bg-[#f3f5f4] border border-[#dbe5db]" : "bg-[#fff9f7] border-[#ff382f] border-[1.3px]"}`} id={isPasswordFilled ? "node-394_2076" : "node-394_2071"}>
      <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#202d25] text-[13px] whitespace-nowrap" id={isPasswordFilled ? "node-394_2075" : "node-394_2070"}>
        {isPasswordFilled ? "••••••••" : "minifarm.example.com"}
      </p>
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
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="389:12361" data-name="로그인 (1) 이메일 오류 [모바일]">
      <div className="[word-break:break-word] absolute content-stretch flex gap-[12px] items-center left-[24px] text-[#202d25] top-[28px] w-[342px]" data-node-id="650:1903" data-name="Wells / Navigation / Screen Header">
        <a className="block cursor-pointer font-['Noto_Sans_KR:Regular'] font-normal leading-[0] relative shrink-0 text-[22px] whitespace-nowrap" data-node-id="I650:1903;394:2396">
          <p className="leading-[1.5]">‹</p>
        </a>
        <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] relative shrink-0 text-[18px] text-center w-[310px]" data-node-id="I650:1903;394:2397">
          로그인
        </p>
      </div>
      <div className="absolute content-stretch flex flex-col items-center left-[24px] overflow-clip top-[738px] w-[342px]" data-node-id="529:2567" data-name="Help">
        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#117539] text-[10px] whitespace-nowrap" data-node-id="529:2568">
          YOUR LITTLE GREEN WORLD
        </p>
      </div>
      <WellsAuthWelcomeHeading className="[word-break:break-word] absolute content-stretch flex flex-col gap-[10px] items-start leading-[normal] left-[24px] top-[112px] w-[342px]" />
      <div className="absolute content-stretch flex flex-col gap-[16px] items-start left-[24px] overflow-clip p-[6px] rounded-[28px] top-[201px] w-[342px]" data-node-id="389:12369" data-name="계정 입력 카드">
        <div className="h-[100.6px] relative shrink-0 w-[330px]" data-node-id="649:1838" data-name="이메일">
          <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Medium'] font-medium h-[18px] leading-[16px] left-0 text-[12px] text-[color:var(--text-ink,#28352b)] top-0 tracking-[-1%] w-[34px]" data-node-id="I649:1838;3:378">
            이메일
          </p>
          <a className="absolute block cursor-pointer h-[50.6px] left-0 rounded-[12px] top-[25px] w-[330px]" data-node-id="I649:1838;3:379" data-name="이메일 입력">
            <WellsFormInputField className="absolute bg-[#fff9f7] border-[#ff382f] border-[1.3px] border-solid content-stretch flex flex-col items-start left-0 overflow-clip p-[14px] rounded-[12px] top-0 w-[330px]" />
          </a>
          <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal h-[18px] leading-[16px] left-0 text-[#ff382f] text-[11px] top-[82.6px] tracking-[-1%] w-[330px]" data-node-id="I649:1838;3:381">
            이메일 형식을 확인해주세요. 예: name@email.com
          </p>
        </div>
        <div className="content-stretch flex flex-col gap-[7px] items-start overflow-clip relative shrink-0 w-[330px]" data-node-id="389:12375" data-name="비밀번호">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[#202d25] text-[12px] whitespace-nowrap" data-node-id="389:12376">
            비밀번호
          </p>
          <WellsFormInputField className="bg-[#f3f5f4] border border-[#dbe5db] border-solid content-stretch flex flex-col items-start overflow-clip p-[14px] relative rounded-[12px] shrink-0 w-full" type="Password filled" />
        </div>
        <a className="[word-break:break-word] block cursor-pointer font-['Noto_Sans_KR:Regular'] font-normal leading-[0] relative shrink-0 text-[#59665d] text-[11px] whitespace-nowrap" data-node-id="389:12379">
          <p className="leading-[1.5]">비밀번호를 잊으셨나요?</p>
        </a>
        <a className="bg-[#14452b] content-stretch cursor-pointer flex h-[49px] items-center justify-center relative rounded-[25px] shrink-0 w-[330px]" data-node-id="394:2082" data-name="로그인하기">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[14px] text-[color:var(--color-white,white)] text-left whitespace-nowrap" data-node-id="I394:2082;519:2120">
            다시 로그인하기
          </p>
        </a>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[20px] items-center left-[24px] top-[522px] w-[342px]" data-node-id="389:12382">
        <div className="content-stretch flex flex-col items-center overflow-clip relative shrink-0 w-[330px]" data-node-id="389:12383" data-name="간편 로그인">
          <div className="content-stretch flex flex-col gap-[8px] items-center overflow-clip relative shrink-0 w-[330px]" data-node-id="389:12384" data-name="간편 로그인">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[11px] whitespace-nowrap" data-node-id="389:12385">
              또는 간편하게 로그인
            </p>
            <WellsAuthSocialSignInButton className="bg-[#fee500] content-stretch cursor-pointer flex flex-col items-center overflow-clip px-[12px] py-[9px] relative rounded-[10px] shrink-0 w-[330px]" provider="Kakao continue" />
            <WellsAuthSocialSignInButton className="bg-[#03c75a] content-stretch cursor-pointer flex flex-col items-center overflow-clip px-[12px] py-[9px] relative rounded-[10px] shrink-0 w-[330px]" />
            <WellsAuthSocialSignInButton className="bg-white border border-[#dae4da] border-solid content-stretch cursor-pointer flex flex-col items-center overflow-clip px-[12px] py-[9px] relative rounded-[10px] shrink-0 w-[330px]" provider="Google" />
          </div>
        </div>
        <WellsAuthSwitchPrompt className="content-stretch cursor-pointer flex flex-col items-center overflow-clip relative shrink-0 w-full" />
      </div>
    </div>
  );
}

return Component;
})();
// 로그인 (2) 비밀번호 오류 [모바일] · Figma 389:12400
const S389_12400 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const img202610261241171 = `${assetPathPrefix}/23668469c56f646b.png`;
const imgPath = `${assetPathPrefix}/5d595a27db6f5ebd.svg`;
const imgWells = `${assetPathPrefix}/7660e8e95d3a0068.svg`;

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

function Component() {
  return (
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="389:12400" data-name="로그인 (2) 비밀번호 오류 [모바일]">
      <div className="[word-break:break-word] absolute content-stretch flex gap-[12px] items-center left-[24px] text-[#202d25] top-[28px] w-[342px]" data-node-id="650:1907" data-name="Wells / Navigation / Screen Header">
        <a className="block cursor-pointer font-['Noto_Sans_KR:Regular'] font-normal leading-[0] relative shrink-0 text-[22px] whitespace-nowrap" data-node-id="I650:1907;394:2396">
          <p className="leading-[1.5]">‹</p>
        </a>
        <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] relative shrink-0 text-[18px] text-center w-[310px]" data-node-id="I650:1907;394:2397">
          로그인
        </p>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[16px] items-start left-[24px] overflow-clip p-[6px] rounded-[28px] top-[201px] w-[342px]" data-node-id="389:12403" data-name="계정 입력 카드">
        <div className="content-stretch flex flex-col gap-[7px] items-start overflow-clip relative shrink-0 w-full" data-node-id="389:12404" data-name="이메일">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[#202d25] text-[12px] whitespace-nowrap" data-node-id="389:12405">
            이메일
          </p>
          <div className="bg-[#f3f5f4] border border-[#dbe5db] border-solid content-stretch flex flex-col items-start overflow-clip p-[14px] relative rounded-[12px] shrink-0 w-[330px]" data-node-id="394:2100" data-name="이메일 입력">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#202d25] text-[13px] whitespace-nowrap" data-node-id="I394:2100;394:2075">
              minifarm@example.com
            </p>
          </div>
        </div>
        <div className="h-[100.6px] relative shrink-0 w-[330px]" data-node-id="649:1844" data-name="비밀번호">
          <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Medium'] font-medium h-[18px] leading-[16px] left-0 text-[12px] text-[color:var(--text-ink,#28352b)] top-0 tracking-[-1%] w-[45px]" data-node-id="I649:1844;3:383">
            비밀번호
          </p>
          <a className="absolute block cursor-pointer h-[50.6px] left-0 rounded-[12px] top-[25px] w-[330px]" data-node-id="I649:1844;3:384" data-name="비밀번호 입력">
            <div className="absolute bg-[#fff9f7] border-[#ff382f] border-[1.3px] border-solid content-stretch flex flex-col items-start left-0 overflow-clip p-[14px] rounded-[12px] top-0 w-[330px]" data-node-id="I649:1844;650:1969" data-name="Wells / Form / Input Field">
              <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#202d25] text-[13px] text-left whitespace-nowrap" data-node-id="I649:1844;650:1969;394:2070">
                ••••••••
              </p>
            </div>
          </a>
          <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal h-[18px] leading-[16px] left-0 text-[#ff382f] text-[11px] top-[82.6px] tracking-[-1%] w-[330px]" data-node-id="I649:1844;3:386">
            비밀번호가 일치하지 않아요. 다시 입력해주세요.
          </p>
        </div>
        <a className="[word-break:break-word] block cursor-pointer font-['Noto_Sans_KR:Regular'] font-normal leading-[0] relative shrink-0 text-[#59665d] text-[11px] whitespace-nowrap" data-node-id="389:12413">
          <p className="leading-[1.5]">비밀번호를 잊으셨나요?</p>
        </a>
        <a className="bg-[#14452b] content-stretch cursor-pointer flex h-[49px] items-center justify-center relative rounded-[25px] shrink-0 w-[330px]" data-node-id="394:2107" data-name="로그인하기">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[14px] text-[color:var(--color-white,white)] text-left whitespace-nowrap" data-node-id="I394:2107;519:2120">
            다시 로그인하기
          </p>
        </a>
      </div>
      <div className="absolute content-stretch flex flex-col items-center left-[24px] overflow-clip top-[738px] w-[342px]" data-node-id="529:2573" data-name="Help">
        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#117539] text-[10px] whitespace-nowrap" data-node-id="529:2574">
          YOUR LITTLE GREEN WORLD
        </p>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[20px] items-center left-[24px] top-[522px] w-[342px]" data-node-id="389:12418">
        <div className="content-stretch flex flex-col items-center overflow-clip relative shrink-0 w-[330px]" data-node-id="389:12419" data-name="간편 로그인">
          <div className="content-stretch flex flex-col gap-[8px] items-center overflow-clip relative shrink-0 w-[330px]" data-node-id="389:12420" data-name="간편 로그인">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[11px] whitespace-nowrap" data-node-id="389:12421">
              또는 간편하게 로그인
            </p>
            <WellsAuthSocialSignInButton className="bg-[#fee500] content-stretch cursor-pointer flex flex-col items-center overflow-clip px-[12px] py-[9px] relative rounded-[10px] shrink-0 w-[330px]" provider="Kakao continue" />
            <WellsAuthSocialSignInButton className="bg-[#03c75a] content-stretch cursor-pointer flex flex-col items-center overflow-clip px-[12px] py-[9px] relative rounded-[10px] shrink-0 w-[330px]" />
            <WellsAuthSocialSignInButton className="bg-white border border-[#dae4da] border-solid content-stretch cursor-pointer flex flex-col items-center overflow-clip px-[12px] py-[9px] relative rounded-[10px] shrink-0 w-[330px]" provider="Google" />
          </div>
        </div>
        <WellsAuthSwitchPrompt className="content-stretch cursor-pointer flex flex-col items-center overflow-clip relative shrink-0 w-full" />
      </div>
      <WellsAuthWelcomeHeading className="[word-break:break-word] absolute content-stretch flex flex-col gap-[10px] items-start leading-[normal] left-[24px] top-[112px] w-[342px]" />
    </div>
  );
}

return Component;
})();
// 로그인 (3) 입력 완료 [모바일] · Figma 468:1617
const S468_1617 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const img202610261241171 = `${assetPathPrefix}/23668469c56f646b.png`;
const imgPath = `${assetPathPrefix}/5d595a27db6f5ebd.svg`;
const imgWells = `${assetPathPrefix}/7660e8e95d3a0068.svg`;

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

type WellsFormInputFieldProps = {
  className?: string;
  type?: "Password filled";
};

function WellsFormInputField({ className, type = "Password filled" }: WellsFormInputFieldProps) {
  return (
    <div className={className || "bg-[#f3f5f4] border border-[#dbe5db] border-solid content-stretch flex flex-col items-start overflow-clip p-[14px] relative rounded-[12px] w-[330px]"} data-node-id="394:2076">
      <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#202d25] text-[13px] whitespace-nowrap" data-node-id="394:2075">
        ••••••••
      </p>
    </div>
  );
}

function Component() {
  return (
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="468:1617" data-name="로그인 (3) 입력 완료 [모바일]">
      <div className="[word-break:break-word] absolute content-stretch flex gap-[12px] items-center left-[24px] text-[#202d25] top-[28px] w-[342px]" data-node-id="650:1911" data-name="Wells / Navigation / Screen Header">
        <a className="block cursor-pointer font-['Noto_Sans_KR:Regular'] font-normal leading-[0] relative shrink-0 text-[22px] whitespace-nowrap" data-node-id="I650:1911;394:2396">
          <p className="leading-[1.5]">‹</p>
        </a>
        <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] relative shrink-0 text-[18px] text-center w-[310px]" data-node-id="I650:1911;394:2397">
          로그인
        </p>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[16px] items-start left-[24px] overflow-clip p-[6px] rounded-[28px] top-[201px] w-[342px]" data-node-id="468:1620" data-name="계정 입력 카드">
        <div className="content-stretch flex flex-col gap-[7px] items-start overflow-clip relative shrink-0 w-full" data-node-id="468:1621" data-name="이메일">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[#202d25] text-[12px] whitespace-nowrap" data-node-id="468:1622">
            이메일
          </p>
          <div className="bg-[#f3f5f4] border border-[#dbe5db] border-solid content-stretch flex flex-col items-start overflow-clip p-[14px] relative rounded-[12px] shrink-0 w-[330px]" data-node-id="468:1623" data-name="이메일 입력">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#202d25] text-[13px] whitespace-nowrap" data-node-id="I468:1623;394:2075">
              minifarm@example.com
            </p>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[7px] items-start overflow-clip relative shrink-0 w-[330px]" data-node-id="468:1624" data-name="비밀번호">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[#202d25] text-[12px] whitespace-nowrap" data-node-id="468:1625">
            비밀번호
          </p>
          <WellsFormInputField className="bg-[#f3f5f4] border border-[#dbe5db] border-solid content-stretch flex flex-col items-start overflow-clip p-[14px] relative rounded-[12px] shrink-0 w-full" />
        </div>
        <a className="[word-break:break-word] block cursor-pointer font-['Noto_Sans_KR:Regular'] font-normal leading-[0] relative shrink-0 text-[#59665d] text-[11px] whitespace-nowrap" data-node-id="468:1628">
          <p className="leading-[1.5]">비밀번호를 잊으셨나요?</p>
        </a>
        <a className="bg-[#14452b] content-stretch cursor-pointer flex h-[49px] items-center justify-center relative rounded-[25px] shrink-0 w-[330px]" data-node-id="468:1629" data-name="로그인하기">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[14px] text-[color:var(--color-white,white)] text-left whitespace-nowrap" data-node-id="I468:1629;519:2120">
            로그인하기
          </p>
        </a>
      </div>
      <div className="absolute content-stretch flex flex-col items-center left-[24px] overflow-clip top-[738px] w-[342px]" data-node-id="529:2579" data-name="Help">
        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#117539] text-[10px] whitespace-nowrap" data-node-id="529:2580">
          YOUR LITTLE GREEN WORLD
        </p>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[20px] items-center left-[24px] top-[522px] w-[342px]" data-node-id="468:1631">
        <div className="content-stretch flex flex-col items-center overflow-clip relative shrink-0 w-[330px]" data-node-id="468:1632" data-name="간편 로그인">
          <div className="content-stretch flex flex-col gap-[8px] items-center overflow-clip relative shrink-0 w-[330px]" data-node-id="468:1633" data-name="간편 로그인">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[11px] whitespace-nowrap" data-node-id="468:1634">
              또는 간편하게 로그인
            </p>
            <WellsAuthSocialSignInButton className="bg-[#fee500] content-stretch cursor-pointer flex flex-col items-center overflow-clip px-[12px] py-[9px] relative rounded-[10px] shrink-0 w-[330px]" provider="Kakao continue" />
            <WellsAuthSocialSignInButton className="bg-[#03c75a] content-stretch cursor-pointer flex flex-col items-center overflow-clip px-[12px] py-[9px] relative rounded-[10px] shrink-0 w-[330px]" />
            <WellsAuthSocialSignInButton className="bg-white border border-[#dae4da] border-solid content-stretch cursor-pointer flex flex-col items-center overflow-clip px-[12px] py-[9px] relative rounded-[10px] shrink-0 w-[330px]" provider="Google" />
          </div>
        </div>
        <WellsAuthSwitchPrompt className="content-stretch cursor-pointer flex flex-col items-center overflow-clip relative shrink-0 w-full" />
      </div>
      <WellsAuthWelcomeHeading className="[word-break:break-word] absolute content-stretch flex flex-col gap-[10px] items-start leading-[normal] left-[24px] top-[112px] w-[342px]" />
    </div>
  );
}

return Component;
})();
// 로그인 (4) 완료 [모바일] · Figma 389:12348
const S389_12348 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const img = `${assetPathPrefix}/67166fd24a8df890.png`;

function Component() {
  return (
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="389:12348" data-name="로그인 (4) 완료 [모바일]">
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] left-[151.5px] text-[#202d25] text-[18px] top-[35px] whitespace-nowrap" data-node-id="389:12349">
        로그인 완료
      </p>
      <div className="absolute content-stretch flex flex-col gap-[30px] items-start left-[30px] top-[171px] w-[330px]" data-node-id="389:12350">
        <div className="content-stretch flex flex-col gap-[12px] items-center relative shrink-0 w-full" data-node-id="389:12351">
          <div className="relative shrink-0 size-[170px]" data-node-id="394:2127" data-name="ChatGPT 이미지 2026년 10월 23일 오전 11_45_33-4 1">
            <div className="absolute left-0 size-[170px] top-0" data-node-id="I394:2127;394:3160" data-name="팜이">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img} />
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-center justify-center overflow-clip p-[20px] relative rounded-[24px] shrink-0 w-full" data-node-id="389:12353" data-name="환영 안내">
            <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] relative shrink-0 text-[#202d25] text-[24px] whitespace-nowrap" data-node-id="389:12354">
              로그인 완료
            </p>
            <div className="font-['Noto_Sans_KR:Regular'] font-normal leading-[0] relative shrink-0 text-[#59665d] text-[14px] text-center w-[290px]" data-node-id="389:12355">
              <p className="leading-[1.5] mb-0">궁금했던 식물 이야기부터 오늘의 일상까지</p>
              <p className="leading-[1.5]">언제든 편하게 물어보세요.</p>
            </div>
          </div>
        </div>
        <div className="content-stretch cursor-pointer flex flex-col gap-[20px] items-start overflow-clip relative shrink-0 w-full" data-node-id="389:12356" data-name="계정 안내">
          <a className="bg-[var(--color-ui-deep-forest,#14452b)] content-stretch flex h-[45px] items-center justify-center relative rounded-[44px] shrink-0 w-[330px]" data-node-id="394:2132" data-name="팜이와 대화 시작하기">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[14px] text-left text-white whitespace-nowrap" data-node-id="I394:2132;519:2120">
              홈 화면으로
            </p>
          </a>
          <a className="border border-[var(--chat-accent,#228b38)] border-solid content-stretch flex h-[47px] items-center justify-center relative rounded-[25px] shrink-0 w-[330px]" data-node-id="394:2135" data-name="내 미니팜 등록하기">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[#117539] text-[14px] text-left whitespace-nowrap" data-node-id="I394:2135;519:2126">
              내 미니팜 등록하기
            </p>
          </a>
        </div>
      </div>
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] left-[129px] text-[#117539] text-[10px] top-[739px] whitespace-nowrap" data-node-id="470:5018">
        YOUR LITTLE GREEN WORLD
      </p>
    </div>
  );
}

return Component;
})();
// 비밀번호 찾기 (5) 이메일 입력 [모바일] · Figma 389:12571
const S389_12571 = (() => {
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
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="389:12571" data-name="비밀번호 찾기 (5) 이메일 입력 [모바일]">
      <div className="[word-break:break-word] absolute content-stretch flex gap-[12px] items-center left-[24px] text-[#202d25] top-[28px] w-[342px]" data-node-id="650:1915" data-name="Wells / Navigation / Screen Header">
        <button className="block cursor-pointer font-['Noto_Sans_KR:Regular'] font-normal leading-[0] relative shrink-0 text-[22px] text-left whitespace-nowrap" data-node-id="I650:1915;394:2396">
          <p className="leading-[1.5]">‹</p>
        </button>
        <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] relative shrink-0 text-[18px] text-center w-[310px]" data-node-id="I650:1915;394:2397">
          비밀번호 찾기
        </p>
      </div>
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] left-[129px] text-[#117539] text-[10px] top-[739px] whitespace-nowrap" data-node-id="389:12574">
        YOUR LITTLE GREEN WORLD
      </p>
      <div className="absolute content-stretch flex flex-col gap-[10px] items-start left-[24px] top-[112px] w-[342px]" data-node-id="389:12575">
        <Wells342X
          className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full"
          title="비밀번호를
잊으셨나요?"
        />
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[13px] w-full" data-node-id="389:12578">
          가입한 이메일로 재설정 링크를 보내드릴게요.
        </p>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[24px] items-start left-[30px] overflow-clip top-[254px] w-[330px]" data-node-id="389:12579" data-name="비밀번호 재설정 입력">
        <div className="content-stretch flex flex-col gap-[7px] items-start overflow-clip relative shrink-0 w-full" data-node-id="389:12580" data-name="이메일">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[#202d25] text-[12px] whitespace-nowrap" data-node-id="389:12581">
            이메일
          </p>
          <div className="bg-[#f3f5f4] border border-[#dbe5db] border-solid content-stretch flex flex-col items-start overflow-clip p-[14px] relative rounded-[12px] shrink-0 w-[330px]" data-node-id="394:2140" data-name="이메일 입력">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[13px] whitespace-nowrap" data-node-id="I394:2140;394:1782">
              가입한 이메일 주소
            </p>
          </div>
        </div>
        <a className="bg-[var(--color-ui-deep-forest,#14452b)] content-stretch cursor-pointer flex h-[45px] items-center justify-center relative rounded-[44px] shrink-0 w-[330px]" data-node-id="394:2145" data-name="재설정 링크 보내기">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[14px] text-left text-white whitespace-nowrap" data-node-id="I394:2145;519:2120">
            재설정 링크 보내기
          </p>
        </a>
        <div className="[word-break:break-word] bg-[#ffffffcc] content-stretch flex flex-col gap-[8px] items-start overflow-clip p-[18px] relative rounded-[12px] shrink-0 w-[330px]" data-node-id="389:12586" data-name="소셜 계정 안내">
          <p className="font-['Noto_Sans_KR:Bold'] font-bold h-[20px] leading-[1.5] relative shrink-0 text-[#202d25] text-[14px] w-[294px]" data-node-id="389:12587">
            소셜 계정으로 가입하셨나요?
          </p>
          <div className="font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[0] relative shrink-0 text-[#59665d] text-[12px] w-[294px]" data-node-id="389:12588">
            <p className="leading-[1.5] mb-0">카카오·네이버·Google로 가입했다면</p>
            <p className="leading-[1.5]">로그인 화면에서 해당 버튼을 이용해주세요.</p>
          </div>
        </div>
        <a className="border border-[var(--chat-accent,#228b38)] border-solid content-stretch cursor-pointer flex h-[47px] items-center justify-center relative rounded-[25px] shrink-0 w-[330px]" data-node-id="394:2148" data-name="로그인으로 돌아가기">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[#117539] text-[14px] text-left whitespace-nowrap" data-node-id="I394:2148;519:2126">
            로그인으로 돌아가기
          </p>
        </a>
      </div>
    </div>
  );
}

return Component;
})();
// 비밀번호 찾기 (6) 메일 발송 안내 [모바일] · Figma 389:12558
const S389_12558 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const img = `${assetPathPrefix}/67166fd24a8df890.png`;

type WellsFormEmailCorrectionProps = {
  className?: string;
  type?: "Button";
};

function WellsFormEmailCorrection({ className, type = "Button" }: WellsFormEmailCorrectionProps) {
  return (
    <div className={className || "border border-[var(--chat-accent,#228b38)] border-solid content-stretch flex flex-col items-center overflow-clip p-[12px] relative rounded-[25px] w-[330px]"} data-node-id="394:2160">
      <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[#117539] text-[14px] w-[123px]" data-node-id="394:2159">
        이메일 다시 입력하기
      </p>
    </div>
  );
}

function Component() {
  return (
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="389:12558" data-name="비밀번호 찾기 (6) 메일 발송 안내 [모바일]">
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] left-[129px] text-[#117539] text-[10px] top-[738px] whitespace-nowrap" data-node-id="389:12559">
        YOUR LITTLE GREEN WORLD
      </p>
      <div className="absolute content-stretch flex flex-col gap-[30px] items-start left-[30px] top-[151px] w-[330px]" data-node-id="389:12560">
        <div className="content-stretch flex flex-col gap-[12px] items-center relative shrink-0 w-full" data-node-id="389:12561">
          <div className="relative shrink-0 size-[170px]" data-node-id="394:2150" data-name="ChatGPT 이미지 2026년 10월 23일 오전 11_45_33-4 1">
            <div className="absolute left-0 size-[170px] top-0" data-node-id="I394:2150;394:3160" data-name="팜이">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img} />
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-center justify-center overflow-clip p-[20px] relative rounded-[24px] shrink-0 text-center w-full" data-node-id="389:12563" data-name="환영 안내">
            <p className="font-['Noto_Sans_KR:Bold'] font-bold h-[40px] leading-[1.5] relative shrink-0 text-[#202d25] text-[23px] w-[290px]" data-node-id="389:12564">
              메일함을 확인해주세요
            </p>
            <div className="font-['Noto_Sans_KR:Regular'] font-normal h-[60px] leading-[0] relative shrink-0 text-[#59665d] text-[13px] w-[290px]" data-node-id="389:12565">
              <p className="leading-[1.5] mb-0">가입된 이메일이라면 재설정 링크가 전송돼요.</p>
              <p className="leading-[1.5]">메일이 보이지 않으면 스팸함도 확인해주세요.</p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[20px] items-start overflow-clip relative shrink-0 w-full" data-node-id="389:12566" data-name="계정 안내">
          <a className="bg-[var(--color-ui-deep-forest,#14452b)] content-stretch cursor-pointer flex h-[45px] items-center justify-center relative rounded-[44px] shrink-0 w-[330px]" data-node-id="394:2155" data-name="로그인으로 돌아가기">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[14px] text-left text-white whitespace-nowrap" data-node-id="I394:2155;519:2120">
              로그인으로 돌아가기
            </p>
          </a>
          <WellsFormEmailCorrection className="border border-[var(--chat-accent,#228b38)] border-solid content-stretch cursor-pointer flex flex-col items-center overflow-clip p-[12px] relative rounded-[25px] shrink-0 w-[330px]" />
        </div>
      </div>
    </div>
  );
}

return Component;
})();

export const screens = {"389:12439":S389_12439,"389:12361":S389_12361,"389:12400":S389_12400,"468:1617":S468_1617,"389:12348":S389_12348,"389:12571":S389_12571,"389:12558":S389_12558};
