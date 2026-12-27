import React from "react";
// Wells design components: native editable JSX from the corresponding Figma screens.
// (1) 내 기기 관리 [모바일] · Figma 389:11866
const S389_11866 = (() => {
function Component() {
  return (
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="389:11866" data-name="(1) 내 기기 관리 [모바일]">
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] left-[24px] text-[#202d25] text-[23px] top-[92px] w-[342px]" data-node-id="389:11867">
        내 작은 정원을 한눈에 관리해요
      </p>
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] left-[24px] text-[#59665d] text-[13px] top-[147px] whitespace-nowrap" data-node-id="389:11868">
        등록된 미니팜 1대
      </p>
      <div className="absolute content-stretch flex flex-col gap-[28px] items-start left-[24px] top-[227px] w-[342px]" data-node-id="389:11869">
        <div className="bg-white content-stretch flex flex-col gap-[8px] items-start pt-[24px] px-[15px] relative rounded-[20px] shrink-0 w-full" data-node-id="389:11870" data-name="등록 기기">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[#117539] text-[11px] whitespace-nowrap" data-node-id="389:11871">
            ● 연결됨 · Wi-Fi
          </p>
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] relative shrink-0 text-[#202d25] text-[22px] whitespace-nowrap" data-node-id="389:11872">
            우리 집 미니팜
          </p>
          <a className="bg-[#e7f6eb] content-stretch cursor-pointer flex flex-col items-start overflow-clip p-[10px] relative rounded-[12px] shrink-0 w-[312px]" data-node-id="529:2657" data-name="재배 상태 안내">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[#117539] text-[11px] text-left whitespace-pre" data-node-id="529:2658">{`청경채가 자라는 중이에요 · 성장 기록 확인  ›`}</p>
          </a>
          <a className="[word-break:break-word] content-stretch cursor-pointer flex font-['Noto_Sans_KR:Regular'] font-normal h-[48px] items-center justify-between leading-[1.5] relative shrink-0 text-left w-full whitespace-nowrap" data-node-id="394:2385" data-name="기기 상세 보기">
            <p className="relative shrink-0 text-[#202d25] text-[14px]" data-node-id="I394:2385;394:2337">
              기기 정보 및 관리
            </p>
            <p className="relative shrink-0 text-[#59665d] text-[16px]" data-node-id="I394:2385;394:2338">
              ›
            </p>
          </a>
        </div>
        <a className="bg-[#14452b] content-stretch cursor-pointer flex h-[48px] items-center justify-center relative rounded-[25px] shrink-0 w-full" data-node-id="394:2393" data-name="회원가입 / Primary button">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[14px] text-[color:var(--color-white,white)] text-left whitespace-nowrap" data-node-id="I394:2393;519:2120">
            ＋ 새 미니팜 등록하기
          </p>
        </a>
      </div>
      <div className="[word-break:break-word] absolute content-stretch flex gap-[12px] items-center left-[24px] text-[#202d25] top-[28px] w-[342px]" data-node-id="650:1847" data-name="Wells / Navigation / Screen Header">
        <button className="block cursor-pointer font-['Noto_Sans_KR:Regular'] font-normal leading-[0] relative shrink-0 text-[22px] text-left whitespace-nowrap" data-node-id="I650:1847;394:2396">
          <p className="leading-[1.5]">‹</p>
        </button>
        <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] relative shrink-0 text-[18px] text-center w-[310px]" data-node-id="I650:1847;394:2397">
          내 기기 관리
        </p>
      </div>
    </div>
  );
}

return Component;
})();
// (2) 기기 정보 및 관리 [모바일] · Figma 389:11915
const S389_11915 = (() => {
type WellsNavigationMenuRowProps = {
  className?: string;
  type?: "Disconnect device";
};

function WellsNavigationMenuRow({ className, type = "Disconnect device" }: WellsNavigationMenuRowProps) {
  return (
    <div className={className || "content-stretch flex flex-col items-start px-[16px] py-[12px] relative rounded-[16px] w-[342px]"} data-node-id="394:2408">
      <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[1.5] py-[6px] relative shrink-0 text-[12px] w-[310px] whitespace-nowrap" data-node-id="394:2405" data-name="기기 연결 해제">
        <p className="font-['Noto_Sans_KR:Regular'] font-normal relative shrink-0 text-[#202d25]" data-node-id="394:2406">
          기기 연결 해제
        </p>
        <p className="font-['Noto_Sans_KR:Medium'] font-medium relative shrink-0 text-[#117539]" data-node-id="394:2407">
          ›
        </p>
      </div>
    </div>
  );
}

function WellsNavigationScreenHeader({ className }: { className?: string }) {
  return (
    <div className={className || "[word-break:break-word] content-stretch flex gap-[12px] items-center leading-[1.5] relative text-[#202d25] w-[342px]"} data-node-id="394:2398" data-name="Wells / Navigation / Screen Header">
      <p className="font-['Noto_Sans_KR:Regular'] font-normal relative shrink-0 text-[22px] whitespace-nowrap" data-node-id="394:2396">
        ‹
      </p>
      <p className="font-['Noto_Sans_KR:Bold'] font-bold relative shrink-0 text-[18px] text-center w-[310px]" data-node-id="394:2397">
        기기 정보 및 관리
      </p>
    </div>
  );
}

function Component() {
  return (
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="389:11915" data-name="(2) 기기 정보 및 관리 [모바일]">
      <WellsNavigationScreenHeader className="[word-break:break-word] absolute content-stretch cursor-pointer flex gap-[12px] items-center leading-[1.5] left-[24px] text-[#202d25] top-[28px] w-[342px]" />
      <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[12px] items-start leading-[1.5] left-[24px] top-[96px] w-[342px] whitespace-nowrap" data-node-id="389:11919" data-name="소개">
        <p className="font-['Noto_Sans_KR:Bold'] font-bold relative shrink-0 text-[#202d25] text-[23px]" data-node-id="389:11920">
          내 미니팜 관리하기
        </p>
        <p className="font-['Noto_Sans_KR:Regular'] font-normal relative shrink-0 text-[#59665d] text-[12px]" data-node-id="389:11921">
          기기 이름과 연결 상태를 확인하세요.
        </p>
      </div>
      <div className="[word-break:break-word] absolute bg-white content-stretch flex flex-col gap-[8px] h-[100px] items-start leading-[1.5] left-[24px] pt-[24px] px-[15px] rounded-[20px] top-[197px] w-[342px] whitespace-nowrap" data-node-id="389:11922" data-name="등록 기기">
        <p className="font-['Noto_Sans_KR:Medium'] font-medium relative shrink-0 text-[#117539] text-[11px]" data-node-id="389:11923">
          ● 연결됨 · Wi-Fi
        </p>
        <p className="font-['Noto_Sans_KR:Bold'] font-bold relative shrink-0 text-[#202d25] text-[22px]" data-node-id="389:11924">
          우리 집 미니팜
        </p>
      </div>
      <div className="[word-break:break-word] absolute bg-white content-stretch cursor-pointer flex flex-col gap-[12px] items-start leading-[1.5] left-[24px] p-[20px] rounded-[20px] text-[12px] text-left top-[410px] w-[342px]" data-node-id="389:11925" data-name="기기 설정">
        <a className="content-stretch flex items-center justify-between py-[6px] relative shrink-0 w-[302px]" data-node-id="389:11926" data-name="Wi-Fi 연결 관리">
          <p className="font-['Noto_Sans_KR:Regular'] font-normal relative shrink-0 text-[#202d25] whitespace-nowrap" data-node-id="389:11927">
            Wi-Fi 연결 관리
          </p>
          <p className="font-['Noto_Sans_KR:Medium'] font-medium relative shrink-0 text-[#117539] whitespace-pre" data-node-id="389:11928">{`연결됨  ›`}</p>
        </a>
        <a className="content-stretch flex items-center justify-between py-[6px] relative shrink-0 w-[302px]" data-node-id="389:11929" data-name="기기 정보">
          <p className="font-['Noto_Sans_KR:Regular'] font-normal relative shrink-0 text-[#202d25] whitespace-nowrap" data-node-id="389:11930">
            기기 정보
          </p>
          <p className="font-['Noto_Sans_KR:Medium'] font-medium relative shrink-0 text-[#117539] whitespace-pre" data-node-id="389:11931">{`모델 · 등록 정보  ›`}</p>
        </a>
      </div>
      <a className="absolute bg-[#14452b] content-stretch cursor-pointer flex h-[48px] items-center justify-center left-[24px] rounded-[25px] top-[538px] w-[342px]" data-node-id="394:2402" data-name="회원가입 / Primary button">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[14px] text-[color:var(--color-white,white)] text-left whitespace-nowrap" data-node-id="I394:2402;519:2120">
          변경사항 저장
        </p>
      </a>
      <WellsNavigationMenuRow className="absolute content-stretch cursor-pointer flex flex-col items-start left-[24px] px-[16px] py-[12px] rounded-[16px] top-[314px] w-[342px]" />
    </div>
  );
}

return Component;
})();
// (3) 기기 상세 정보 [모바일] · Figma 468:1757
const S468_1757 = (() => {
function Component() {
  return (
    <div className="bg-white relative size-full" data-node-id="468:1757" data-name="(3) 기기 상세 정보 [모바일]">
      <a className="[word-break:break-word] absolute content-stretch cursor-pointer flex gap-[12px] items-center leading-[1.5] left-[24px] text-[#202d25] top-[28px] w-[342px]" data-node-id="468:1759" data-name="Wells / Navigation / Screen Header">
        <p className="font-['Noto_Sans_KR:Regular'] font-normal relative shrink-0 text-[22px] text-left whitespace-nowrap" data-node-id="I468:1759;394:2396">
          ‹
        </p>
        <p className="font-['Noto_Sans_KR:Bold'] font-bold relative shrink-0 text-[18px] text-center w-[310px]" data-node-id="I468:1759;394:2397">
          기기 상세 정보
        </p>
      </a>
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[normal] left-[24px] text-[#202d25] text-[23px] top-[100px] w-[342px]" data-node-id="468:1762">
        내 미니팜 정보
      </p>
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[normal] left-[24px] text-[#59665d] text-[12px] top-[140px] w-[342px]" data-node-id="468:1763">
        등록된 기기의 기본 정보를 확인해 주세요.
      </p>
      <div className="[word-break:break-word] absolute bg-[#f3f5f4] h-[242px] leading-[normal] left-[24px] overflow-clip rounded-[16px] top-[195px] w-[342px]" data-node-id="468:1764" data-name="기기 정보 카드">
        <p className="absolute font-['Noto_Sans_KR:Regular'] font-normal left-[20px] text-[#59665d] text-[12px] top-[20px] w-[302px]" data-node-id="468:1765">
          기기 이름
        </p>
        <p className="absolute font-['Noto_Sans_KR:Medium'] font-medium left-[20px] text-[#202d25] text-[17px] top-[43px] w-[302px]" data-node-id="468:1766">
          우리 집 미니팜
        </p>
        <p className="absolute font-['Noto_Sans_KR:Regular'] font-normal left-[20px] text-[#59665d] text-[12px] top-[90px] w-[302px]" data-node-id="468:1767">
          제품 모델
        </p>
        <p className="absolute font-['Noto_Sans_KR:Medium'] font-medium left-[20px] text-[#202d25] text-[17px] top-[113px] w-[302px]" data-node-id="468:1768">
          Wells mini
        </p>
        <p className="absolute font-['Noto_Sans_KR:Regular'] font-normal left-[20px] text-[#59665d] text-[12px] top-[160px] w-[302px]" data-node-id="468:1769">
          연결 상태
        </p>
        <p className="absolute font-['Noto_Sans_KR:Medium'] font-medium left-[20px] text-[#202d25] text-[17px] top-[183px] w-[302px]" data-node-id="468:1770">
          ● 연결됨 · Wi-Fi
        </p>
      </div>
      <a className="absolute bg-[#14452b] content-stretch cursor-pointer flex h-[52px] items-center justify-center left-[24px] rounded-[26px] top-[490px] w-[342px]" data-node-id="468:1771" data-name="기기 정보 및 관리">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[22px] relative shrink-0 text-[16px] text-center text-white tracking-[-2%] whitespace-nowrap" data-node-id="I468:1771;519:2120">
          기기 정보 및 관리
        </p>
      </a>
    </div>
  );
}

return Component;
})();
// (4) 기기 연결 해제 확인 [모바일] · Figma 468:1688
const S468_1688 = (() => {
type WellsNavigationMenuRowProps = {
  className?: string;
  type?: "Disconnect device";
};

function WellsNavigationMenuRow({ className, type = "Disconnect device" }: WellsNavigationMenuRowProps) {
  return (
    <div className={className || "content-stretch flex flex-col items-start px-[16px] py-[12px] relative rounded-[16px] w-[342px]"} data-node-id="394:2408">
      <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[1.5] py-[6px] relative shrink-0 text-[12px] w-[310px] whitespace-nowrap" data-node-id="394:2405" data-name="기기 연결 해제">
        <p className="font-['Noto_Sans_KR:Regular'] font-normal relative shrink-0 text-[#202d25]" data-node-id="394:2406">
          기기 연결 해제
        </p>
        <p className="font-['Noto_Sans_KR:Medium'] font-medium relative shrink-0 text-[#117539]" data-node-id="394:2407">
          ›
        </p>
      </div>
    </div>
  );
}

function WellsNavigationScreenHeader({ className }: { className?: string }) {
  return (
    <div className={className || "[word-break:break-word] content-stretch flex gap-[12px] items-center leading-[1.5] relative text-[#202d25] w-[342px]"} data-node-id="394:2398" data-name="Wells / Navigation / Screen Header">
      <p className="font-['Noto_Sans_KR:Regular'] font-normal relative shrink-0 text-[22px] whitespace-nowrap" data-node-id="394:2396">
        ‹
      </p>
      <p className="font-['Noto_Sans_KR:Bold'] font-bold relative shrink-0 text-[18px] text-center w-[310px]" data-node-id="394:2397">
        기기 정보 및 관리
      </p>
    </div>
  );
}

function Component() {
  return (
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="468:1688" data-name="(4) 기기 연결 해제 확인 [모바일]">
      <WellsNavigationScreenHeader className="[word-break:break-word] absolute content-stretch flex gap-[12px] items-center leading-[1.5] left-[24px] text-[#202d25] top-[28px] w-[342px]" />
      <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[12px] items-start leading-[1.5] left-[24px] top-[96px] w-[342px] whitespace-nowrap" data-node-id="468:1690" data-name="소개">
        <p className="font-['Noto_Sans_KR:Bold'] font-bold relative shrink-0 text-[#202d25] text-[23px]" data-node-id="468:1691">
          내 미니팜 관리하기
        </p>
        <p className="font-['Noto_Sans_KR:Regular'] font-normal relative shrink-0 text-[#59665d] text-[12px]" data-node-id="468:1692">
          기기 이름과 연결 상태를 확인하세요.
        </p>
      </div>
      <div className="[word-break:break-word] absolute bg-white content-stretch flex flex-col gap-[8px] h-[100px] items-start leading-[1.5] left-[24px] pt-[24px] px-[15px] rounded-[20px] top-[197px] w-[342px] whitespace-nowrap" data-node-id="468:1693" data-name="등록 기기">
        <p className="font-['Noto_Sans_KR:Medium'] font-medium relative shrink-0 text-[#117539] text-[11px]" data-node-id="468:1694">
          ● 연결됨 · Wi-Fi
        </p>
        <p className="font-['Noto_Sans_KR:Bold'] font-bold relative shrink-0 text-[#202d25] text-[22px]" data-node-id="468:1695">
          우리 집 미니팜
        </p>
      </div>
      <div className="[word-break:break-word] absolute bg-white content-stretch flex flex-col gap-[12px] items-start leading-[1.5] left-[24px] p-[20px] rounded-[20px] text-[12px] top-[410px] w-[342px]" data-node-id="468:1696" data-name="기기 설정">
        <div className="content-stretch flex items-center justify-between py-[6px] relative shrink-0 w-[302px]" data-node-id="468:1697" data-name="Wi-Fi 연결 관리">
          <p className="font-['Noto_Sans_KR:Regular'] font-normal relative shrink-0 text-[#202d25] whitespace-nowrap" data-node-id="468:1698">
            Wi-Fi 연결 관리
          </p>
          <p className="font-['Noto_Sans_KR:Medium'] font-medium relative shrink-0 text-[#117539] whitespace-pre" data-node-id="468:1699">{`연결됨  ›`}</p>
        </div>
        <div className="content-stretch flex items-center justify-between py-[6px] relative shrink-0 w-[302px]" data-node-id="468:1700" data-name="기기 정보">
          <p className="font-['Noto_Sans_KR:Regular'] font-normal relative shrink-0 text-[#202d25] whitespace-nowrap" data-node-id="468:1701">
            기기 정보
          </p>
          <p className="font-['Noto_Sans_KR:Medium'] font-medium relative shrink-0 text-[#117539] whitespace-pre" data-node-id="468:1702">{`모델 · 등록 정보  ›`}</p>
        </div>
      </div>
      <div className="absolute bg-[#14452b] content-stretch flex h-[48px] items-center justify-center left-[24px] rounded-[25px] top-[538px] w-[342px]" data-node-id="468:1703" data-name="회원가입 / Primary button">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[14px] text-[color:var(--color-white,white)] whitespace-nowrap" data-node-id="I468:1703;519:2120">
          변경사항 저장
        </p>
      </div>
      <WellsNavigationMenuRow className="absolute content-stretch flex flex-col items-start left-[24px] px-[16px] py-[12px] rounded-[16px] top-[314px] w-[342px]" />
      <div className="absolute bg-[#00000073] h-[780px] left-0 top-0 w-[390px]" data-node-id="468:1712" data-name="팝업 딤" />
      <div className="absolute bg-white h-[280px] left-[24px] overflow-clip rounded-[24px] top-[247px] w-[342px]" data-node-id="468:1713" data-name="기기 연결 해제 확인 팝업">
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[normal] left-[171px] text-[#202d25] text-[20px] text-center top-[32px] w-[294px]" data-node-id="468:1714">
          미니팜 연결을 해제할까요?
        </p>
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[normal] left-[171px] text-[#59665d] text-[14px] text-center top-[86px] w-[294px]" data-node-id="468:1715">
          연결을 해제하면 기기를 다시 등록해야 해요.
        </p>
        <a className="absolute bg-[#14452b] content-stretch cursor-pointer flex h-[52px] items-center justify-center left-[24px] rounded-[26px] top-[145px] w-[294px]" data-node-id="468:1716" data-name="연결 해제하기">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[22px] relative shrink-0 text-[16px] text-center text-white tracking-[-2%] whitespace-nowrap" data-node-id="I468:1716;519:2120">
            연결 해제하기
          </p>
        </a>
        <a className="-translate-x-1/2 absolute bg-[#e2f5e9] block cursor-pointer h-[52px] left-1/2 overflow-clip rounded-[26px] top-[208px] w-[294px]" data-node-id="470:4858" data-name="취소">
          <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Medium'] font-medium leading-[22px] left-[147px] text-[#14452b] text-[16px] text-center top-[15px] tracking-[-2%] whitespace-nowrap" data-node-id="470:4859">
            취소
          </p>
        </a>
      </div>
    </div>
  );
}

return Component;
})();
// (5) 기기 연결 해제 완료 [모바일] · Figma 468:1720
const S468_1720 = (() => {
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
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="468:1720" data-name="(5) 기기 연결 해제 완료 [모바일]">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Medium'] font-medium leading-[24px] left-[195px] text-[#202d25] text-[17px] text-center top-[35px] tracking-[-1%] w-[342px]" data-node-id="468:1721">
        기기 연결 해제 완료
      </p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[38px] left-[195px] text-[#202d25] text-[28px] text-center top-[317px] tracking-[-1%] w-[342px]" data-node-id="468:1722">
        미니팜 연결을 해제했어요.
      </p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[20px] left-[195px] text-[#59665d] text-[14px] text-center top-[373px] tracking-[-1%] w-[318px]" data-node-id="468:1723">
        언제든 새 기기를 다시 등록할 수 있어요.
      </p>
      <a className="absolute bg-[#14452b] content-stretch cursor-pointer flex h-[44px] items-center justify-center left-[24px] rounded-[9999px] top-[536px] w-[330px]" data-node-id="468:1724" data-name="Wells / 공통 버튼">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[20px] relative shrink-0 text-[15px] text-[color:var(--neutral-pure-white,white)] text-left tracking-[-1%] whitespace-nowrap" data-node-id="I468:1724;519:2122">
          새 미니팜 등록하기
        </p>
      </a>
      <a className="absolute bg-[#e7f6eb] content-stretch cursor-pointer flex h-[52px] items-center justify-center left-[24px] rounded-[9999px] top-[596px] w-[330px]" data-node-id="468:1725" data-name="Wells / Button / Product">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[24px] relative shrink-0 text-[#14452b] text-[17px] text-left tracking-[-1%] whitespace-nowrap" data-node-id="I468:1725;519:2124">
          내 기기 관리로 돌아가기
        </p>
      </a>
      <Wells158X className="absolute left-[116px] size-[158px] top-[131px]" />
    </div>
  );
}

return Component;
})();
export const screens = {'389:11866':S389_11866, '389:11915':S389_11915, '468:1757':S468_1757, '468:1688':S468_1688, '468:1720':S468_1720};
