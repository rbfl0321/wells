import React from "react";
// Wells design components: native editable JSX from the corresponding Figma screens.
// 카카오 로그인 [모바일] · Figma 389:11713
const S389_11713 = (() => {
type WellsAuthSocialSignInButtonProps = {
  className?: string;
  provider?: "Kakao Talk" | "Kakao";
};

function WellsAuthSocialSignInButton({ className, provider = "Kakao" }: WellsAuthSocialSignInButtonProps) {
  const isKakaoTalk = provider === "Kakao Talk";
  return (
    <div className={className || `content-stretch flex flex-col h-[50px] items-center justify-center overflow-clip px-[12px] py-[9px] relative rounded-[10px] w-[342px] ${isKakaoTalk ? "bg-[#f2f2f2]" : "bg-[#fee500]"}`} id={isKakaoTalk ? "node-394_1766" : "node-394_1758"}>
      <div className="content-stretch flex items-center justify-center relative shrink-0" id={isKakaoTalk ? "node-394_1764" : "node-394_1756"}>
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[#191919] text-[13px] whitespace-nowrap" id={isKakaoTalk ? "node-394_1765" : "node-394_1757"}>
          {isKakaoTalk ? "카카오톡으로 로그인" : "로그인"}
        </p>
      </div>
    </div>
  );
}

type WellsFormInputFieldProps = {
  className?: string;
  placeholder?: string;
  type?: "Kakao account";
};

function WellsFormInputField({ className, placeholder = "카카오메일 아이디, 이메일, 전화번호", type = "Kakao account" }: WellsFormInputFieldProps) {
  return (
    <div className={className || "bg-white border border-[#dbdbdb] border-solid content-stretch flex flex-col h-[54px] items-start justify-center overflow-clip px-[16px] relative rounded-[8px] w-[342px]"} data-node-id="394:1747">
      <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[normal] relative shrink-0 text-[#59665d] text-[14px] w-[310px]" data-node-id="394:1746">
        {placeholder}
      </p>
    </div>
  );
}

function Component() {
  return (
    <div className="bg-white relative size-full" data-node-id="389:11713" data-name="카카오 로그인 [모바일]">
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold h-[20px] leading-[normal] left-[24px] text-[#202d25] text-[26px] top-[34px] w-[342px]" data-node-id="389:11714">
        kakao
      </p>
      <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[20px] items-start leading-[normal] left-[24px] top-[127px] w-[342px]" data-node-id="389:11715">
        <p className="font-['Noto_Sans_KR:Bold'] font-bold h-[20px] relative shrink-0 text-[#202d25] text-[23px] w-full" data-node-id="389:11716">
          카카오계정으로 로그인
        </p>
        <p className="font-['Noto_Sans_KR:Regular'] font-normal h-[20px] relative shrink-0 text-[#59665d] text-[13px] w-full" data-node-id="389:11717">
          웰스 미니팜으로 계속합니다.
        </p>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[16px] items-start left-[24px] overflow-clip top-[245px] w-[342px]" data-node-id="389:11718" data-name="카카오 로그인 폼">
        <WellsFormInputField className="bg-white border border-[#dbdbdb] border-solid content-stretch flex flex-col h-[54px] items-start justify-center overflow-clip px-[16px] relative rounded-[8px] shrink-0 w-[342px]" />
        <WellsFormInputField className="bg-white border border-[#dbdbdb] border-solid content-stretch flex flex-col h-[54px] items-start justify-center overflow-clip px-[16px] relative rounded-[8px] shrink-0 w-[342px]" placeholder="비밀번호" />
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[normal] relative shrink-0 text-[#59665d] text-[12px] w-[342px] whitespace-pre-wrap" data-node-id="389:11723">{`□  로그인 상태 유지`}</p>
        <WellsAuthSocialSignInButton className="bg-[#fee500] content-stretch cursor-pointer flex flex-col h-[50px] items-center justify-center overflow-clip px-[12px] py-[9px] relative rounded-[10px] shrink-0 w-[342px]" />
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[normal] relative shrink-0 text-[#59665d] text-[12px] w-[342px]" data-node-id="389:11727">
          또는
        </p>
        <WellsAuthSocialSignInButton className="bg-[#f2f2f2] content-stretch cursor-pointer flex flex-col h-[50px] items-center justify-center overflow-clip px-[12px] py-[9px] relative rounded-[10px] shrink-0 w-[342px]" provider="Kakao Talk" />
      </div>
      <a className="[word-break:break-word] absolute block cursor-pointer font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[0] left-[24px] text-[#59665d] text-[12px] top-[638px] w-[342px]" data-node-id="389:11731">
        <p className="leading-[normal] whitespace-pre-wrap">{`카카오계정 찾기  ·  비밀번호 찾기`}</p>
      </a>
    </div>
  );
}

return Component;
})();
// 카카오 정보 (1) 제공 동의 [모바일] · Figma 389:11732
const S389_11732 = (() => {
function Component() {
  return (
    <div className="bg-white relative size-full" data-node-id="389:11732" data-name="카카오 정보 (1) 제공 동의 [모바일]">
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold h-[20px] leading-[normal] left-[24px] text-[#202d25] text-[26px] top-[34px] w-[342px]" data-node-id="389:11733">
        kakao
      </p>
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold h-[20px] leading-[normal] left-[24px] text-[#202d25] text-[24px] top-[125px] w-[342px]" data-node-id="389:11734">
        웰스 미니팜
      </p>
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold h-[20px] leading-[normal] left-[24px] text-[#202d25] text-[18px] top-[168px] w-[342px]" data-node-id="389:11735">
        카카오계정으로 시작하기
      </p>
      <div className="absolute content-stretch flex flex-col gap-[24px] items-start left-[24px] overflow-clip top-[310px]" data-node-id="389:11736" data-name="카카오 정보 제공 안내">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[normal] relative shrink-0 text-[#202d25] text-[14px] w-[342px]" data-node-id="389:11737">
          카카오계정의 정보를 웰스 미니팜에 제공해요.
        </p>
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Bold'] font-bold h-[20px] leading-[normal] relative shrink-0 text-[#202d25] text-[16px] w-[342px] whitespace-pre-wrap" data-node-id="389:11738">{`□  [필수] 닉네임 제공`}</p>
        <a className="bg-[#fee500] content-stretch cursor-pointer flex flex-col h-[50px] items-center justify-center overflow-clip px-[12px] py-[9px] relative rounded-[10px] shrink-0 w-[342px]" data-node-id="394:1775" data-name="동의하고 계속하기">
          <div className="content-stretch flex items-center justify-center relative shrink-0" data-node-id="I394:1775;394:1756">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[#191919] text-[13px] text-left whitespace-nowrap" data-node-id="I394:1775;394:1757">
              동의하고 계속하기
            </p>
          </div>
        </a>
        <button className="[word-break:break-word] block cursor-pointer font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[0] relative shrink-0 text-[#59665d] text-[13px] text-center w-[342px]" data-node-id="389:11742">
          <p className="leading-[normal]">취소</p>
        </button>
      </div>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[normal] left-[195px] text-[#59665d] text-[12px] text-center top-[542px] w-[342px]" data-node-id="389:11743">
        웰스 미니팜 회원가입으로 페이지가 이동합니다.
      </p>
    </div>
  );
}

return Component;
})();
// 카카오 가입 (2) 닉네임 및 약관 [모바일] · Figma 389:11645
const S389_11645 = (() => {
type WellsFormInputFieldProps = {
  className?: string;
  type?: "Nickname empty";
};

function WellsFormInputField({ className, type = "Nickname empty" }: WellsFormInputFieldProps) {
  return (
    <div className={className || "bg-[#f3f5f4] border border-[#dbe5db] border-solid content-stretch flex flex-col items-start overflow-clip p-[14px] relative rounded-[12px] w-[330px]"} data-node-id="394:1783">
      <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[13px] whitespace-nowrap" data-node-id="394:1782">
        팜이가 부를 이름
      </p>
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
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="389:11645" data-name="카카오 가입 (2) 닉네임 및 약관 [모바일]">
      <div className="[word-break:break-word] absolute content-stretch flex gap-[12px] items-center left-[24px] text-[#202d25] top-[28px] w-[342px]" data-node-id="650:1919" data-name="Wells / Navigation / Screen Header">
        <button className="block cursor-pointer font-['Noto_Sans_KR:Regular'] font-normal leading-[0] relative shrink-0 text-[22px] text-left whitespace-nowrap" data-node-id="I650:1919;394:2396">
          <p className="leading-[1.5]">‹</p>
        </button>
        <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] relative shrink-0 text-[18px] text-center w-[310px]" data-node-id="I650:1919;394:2397">
          회원가입
        </p>
      </div>
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] left-[129px] text-[#117539] text-[10px] top-[738px] whitespace-nowrap" data-node-id="389:11648">
        YOUR LITTLE GREEN WORLD
      </p>
      <Wells342X className="absolute content-stretch flex flex-col items-start left-[24px] overflow-clip top-[112px] w-[342px]" />
      <div className="absolute content-stretch flex flex-col gap-[40px] items-start left-[24px] top-[211px] w-[342px]" data-node-id="389:11651">
        <div className="content-stretch flex flex-col items-start overflow-clip p-[6px] relative rounded-[28px] shrink-0 w-full" data-node-id="389:11652" data-name="계정 입력 카드">
          <div className="content-stretch flex flex-col gap-[7px] items-start overflow-clip relative shrink-0 w-full" data-node-id="389:11653" data-name="이메일">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[#202d25] text-[12px] whitespace-nowrap" data-node-id="389:11654">
              닉네임
            </p>
            <WellsFormInputField className="bg-[#f3f5f4] border border-[#dbe5db] border-solid content-stretch cursor-pointer flex flex-col items-start overflow-clip p-[14px] relative rounded-[12px] shrink-0 w-[330px]" />
          </div>
        </div>
        <div className="bg-white content-stretch flex flex-col gap-[16px] items-start overflow-clip p-[21px] relative rounded-[24px] shrink-0 w-full" data-node-id="389:11657" data-name="계정 입력 카드">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium h-[20px] leading-[normal] relative shrink-0 text-[#202d25] text-[14px] w-[300px]" data-node-id="389:11658">
            카카오 계정 연결 완료
          </p>
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[normal] relative shrink-0 text-[#59665d] text-[12px] w-[300px]" data-node-id="389:11659">
            별도 비밀번호 없이 선택한 계정으로 로그인해요.
          </p>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[10px] items-start overflow-clip relative shrink-0 w-[300px]" data-node-id="394:1799" data-name="약관 동의">
            <a className="block cursor-pointer font-['Noto_Sans_KR:Medium'] font-medium h-[20px] leading-[0] relative shrink-0 text-[#202d25] text-[13px] w-[300px]" data-node-id="I394:1799;394:1788">
              <p className="leading-[normal] whitespace-pre-wrap">{`□  전체 동의`}</p>
            </a>
            <a className="content-stretch cursor-pointer flex font-['Noto_Sans_KR:Regular'] font-normal gap-[4px] items-start leading-[normal] overflow-clip relative shrink-0 text-[11px] text-left w-[300px]" data-node-id="I394:1799;394:1789" data-name="Frame">
              <p className="h-[20px] relative shrink-0 text-[#202d25] w-[262px] whitespace-pre-wrap" data-node-id="I394:1799;394:1790">{`□  [필수] 이용약관 동의`}</p>
              <p className="h-[20px] relative shrink-0 text-[#59665d] w-[34px]" data-node-id="I394:1799;394:1791">
                보기
              </p>
            </a>
            <a className="content-stretch cursor-pointer flex font-['Noto_Sans_KR:Regular'] font-normal gap-[4px] items-start leading-[normal] overflow-clip relative shrink-0 text-[11px] text-left w-[300px]" data-node-id="I394:1799;394:1792" data-name="Frame">
              <p className="h-[20px] relative shrink-0 text-[#202d25] w-[262px] whitespace-pre-wrap" data-node-id="I394:1799;394:1793">{`□  [필수] 개인정보 수집·이용 동의`}</p>
              <p className="h-[20px] relative shrink-0 text-[#59665d] w-[34px]" data-node-id="I394:1799;394:1794">
                보기
              </p>
            </a>
            <div className="content-stretch flex font-['Noto_Sans_KR:Regular'] font-normal gap-[4px] items-start leading-[normal] overflow-clip relative shrink-0 text-[11px] w-[300px]" data-node-id="I394:1799;394:1795" data-name="Frame">
              <p className="h-[20px] relative shrink-0 text-[#202d25] w-[262px] whitespace-pre-wrap" data-node-id="I394:1799;394:1796">{`□  [선택] 소식 및 혜택 알림 받기`}</p>
              <p className="h-[20px] relative shrink-0 text-[#59665d] w-[34px]" data-node-id="I394:1799;394:1797">
                보기
              </p>
            </div>
          </div>
          <a className="bg-[var(--surface-disabled,#e1e6e2)] content-stretch cursor-pointer flex h-[48px] items-center justify-center relative rounded-[25px] shrink-0 w-[300px]" data-node-id="394:1815" data-name="동의하고 시작하기">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[22px] relative shrink-0 text-[14px] text-[color:var(--text-secondary,#5b6b62)] text-left tracking-[-2%] whitespace-nowrap" data-node-id="I394:1815;524:2232">
              동의하고 시작하기
            </p>
          </a>
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[normal] relative shrink-0 text-[#59665d] text-[10px] w-[300px]" data-node-id="389:11672">
            선택 항목에 동의하지 않아도 가입할 수 있어요.
          </p>
        </div>
      </div>
    </div>
  );
}

return Component;
})();
// 카카오 가입 (3) 입력 완료 [모바일] · Figma 389:11673
const S389_11673 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const imgGroup22 = `${assetPathPrefix}/4319562c13f5d2cc.svg`;
const imgGroup23 = `${assetPathPrefix}/2fb8e24b26932639.svg`;

type WellsFormLabeledInputProps = {
  className?: string;
  type?: "Nickname filled";
};

function WellsFormLabeledInput({ className, type = "Nickname filled" }: WellsFormLabeledInputProps) {
  return (
    <div className={className || "content-stretch flex flex-col items-start overflow-clip p-[6px] relative rounded-[28px] w-[342px]"} data-node-id="394:1824">
      <div className="content-stretch flex flex-col gap-[7px] items-start overflow-clip relative shrink-0 w-full" data-node-id="394:1820" data-name="이메일">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[#202d25] text-[12px] whitespace-nowrap" data-node-id="394:1821">
          닉네임
        </p>
        <div className="bg-[#f3f5f4] border border-[#dbe5db] border-solid content-stretch flex flex-col items-start overflow-clip p-[14px] relative rounded-[12px] shrink-0 w-[330px]" data-node-id="394:1822" data-name="이메일 입력">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#202d25] text-[13px] whitespace-nowrap" data-node-id="394:1823">
            초록이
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
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="389:11673" data-name="카카오 가입 (3) 입력 완료 [모바일]">
      <div className="[word-break:break-word] absolute content-stretch flex gap-[12px] items-center left-[24px] text-[#202d25] top-[28px] w-[342px]" data-node-id="650:1923" data-name="Wells / Navigation / Screen Header">
        <button className="block cursor-pointer font-['Noto_Sans_KR:Regular'] font-normal leading-[0] relative shrink-0 text-[22px] text-left whitespace-nowrap" data-node-id="I650:1923;394:2396">
          <p className="leading-[1.5]">‹</p>
        </button>
        <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] relative shrink-0 text-[18px] text-center w-[310px]" data-node-id="I650:1923;394:2397">
          회원가입
        </p>
      </div>
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] left-[129px] text-[#117539] text-[10px] top-[738px] whitespace-nowrap" data-node-id="389:11676">
        YOUR LITTLE GREEN WORLD
      </p>
      <Wells342X className="absolute content-stretch flex flex-col items-start left-[24px] overflow-clip top-[112px] w-[342px]" />
      <div className="absolute content-stretch flex flex-col gap-[40px] items-start left-[24px] top-[211px] w-[342px]" data-node-id="389:11679">
        <WellsFormLabeledInput className="content-stretch flex flex-col items-start overflow-clip p-[6px] relative rounded-[28px] shrink-0 w-full" />
        <div className="bg-[#ffffffcc] content-stretch flex flex-col gap-[16px] items-start overflow-clip p-[21px] relative rounded-[12px] shrink-0 w-[334px]" data-node-id="389:11685" data-name="계정 입력 카드">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium h-[20px] leading-[normal] relative shrink-0 text-[#202d25] text-[14px] w-[300px]" data-node-id="389:11686">
            카카오 계정 연결 완료
          </p>
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[normal] relative shrink-0 text-[#59665d] text-[12px] w-[300px]" data-node-id="389:11687">
            별도 비밀번호 없이 선택한 계정으로 로그인해요.
          </p>
          <div className="content-stretch flex flex-col gap-[10px] items-start overflow-clip relative shrink-0 w-[300px]" data-node-id="394:1830" data-name="약관 동의">
            <a className="[word-break:break-word] block cursor-pointer font-['Noto_Sans_KR:Medium'] font-medium h-[20px] leading-[0] relative shrink-0 text-[0px] text-[color:var(--chat-ink,#28352b)] w-[300px]" data-node-id="I394:1830;394:1657">
              <p className="whitespace-pre-wrap">
                <span className="leading-[normal] text-[13px] text-white">□</span>
                <span className="leading-[normal] text-[13px]">{`  `}</span>
                <span className="leading-[normal] text-[14px]">전체 동의</span>
              </p>
            </a>
            <div className="absolute left-px size-[11px] top-[4px]" data-node-id="I394:1830;394:1658">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup22} />
            </div>
            <a className="content-stretch cursor-pointer flex gap-[6px] items-center overflow-clip relative shrink-0 w-[300px]" data-node-id="I394:1830;394:1661" data-name="Frame">
              <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[normal] relative shrink-0 text-[#202d25] text-[11px] text-left w-[262px] whitespace-pre-wrap" data-node-id="I394:1830;394:1662">{`      [필수] 이용약관 동의`}</p>
              <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[normal] relative shrink-0 text-[#59665d] text-[11px] text-left w-[34px]" data-node-id="I394:1830;394:1663">
                보기
              </p>
              <div className="absolute left-0 size-[9px] top-[3.5px]" data-node-id="I394:1830;394:1664">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup23} />
              </div>
            </a>
            <a className="content-stretch cursor-pointer flex gap-[6px] items-center overflow-clip relative shrink-0 w-[300px]" data-node-id="I394:1830;394:1667" data-name="Frame">
              <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[normal] relative shrink-0 text-[#202d25] text-[11px] text-left w-[262px] whitespace-pre-wrap" data-node-id="I394:1830;394:1668">{`      [필수] 개인정보 수집·이용 동의`}</p>
              <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[normal] relative shrink-0 text-[#59665d] text-[11px] text-left w-[34px]" data-node-id="I394:1830;394:1669">
                보기
              </p>
              <div className="absolute left-0 size-[9px] top-[3.5px]" data-node-id="I394:1830;394:1670">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup23} />
              </div>
            </a>
            <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0 w-[300px]" data-node-id="I394:1830;394:1673" data-name="Frame">
              <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[normal] relative shrink-0 text-[#202d25] text-[11px] w-[262px] whitespace-pre-wrap" data-node-id="I394:1830;394:1674">{`      [선택] 소식 및 혜택 알림 받기`}</p>
              <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[normal] relative shrink-0 text-[#59665d] text-[11px] w-[34px]" data-node-id="I394:1830;394:1675">
                보기
              </p>
              <div className="absolute left-0 size-[9px] top-[3.5px]" data-node-id="I394:1830;394:1676">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup23} />
              </div>
            </div>
          </div>
          <a className="bg-[#14452b] content-stretch cursor-pointer flex h-[48px] items-center justify-center relative rounded-[25px] shrink-0 w-[300px]" data-node-id="394:1858" data-name="동의하고 가입하기">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[14px] text-[color:var(--color-white,white)] text-left whitespace-nowrap" data-node-id="I394:1858;519:2120">
              동의하고 가입하기
            </p>
          </a>
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[normal] relative shrink-0 text-[#59665d] text-[10px] w-[300px]" data-node-id="389:11712">
            선택 항목에 동의하지 않아도 가입할 수 있어요.
          </p>
        </div>
      </div>
    </div>
  );
}

return Component;
})();
// 카카오 가입 (4) 완료 [모바일] · Figma 389:11744
const S389_11744 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const img = `${assetPathPrefix}/67166fd24a8df890.png`;

function Component() {
  return (
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="389:11744" data-name="카카오 가입 (4) 완료 [모바일]">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] left-[195px] text-[#202d25] text-[18px] text-center top-[35px] w-[342px]" data-node-id="389:11745">
        회원가입 완료
      </p>
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] left-[129px] text-[#117539] text-[10px] top-[738px] whitespace-nowrap" data-node-id="389:11746">
        YOUR LITTLE GREEN WORLD
      </p>
      <div className="absolute content-stretch flex flex-col gap-[30px] items-start left-[30px] top-[171px] w-[330px]" data-node-id="389:11747">
        <div className="content-stretch flex flex-col gap-[12px] items-center relative shrink-0 w-full" data-node-id="389:11748">
          <div className="relative shrink-0 size-[170px]" data-node-id="394:1861" data-name="ChatGPT 이미지 2026년 10월 23일 오전 11_45_33-4 1">
            <div className="absolute left-0 size-[170px] top-0" data-node-id="I394:1861;394:3160" data-name="팜이">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img} />
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-center justify-center overflow-clip p-[20px] relative rounded-[24px] shrink-0 w-full" data-node-id="389:11750" data-name="환영 안내">
            <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] relative shrink-0 text-[#202d25] text-[24px] whitespace-nowrap" data-node-id="389:11751">
              회원가입 완료
            </p>
            <div className="font-['Noto_Sans_KR:Regular'] font-normal leading-[0] relative shrink-0 text-[#59665d] text-[14px] text-center w-[290px]" data-node-id="389:11752">
              <p className="leading-[1.5] mb-0">카카오계정으로 가입했어요.</p>
              <p className="leading-[1.5]">이제 팜이와 이야기를 시작해보세요.</p>
            </div>
          </div>
        </div>
        <div className="content-stretch cursor-pointer flex flex-col gap-[20px] items-start overflow-clip relative shrink-0 w-full" data-node-id="389:11753" data-name="계정 안내">
          <a className="bg-[var(--color-ui-deep-forest,#14452b)] content-stretch flex h-[45px] items-center justify-center relative rounded-[44px] shrink-0 w-[330px]" data-node-id="394:1866" data-name="팜이와 대화 시작하기">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[14px] text-left text-white whitespace-nowrap" data-node-id="I394:1866;519:2120">
              팜이와 대화하기
            </p>
          </a>
          <a className="border border-[var(--chat-accent,#228b38)] border-solid content-stretch flex h-[47px] items-center justify-center relative rounded-[25px] shrink-0 w-[330px]" data-node-id="394:1869" data-name="내 미니팜 등록하기">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[#117539] text-[14px] text-left whitespace-nowrap" data-node-id="I394:1869;519:2126">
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
// 소셜 계정 가입 (5) 정보 입력 [모바일] · Figma 468:1529
const S468_1529 = (() => {
type WellsFormInputFieldProps = {
  className?: string;
  type?: "Nickname empty";
};

function WellsFormInputField({ className, type = "Nickname empty" }: WellsFormInputFieldProps) {
  return (
    <div className={className || "bg-[#f3f5f4] border border-[#dbe5db] border-solid content-stretch flex flex-col items-start overflow-clip p-[14px] relative rounded-[12px] w-[330px]"} data-node-id="394:1783">
      <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[13px] whitespace-nowrap" data-node-id="394:1782">
        팜이가 부를 이름
      </p>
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
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="468:1529" data-name="소셜 계정 가입 (5) 정보 입력 [모바일]">
      <div className="[word-break:break-word] absolute content-stretch flex gap-[12px] items-center left-[24px] text-[#202d25] top-[28px] w-[342px]" data-node-id="650:1927" data-name="Wells / Navigation / Screen Header">
        <button className="block cursor-pointer font-['Noto_Sans_KR:Regular'] font-normal leading-[0] relative shrink-0 text-[22px] text-left whitespace-nowrap" data-node-id="I650:1927;394:2396">
          <p className="leading-[1.5]">‹</p>
        </button>
        <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] relative shrink-0 text-[18px] text-center w-[310px]" data-node-id="I650:1927;394:2397">
          회원가입
        </p>
      </div>
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] left-[129px] text-[#117539] text-[10px] top-[738px] whitespace-nowrap" data-node-id="468:1532">
        YOUR LITTLE GREEN WORLD
      </p>
      <Wells342X className="absolute content-stretch flex flex-col items-start left-[24px] overflow-clip top-[112px] w-[342px]" />
      <div className="absolute content-stretch flex flex-col gap-[40px] items-start left-[24px] top-[211px] w-[342px]" data-node-id="468:1534">
        <div className="content-stretch flex flex-col items-start overflow-clip p-[6px] relative rounded-[28px] shrink-0 w-full" data-node-id="468:1535" data-name="계정 입력 카드">
          <div className="content-stretch flex flex-col gap-[7px] items-start overflow-clip relative shrink-0 w-full" data-node-id="468:1536" data-name="이메일">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[#202d25] text-[12px] whitespace-nowrap" data-node-id="468:1537">
              닉네임
            </p>
            <WellsFormInputField className="bg-[#f3f5f4] border border-[#dbe5db] border-solid content-stretch cursor-pointer flex flex-col items-start overflow-clip p-[14px] relative rounded-[12px] shrink-0 w-[330px]" />
          </div>
        </div>
        <div className="bg-white content-stretch flex flex-col gap-[16px] items-start overflow-clip p-[21px] relative rounded-[24px] shrink-0 w-full" data-node-id="468:1539" data-name="계정 입력 카드">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium h-[20px] leading-[normal] relative shrink-0 text-[#202d25] text-[14px] w-[300px]" data-node-id="468:1540">
            소셜 계정 연결 완료
          </p>
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[normal] relative shrink-0 text-[#59665d] text-[12px] w-[300px]" data-node-id="468:1541">
            별도 비밀번호 없이 선택한 계정으로 로그인해요.
          </p>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[10px] items-start overflow-clip relative shrink-0 w-[300px]" data-node-id="468:1542" data-name="약관 동의">
            <a className="block cursor-pointer font-['Noto_Sans_KR:Medium'] font-medium h-[20px] leading-[0] relative shrink-0 text-[#202d25] text-[13px] w-[300px]" data-node-id="I468:1542;394:1788">
              <p className="leading-[normal] whitespace-pre-wrap">{`□  전체 동의`}</p>
            </a>
            <a className="content-stretch cursor-pointer flex font-['Noto_Sans_KR:Regular'] font-normal gap-[4px] items-start leading-[normal] overflow-clip relative shrink-0 text-[11px] text-left w-[300px]" data-node-id="I468:1542;394:1789" data-name="Frame">
              <p className="h-[20px] relative shrink-0 text-[#202d25] w-[262px] whitespace-pre-wrap" data-node-id="I468:1542;394:1790">{`□  [필수] 이용약관 동의`}</p>
              <p className="h-[20px] relative shrink-0 text-[#59665d] w-[34px]" data-node-id="I468:1542;394:1791">
                보기
              </p>
            </a>
            <a className="content-stretch cursor-pointer flex font-['Noto_Sans_KR:Regular'] font-normal gap-[4px] items-start leading-[normal] overflow-clip relative shrink-0 text-[11px] text-left w-[300px]" data-node-id="I468:1542;394:1792" data-name="Frame">
              <p className="h-[20px] relative shrink-0 text-[#202d25] w-[262px] whitespace-pre-wrap" data-node-id="I468:1542;394:1793">{`□  [필수] 개인정보 수집·이용 동의`}</p>
              <p className="h-[20px] relative shrink-0 text-[#59665d] w-[34px]" data-node-id="I468:1542;394:1794">
                보기
              </p>
            </a>
            <div className="content-stretch flex font-['Noto_Sans_KR:Regular'] font-normal gap-[4px] items-start leading-[normal] overflow-clip relative shrink-0 text-[11px] w-[300px]" data-node-id="I468:1542;394:1795" data-name="Frame">
              <p className="h-[20px] relative shrink-0 text-[#202d25] w-[262px] whitespace-pre-wrap" data-node-id="I468:1542;394:1796">{`□  [선택] 소식 및 혜택 알림 받기`}</p>
              <p className="h-[20px] relative shrink-0 text-[#59665d] w-[34px]" data-node-id="I468:1542;394:1797">
                보기
              </p>
            </div>
          </div>
          <a className="bg-[var(--surface-disabled,#e1e6e2)] content-stretch cursor-pointer flex h-[48px] items-center justify-center relative rounded-[25px] shrink-0 w-[300px]" data-node-id="468:1543" data-name="동의하고 시작하기">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[22px] relative shrink-0 text-[14px] text-[color:var(--text-secondary,#5b6b62)] text-left tracking-[-2%] whitespace-nowrap" data-node-id="I468:1543;524:2232">
              동의하고 시작하기
            </p>
          </a>
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[normal] relative shrink-0 text-[#59665d] text-[10px] w-[300px]" data-node-id="468:1544">
            선택 항목에 동의하지 않아도 가입할 수 있어요.
          </p>
        </div>
      </div>
    </div>
  );
}

return Component;
})();
// 소셜 계정 가입 (6) 입력 완료 [모바일] · Figma 468:1559
const S468_1559 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const imgGroup22 = `${assetPathPrefix}/e3e5ae1e352d3bb0.svg`;
const imgGroup23 = `${assetPathPrefix}/2fb8e24b26932639.svg`;

type WellsFormLabeledInputProps = {
  className?: string;
  type?: "Nickname filled";
};

function WellsFormLabeledInput({ className, type = "Nickname filled" }: WellsFormLabeledInputProps) {
  return (
    <div className={className || "content-stretch flex flex-col items-start overflow-clip p-[6px] relative rounded-[28px] w-[342px]"} data-node-id="394:1824">
      <div className="content-stretch flex flex-col gap-[7px] items-start overflow-clip relative shrink-0 w-full" data-node-id="394:1820" data-name="이메일">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[#202d25] text-[12px] whitespace-nowrap" data-node-id="394:1821">
          닉네임
        </p>
        <div className="bg-[#f3f5f4] border border-[#dbe5db] border-solid content-stretch flex flex-col items-start overflow-clip p-[14px] relative rounded-[12px] shrink-0 w-[330px]" data-node-id="394:1822" data-name="이메일 입력">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#202d25] text-[13px] whitespace-nowrap" data-node-id="394:1823">
            초록이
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
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="468:1559" data-name="소셜 계정 가입 (6) 입력 완료 [모바일]">
      <div className="[word-break:break-word] absolute content-stretch flex gap-[12px] items-center left-[24px] text-[#202d25] top-[28px] w-[342px]" data-node-id="650:1931" data-name="Wells / Navigation / Screen Header">
        <a className="block cursor-pointer font-['Noto_Sans_KR:Regular'] font-normal leading-[0] relative shrink-0 text-[22px] whitespace-nowrap" data-node-id="I650:1931;394:2396">
          <p className="leading-[1.5]">‹</p>
        </a>
        <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] relative shrink-0 text-[18px] text-center w-[310px]" data-node-id="I650:1931;394:2397">
          회원가입
        </p>
      </div>
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] left-[129px] text-[#117539] text-[10px] top-[738px] whitespace-nowrap" data-node-id="468:1562">
        YOUR LITTLE GREEN WORLD
      </p>
      <Wells342X className="absolute content-stretch flex flex-col items-start left-[24px] overflow-clip top-[112px] w-[342px]" />
      <div className="absolute content-stretch flex flex-col gap-[40px] items-start left-[24px] top-[211px] w-[342px]" data-node-id="468:1564">
        <WellsFormLabeledInput className="content-stretch flex flex-col items-start overflow-clip p-[6px] relative rounded-[28px] shrink-0 w-full" />
        <div className="bg-[#ffffffcc] content-stretch flex flex-col gap-[16px] items-start overflow-clip p-[21px] relative rounded-[12px] shrink-0 w-[334px]" data-node-id="468:1566" data-name="계정 입력 카드">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium h-[20px] leading-[normal] relative shrink-0 text-[#202d25] text-[14px] w-[300px]" data-node-id="468:1567">
            소셜 계정 연결 완료
          </p>
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[normal] relative shrink-0 text-[#59665d] text-[12px] w-[300px]" data-node-id="468:1568">
            별도 비밀번호 없이 선택한 계정으로 로그인해요.
          </p>
          <div className="content-stretch flex flex-col gap-[10px] items-start overflow-clip relative shrink-0 w-[300px]" data-node-id="468:1569" data-name="약관 동의">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium h-[20px] leading-[0] relative shrink-0 text-[0px] text-[color:var(--chat-ink,#28352b)] w-[300px] whitespace-pre-wrap" data-node-id="I468:1569;394:1657">
              <span className="leading-[normal] text-[13px] text-white">□</span>
              <span className="leading-[normal] text-[13px]">{`  `}</span>
              <span className="leading-[normal] text-[14px]">전체 동의</span>
            </p>
            <div className="absolute left-px size-[11px] top-[4px]" data-node-id="I468:1569;394:1658">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup22} />
            </div>
            <a className="content-stretch cursor-pointer flex gap-[6px] items-center overflow-clip relative shrink-0 w-[300px]" data-node-id="I468:1569;394:1661" data-name="Frame">
              <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[normal] relative shrink-0 text-[#202d25] text-[11px] text-left w-[262px] whitespace-pre-wrap" data-node-id="I468:1569;394:1662">{`      [필수] 이용약관 동의`}</p>
              <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[normal] relative shrink-0 text-[#59665d] text-[11px] text-left w-[34px]" data-node-id="I468:1569;394:1663">
                보기
              </p>
              <div className="absolute left-0 size-[9px] top-[3.5px]" data-node-id="I468:1569;394:1664">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup23} />
              </div>
            </a>
            <a className="content-stretch cursor-pointer flex gap-[6px] items-center overflow-clip relative shrink-0 w-[300px]" data-node-id="I468:1569;394:1667" data-name="Frame">
              <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[normal] relative shrink-0 text-[#202d25] text-[11px] text-left w-[262px] whitespace-pre-wrap" data-node-id="I468:1569;394:1668">{`      [필수] 개인정보 수집·이용 동의`}</p>
              <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[normal] relative shrink-0 text-[#59665d] text-[11px] text-left w-[34px]" data-node-id="I468:1569;394:1669">
                보기
              </p>
              <div className="absolute left-0 size-[9px] top-[3.5px]" data-node-id="I468:1569;394:1670">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup23} />
              </div>
            </a>
            <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0 w-[300px]" data-node-id="I468:1569;394:1673" data-name="Frame">
              <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[normal] relative shrink-0 text-[#202d25] text-[11px] w-[262px] whitespace-pre-wrap" data-node-id="I468:1569;394:1674">{`      [선택] 소식 및 혜택 알림 받기`}</p>
              <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[normal] relative shrink-0 text-[#59665d] text-[11px] w-[34px]" data-node-id="I468:1569;394:1675">
                보기
              </p>
              <div className="absolute left-0 size-[9px] top-[3.5px]" data-node-id="I468:1569;394:1676">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup23} />
              </div>
            </div>
          </div>
          <a className="bg-[#14452b] content-stretch cursor-pointer flex h-[48px] items-center justify-center relative rounded-[25px] shrink-0 w-[300px]" data-node-id="468:1570" data-name="동의하고 가입하기">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[14px] text-[color:var(--color-white,white)] text-left whitespace-nowrap" data-node-id="I468:1570;519:2120">
              동의하고 가입하기
            </p>
          </a>
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[normal] relative shrink-0 text-[#59665d] text-[10px] w-[300px]" data-node-id="468:1571">
            선택 항목에 동의하지 않아도 가입할 수 있어요.
          </p>
        </div>
      </div>
    </div>
  );
}

return Component;
})();
// 소셜 계정 가입 (7) 완료 [모바일] · Figma 468:1601
const S468_1601 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const img = `${assetPathPrefix}/67166fd24a8df890.png`;

function Component() {
  return (
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="468:1601" data-name="소셜 계정 가입 (7) 완료 [모바일]">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] left-[195px] text-[#202d25] text-[18px] text-center top-[35px] w-[342px]" data-node-id="468:1602">
        회원가입 완료
      </p>
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] left-[129px] text-[#117539] text-[10px] top-[738px] whitespace-nowrap" data-node-id="468:1603">
        YOUR LITTLE GREEN WORLD
      </p>
      <div className="absolute content-stretch flex flex-col gap-[30px] items-start left-[30px] top-[171px] w-[330px]" data-node-id="468:1604">
        <div className="content-stretch flex flex-col gap-[12px] items-center relative shrink-0 w-full" data-node-id="468:1605">
          <div className="relative shrink-0 size-[170px]" data-node-id="468:1606" data-name="ChatGPT 이미지 2026년 10월 23일 오전 11_45_33-4 1">
            <div className="absolute left-0 size-[170px] top-0" data-node-id="I468:1606;394:3160" data-name="팜이">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img} />
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-center justify-center overflow-clip p-[20px] relative rounded-[24px] shrink-0 w-full" data-node-id="468:1607" data-name="환영 안내">
            <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] relative shrink-0 text-[#202d25] text-[24px] whitespace-nowrap" data-node-id="468:1608">
              회원가입 완료
            </p>
            <div className="font-['Noto_Sans_KR:Regular'] font-normal leading-[0] relative shrink-0 text-[#59665d] text-[14px] text-center w-[290px]" data-node-id="468:1609">
              <p className="leading-[1.5] mb-0">소셜 계정으로 가입했어요.</p>
              <p className="leading-[1.5]">이제 팜이와 이야기를 시작해보세요.</p>
            </div>
          </div>
        </div>
        <div className="content-stretch cursor-pointer flex flex-col gap-[20px] items-start overflow-clip relative shrink-0 w-full" data-node-id="468:1610" data-name="계정 안내">
          <a className="bg-[var(--color-ui-deep-forest,#14452b)] content-stretch flex h-[45px] items-center justify-center relative rounded-[44px] shrink-0 w-[330px]" data-node-id="468:1611" data-name="팜이와 대화 시작하기">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[14px] text-left text-white whitespace-nowrap" data-node-id="I468:1611;519:2120">
              팜이와 대화하기
            </p>
          </a>
          <a className="border border-[var(--chat-accent,#228b38)] border-solid content-stretch flex h-[47px] items-center justify-center relative rounded-[25px] shrink-0 w-[330px]" data-node-id="468:1612" data-name="내 미니팜 등록하기">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[#117539] text-[14px] text-left whitespace-nowrap" data-node-id="I468:1612;519:2126">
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

export const screens = {"389:11713":S389_11713,"389:11732":S389_11732,"389:11645":S389_11645,"389:11673":S389_11673,"389:11744":S389_11744,"468:1529":S468_1529,"468:1559":S468_1559,"468:1601":S468_1601};
