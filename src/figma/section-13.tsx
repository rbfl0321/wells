import React from "react";
// Wells design components: native editable JSX from the corresponding Figma screens.
// 고객센터 [모바일] · Figma 389:12869
const S389_12869 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const img = `${assetPathPrefix}/4771f334c2742a58.svg`;
const img1 = `${assetPathPrefix}/71584052844dceb9.svg`;
const imgB3B7319F2C9C414B904BAc8E1C6Adb841 = `${assetPathPrefix}/34496cc633e56cec.png`;

type WellsNavigationMenuRowProps = {
  className?: string;
  type?: "Support";
};

function WellsNavigationMenuRow({ className, type = "Support" }: WellsNavigationMenuRowProps) {
  return (
    <div className={className || "h-[56px] overflow-clip relative w-[347px]"} data-node-id="394:3278">
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Medium'] font-medium leading-[normal] left-0 text-[#202d25] text-[15px] top-[17px] whitespace-nowrap" data-node-id="394:3275">
        자주 묻는 질문 (FAQ)
      </p>
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal h-[28px] leading-[normal] left-[329px] text-[#202d25] text-[22px] top-[15px] w-[16px]" data-node-id="394:3276">
        ›
      </p>
      <div className="absolute bg-[#ffffff00] h-px left-0 top-[55px] w-[352px]" data-node-id="394:3277" data-name="Rectangle" />
    </div>
  );
}

type WellsSupportContactCardProps = {
  className?: string;
  channel?: "Phone" | "Chat";
};

function WellsSupportContactCard({ className, channel = "Phone" }: WellsSupportContactCardProps) {
  const isChat = channel === "Chat";
  return (
    <div className={className || "bg-white h-[101px] overflow-clip relative rounded-[12px] w-[352px]"} id={isChat ? "node-394_3264" : "node-394_3248"}>
      <p className={`[word-break:break-word] absolute font-["Noto_Sans_KR:Bold"] font-bold leading-[normal] left-[29px] text-[#141414] text-[18px] ${isChat ? "h-[26px] top-[26px] w-[200px]" : "top-[28px] whitespace-nowrap"}`} id={isChat ? "node-394_3256" : "node-394_3243"}>
        {isChat ? "상담톡 문의" : "전화 상담"}
      </p>
      <p className={`[word-break:break-word] absolute font-["Noto_Sans_KR:Regular"] font-normal leading-[normal] left-[29px] text-[#59665d] top-[59px] ${isChat ? "h-[21px] text-[12px] w-[220px]" : "text-[11px] whitespace-nowrap"}`} id={isChat ? "node-394_3257" : "node-394_3244"}>
        {isChat ? "쉽고 간편한 궁금증 해결" : "웰스 고객센터로 문의해 주세요"}
      </p>
      {channel === "Phone" && (
        <div className="absolute left-[277px] size-[55px] top-[22px]" data-node-id="394:3245" data-name="전화기 아이콘">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={img} />
        </div>
      )}
      {isChat && (
        <div className="absolute left-[276px] size-[55px] top-[21px]" data-node-id="394:3258" data-name="채팅 아이콘">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={img1} />
        </div>
      )}
    </div>
  );
}

function Component() {
  return (
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="389:12869" data-name="고객센터 [모바일]">
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] left-[135.5px] text-[#117539] text-[9px] top-[748px] whitespace-nowrap" data-node-id="389:12870">
        YOUR LITTLE GREEN WORLD
      </p>
      <button className="[word-break:break-word] absolute block cursor-pointer font-['Noto_Sans_KR:Regular'] font-normal leading-[0] left-[24px] text-[#202d25] text-[30px] text-left top-[22px] whitespace-nowrap" data-node-id="389:12871">
        <p className="leading-[normal]">‹</p>
      </button>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[normal] left-[195.5px] text-[#202d25] text-[17px] text-center top-[36px] whitespace-nowrap" data-node-id="389:12872">
        고객센터
      </p>
      <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[17px] items-start leading-[normal] left-[24px] top-[112px] w-[234px]" data-node-id="389:12873">
        <p className="font-['Noto_Sans_KR:Bold'] font-bold relative shrink-0 text-[#202d25] text-[23px] w-full" data-node-id="389:12874">
          어떤 도움이 필요하세요?
        </p>
        <p className="font-['Noto_Sans_KR:Regular'] font-normal relative shrink-0 text-[#7d8e84] text-[13px] w-full" data-node-id="389:12875">
          자주 묻는 질문을 살펴보세요.
        </p>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[19px] top-[190px] w-[352px]" data-node-id="389:12876">
        <WellsSupportContactCard className="bg-white block cursor-pointer h-[101px] overflow-clip relative rounded-[12px] shrink-0 w-full" />
        <WellsSupportContactCard channel="Chat" className="bg-white block cursor-pointer h-[101px] overflow-clip relative rounded-[12px] shrink-0 w-full" />
      </div>
      <WellsNavigationMenuRow className="absolute block cursor-pointer h-[56px] left-[24px] overflow-clip top-[428px] w-[347px]" />
      <a className="absolute block cursor-pointer h-[56px] left-[24px] overflow-clip top-[493px] w-[347px]" data-node-id="394:3288" data-name="메뉴 / 자주 묻는 질문 (FAQ)">
        <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Medium'] font-medium leading-[normal] left-0 text-[#202d25] text-[15px] text-left top-[17px] whitespace-nowrap" data-node-id="I394:3288;394:3275">
          1:1 문의 / 내역 조회
        </p>
        <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal h-[28px] leading-[normal] left-[329px] text-[#202d25] text-[22px] text-left top-[15px] w-[16px]" data-node-id="I394:3288;394:3276">
          ›
        </p>
        <div className="absolute bg-[#ffffff00] h-px left-0 top-[55px] w-[352px]" data-node-id="I394:3288;394:3277" data-name="Rectangle" />
      </a>
      <a className="absolute content-stretch cursor-pointer flex flex-col h-[105px] items-start justify-center left-[19px] pb-[16px] pl-[27px] pr-[104px] pt-[17px] rounded-[14px] top-[605px] w-[345px]" data-node-id="389:12900">
        <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[14px]" style={{ backgroundImage: "linear-gradient(98.82637164021219deg, rgb(255, 255, 255) 0%, rgb(235, 251, 239) 74%, rgb(255, 255, 255) 100%)" }} />
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start justify-center leading-[normal] relative shrink-0 text-left w-[159px] whitespace-nowrap" data-node-id="389:12901">
          <p className="font-['Noto_Sans_KR:Bold'] font-bold relative shrink-0 text-[#19412f] text-[18px]" data-node-id="389:12902">
            AI 팜이에게 상담하기
          </p>
          <p className="font-['Noto_Sans_KR:Regular'] font-normal relative shrink-0 text-[#59665d] text-[12px]" data-node-id="389:12903">
            무엇이든 편하게 물어보세요
          </p>
        </div>
        <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_2px_2px_7px_0px_#8ad7a52e]" />
      </a>
      <div className="absolute h-[93px] left-[247px] top-[588px] w-[86px]" data-node-id="394:3294" data-name="b3b7319f-2c9c-414b-904b-ac8e1c6adb84 2">
        <div className="absolute h-[93.898px] left-0 top-0 w-[86.085px]" data-node-id="I394:3294;394:850" data-name="b3b7319f-2c9c-414b-904b-ac8e1c6adb84 1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgB3B7319F2C9C414B904BAc8E1C6Adb841} />
        </div>
      </div>
    </div>
  );
}

return Component;
})();
// (1) 자주 묻는 질문 [모바일] · Figma 468:1773
const S468_1773 = (() => {
function Component() {
  return (
    <div className="bg-white relative size-full" data-node-id="468:1773" data-name="(1) 자주 묻는 질문 [모바일]">
      <a className="[word-break:break-word] absolute content-stretch cursor-pointer flex gap-[12px] items-center leading-[1.5] left-[24px] text-[#202d25] top-[28px] w-[342px]" data-node-id="468:1775" data-name="Wells / Navigation / Screen Header">
        <p className="font-['Noto_Sans_KR:Regular'] font-normal relative shrink-0 text-[22px] text-left whitespace-nowrap" data-node-id="I468:1775;394:2396">
          ‹
        </p>
        <p className="font-['Noto_Sans_KR:Bold'] font-bold relative shrink-0 text-[18px] text-center w-[310px]" data-node-id="I468:1775;394:2397">
          자주 묻는 질문
        </p>
      </a>
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[normal] left-[24px] text-[#202d25] text-[23px] top-[96px] w-[342px]" data-node-id="468:1778">
        어떤 도움이 필요하세요?
      </p>
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[normal] left-[24px] text-[#59665d] text-[13px] top-[137px] w-[342px]" data-node-id="468:1779">
        미니팜 관리에 자주 묻는 내용을 모았어요.
      </p>
      <div className="[word-break:break-word] absolute bg-[#f3f5f4] h-[126px] leading-[normal] left-[24px] overflow-clip rounded-[12px] top-[188px] w-[342px]" data-node-id="468:1780" data-name="FAQ / 물통에 물을 어떻게 채우나요?">
        <p className="absolute font-['Noto_Sans_KR:Bold'] font-bold left-[16px] text-[#202d25] text-[16px] top-[13px] w-[310px]" data-node-id="468:1781">
          물통에 물을 어떻게 채우나요?
        </p>
        <p className="absolute font-['Noto_Sans_KR:Regular'] font-normal left-[16px] text-[#59665d] text-[13px] top-[50px] w-[310px]" data-node-id="468:1782">
          물을 채울 때는 제품 안내를 확인하고 최대 수위선을 넘기지 않도록 해주세요.
        </p>
      </div>
      <div className="[word-break:break-word] absolute bg-[#f3f5f4] h-[126px] leading-[normal] left-[24px] overflow-clip rounded-[12px] top-[328px] w-[342px]" data-node-id="468:1783" data-name="FAQ / 스마트 제어는 어떻게 이용하나요?">
        <p className="absolute font-['Noto_Sans_KR:Bold'] font-bold left-[16px] text-[#202d25] text-[16px] top-[13px] w-[310px]" data-node-id="468:1784">
          스마트 제어는 어떻게 이용하나요?
        </p>
        <p className="absolute font-['Noto_Sans_KR:Regular'] font-normal left-[16px] text-[#59665d] text-[13px] top-[50px] w-[310px]" data-node-id="468:1785">
          메뉴에서 스마트 제어를 열어 전원, 온도, 조명과 급수 상태를 확인할 수 있어요.
        </p>
      </div>
      <div className="[word-break:break-word] absolute bg-[#f3f5f4] h-[126px] leading-[normal] left-[24px] overflow-clip rounded-[12px] top-[468px] w-[342px]" data-node-id="468:1786" data-name="FAQ / 새 미니팜을 등록하려면?">
        <p className="absolute font-['Noto_Sans_KR:Bold'] font-bold left-[16px] text-[#202d25] text-[16px] top-[13px] w-[310px]" data-node-id="468:1787">
          새 미니팜을 등록하려면?
        </p>
        <p className="absolute font-['Noto_Sans_KR:Regular'] font-normal left-[16px] text-[#59665d] text-[13px] top-[50px] w-[310px]" data-node-id="468:1788">
          내 기기 관리에서 새 미니팜 등록을 선택해 주세요.
        </p>
      </div>
      <a className="absolute bg-[#14452b] content-stretch cursor-pointer flex h-[52px] items-center justify-center left-[24px] rounded-[26px] top-[640px] w-[342px]" data-node-id="468:1789" data-name="1:1 문의하기">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[22px] relative shrink-0 text-[16px] text-center text-white tracking-[-2%] whitespace-nowrap" data-node-id="I468:1789;519:2120">
          1:1 문의하기
        </p>
      </a>
    </div>
  );
}

return Component;
})();
// (2) 1:1 문의 [모바일] · Figma 468:1791
const S468_1791 = (() => {
function Component() {
  return (
    <div className="bg-white relative size-full" data-node-id="468:1791" data-name="(2) 1:1 문의 [모바일]">
      <a className="[word-break:break-word] absolute content-stretch cursor-pointer flex gap-[12px] items-center leading-[1.5] left-[24px] text-[#202d25] top-[28px] w-[342px]" data-node-id="468:1793" data-name="Wells / Navigation / Screen Header">
        <p className="font-['Noto_Sans_KR:Regular'] font-normal relative shrink-0 text-[22px] text-left whitespace-nowrap" data-node-id="I468:1793;394:2396">
          ‹
        </p>
        <p className="font-['Noto_Sans_KR:Bold'] font-bold relative shrink-0 text-[18px] text-center w-[310px]" data-node-id="I468:1793;394:2397">
          1:1 문의
        </p>
      </a>
      <div className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[0] left-[24px] text-[#202d25] text-[23px] top-[96px] w-[342px]" data-node-id="468:1796">
        <p className="leading-[normal] mb-0">팜이와 웰스에</p>
        <p className="leading-[normal]">궁금한 점을 남겨주세요</p>
      </div>
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Medium'] font-medium leading-[normal] left-[24px] text-[#202d25] text-[13px] top-[200px] w-[342px]" data-node-id="468:1797">
        문의 제목
      </p>
      <div className="absolute bg-[#f3f5f4] h-[52px] left-[24px] overflow-clip rounded-[12px] top-[228px] w-[342px]" data-node-id="468:1798" data-name="Wells / Form / Input Field">
        <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[21px] left-[16px] text-[#59665d] text-[14px] top-[15px] whitespace-nowrap" data-node-id="I468:1798;394:2210">
          제목을 입력해 주세요.
        </p>
      </div>
      <div className="absolute bg-[#f3f5f4] h-[166px] left-[24px] overflow-clip rounded-[12px] top-[305px] w-[342px]" data-node-id="468:1800" data-name="문의 내용 입력">
        <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[normal] left-[16px] text-[#59665d] text-[14px] top-[16px] w-[310px]" data-node-id="468:1801">
          문의 내용을 입력해 주세요.
        </p>
      </div>
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[normal] left-[24px] text-[#59665d] text-[12px] top-[485px] w-[342px]" data-node-id="468:1802">
        답변은 문의 내역에서 확인할 수 있어요.
      </p>
      <a className="absolute bg-[#14452b] content-stretch cursor-pointer flex h-[52px] items-center justify-center left-[24px] rounded-[26px] top-[545px] w-[342px]" data-node-id="468:1803" data-name="문의 접수하기">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[22px] relative shrink-0 text-[16px] text-center text-white tracking-[-2%] whitespace-nowrap" data-node-id="I468:1803;519:2120">
          문의 접수하기
        </p>
      </a>
    </div>
  );
}

return Component;
})();
// (3) 문의 접수 완료 [모바일] · Figma 468:1805
const S468_1805 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const img = `${assetPathPrefix}/67166fd24a8df890.png`;

function Wells158X({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[158px]"} data-node-id="394:3161" data-name="Wells / 이미지 · 팜이 / 팜이 캐릭터 · 158x158">
      <div className="absolute left-0 size-[158px] top-0" data-node-id="394:3160" data-name="팜이">
        <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={img} />
      </div>
    </div>
  );
}

function Component() {
  return (
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="468:1805" data-name="(3) 문의 접수 완료 [모바일]">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Medium'] font-medium leading-[24px] left-[195px] text-[#202d25] text-[17px] text-center top-[35px] tracking-[-1%] w-[342px]" data-node-id="468:1806">
        문의 접수 완료
      </p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[38px] left-[195px] text-[#202d25] text-[28px] text-center top-[317px] tracking-[-1%] w-[342px]" data-node-id="468:1807">
        문의가 접수됐어요!
      </p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[20px] left-[195px] text-[#59665d] text-[14px] text-center top-[373px] tracking-[-1%] w-[318px]" data-node-id="468:1808">
        문의 내역에서 답변을 확인할 수 있어요. (체험 화면)
      </p>
      <a className="absolute bg-[#14452b] content-stretch cursor-pointer flex h-[44px] items-center justify-center left-[24px] rounded-[9999px] top-[536px] w-[330px]" data-node-id="468:1809" data-name="Wells / 공통 버튼">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[20px] relative shrink-0 text-[15px] text-[color:var(--neutral-pure-white,white)] text-left tracking-[-1%] whitespace-nowrap" data-node-id="I468:1809;519:2122">
          고객센터 돌아가기
        </p>
      </a>
      <a className="absolute bg-[#e7f6eb] content-stretch cursor-pointer flex h-[52px] items-center justify-center left-[24px] rounded-[9999px] top-[596px] w-[330px]" data-node-id="468:1810" data-name="Wells / Button / Product">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[24px] relative shrink-0 text-[#14452b] text-[17px] text-left tracking-[-1%] whitespace-nowrap" data-node-id="I468:1810;519:2124">
          홈으로 돌아가기
        </p>
      </a>
      <Wells158X className="absolute left-[116px] size-[158px] top-[131px]" />
    </div>
  );
}

return Component;
})();
// (4) 전화 상담 안내 [모바일] · Figma 476:1715
const S476_1715 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const img = `${assetPathPrefix}/67166fd24a8df890.png`;

function Wells158X({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[158px]"} data-node-id="394:3161" data-name="Wells / 이미지 · 팜이 / 팜이 캐릭터 · 158x158">
      <div className="absolute left-0 size-[158px] top-0" data-node-id="394:3160" data-name="팜이">
        <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={img} />
      </div>
    </div>
  );
}

function Component() {
  return (
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="476:1715" data-name="(4) 전화 상담 안내 [모바일]">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Medium'] font-medium leading-[24px] left-[195px] text-[#202d25] text-[17px] text-center top-[35px] tracking-[-1%] w-[342px]" data-node-id="476:1716">
        전화 상담 안내
      </p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[38px] left-[195px] text-[#202d25] text-[28px] text-center top-[317px] tracking-[-1%] w-[342px]" data-node-id="476:1717">
        1588-4113
      </p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[20px] left-[195px] text-[#59665d] text-[14px] text-center top-[373px] tracking-[-1%] w-[318px]" data-node-id="476:1718">
        평일 09:00~18:00 · 토요일 09:00~13:00
      </p>
      <a className="absolute bg-[#14452b] content-stretch cursor-pointer flex h-[44px] items-center justify-center left-[24px] rounded-[9999px] top-[536px] w-[330px]" data-node-id="476:1719" data-name="Wells / 공통 버튼">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[20px] relative shrink-0 text-[15px] text-[color:var(--neutral-pure-white,white)] text-left tracking-[-1%] whitespace-nowrap" data-node-id="I476:1719;519:2122">
          고객센터 돌아가기
        </p>
      </a>
      <a className="absolute bg-[#e7f6eb] content-stretch cursor-pointer flex h-[52px] items-center justify-center left-[24px] rounded-[9999px] top-[596px] w-[330px]" data-node-id="476:1720" data-name="Wells / Button / Product">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[24px] relative shrink-0 text-[#14452b] text-[17px] text-left tracking-[-1%] whitespace-nowrap" data-node-id="I476:1720;519:2124">
          홈으로 돌아가기
        </p>
      </a>
      <Wells158X className="absolute left-[116px] size-[158px] top-[131px]" />
    </div>
  );
}

return Component;
})();

export const screens = {"389:12869":S389_12869,"468:1773":S468_1773,"468:1791":S468_1791,"468:1805":S468_1805,"476:1715":S476_1715};
