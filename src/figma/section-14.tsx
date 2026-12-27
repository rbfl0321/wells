import React from "react";
// Wells design components: native editable JSX from the corresponding Figma screens.
// (1) 알림 설정 [모바일] · Figma 389:12022
const S389_12022 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const img = `${assetPathPrefix}/cbe3b1f1f1f4244f.svg`;
const img1 = `${assetPathPrefix}/16f92935183572ad.svg`;

function Wells342X({ className }: { className?: string }) {
  return (
    <div className={className || "[word-break:break-word] bg-[#ffffff80] content-stretch flex flex-col gap-[6px] items-start p-[18px] relative rounded-[18px] w-[342px] whitespace-nowrap"} data-node-id="394:2975" data-name="Wells / 기기 등록·상태 / 알림 수신 안내 · 342x98">
      <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] relative shrink-0 text-[#202d25] text-[13px]" data-node-id="394:2973">
        알림이 오지 않나요?
      </p>
      <div className="font-['Noto_Sans_KR:Regular'] font-normal leading-[0] relative shrink-0 text-[#59665d] text-[12px]" data-node-id="394:2974">
        <p className="leading-[1.5] mb-0">사용 중인 기기나 브라우저의 알림 권한을</p>
        <p className="leading-[1.5]">허용했는지 확인해 주세요.</p>
      </div>
    </div>
  );
}

function Wells302X({ className }: { className?: string }) {
  return (
    <div className={className || "content-stretch flex gap-[12px] items-center relative w-[302px]"} data-node-id="394:2965" data-name="Wells / 버튼 / 새로운 소식과 이벤트 · 302x42">
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start leading-[1.5] relative shrink-0 w-[248px] whitespace-nowrap" data-node-id="394:2960" data-name="알림 설명">
        <p className="font-['Noto_Sans_KR:Medium'] font-medium relative shrink-0 text-[#202d25] text-[13px]" data-node-id="394:2961">
          새로운 소식과 이벤트
        </p>
        <p className="font-['Noto_Sans_KR:Regular'] font-normal relative shrink-0 text-[#59665d] text-[12px]" data-node-id="394:2962">
          미니팜의 새로운 소식과 혜택을 받아요.
        </p>
      </div>
      <div className="h-[24px] relative shrink-0 w-[42px]" data-node-id="394:2963" data-name="알림 꺼짐">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={img} />
      </div>
    </div>
  );
}

function Component() {
  return (
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="389:12022" data-name="(1) 알림 설정 [모바일]">
      <div className="absolute content-stretch flex flex-col gap-[20px] items-start left-[24px] top-[96px] w-[342px]" data-node-id="389:12023" data-name="콘텐츠">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[342px] whitespace-nowrap" data-node-id="394:2915" data-name="알림 소개">
          <div className="font-['Noto_Sans_KR:Bold'] font-bold leading-[0] relative shrink-0 text-[#202d25] text-[23px]" data-node-id="I394:2915;394:2421">
            <p className="leading-[1.5] mb-0">필요한 순간에</p>
            <p className="leading-[1.5]">팜이가 알려드릴게요</p>
          </div>
          <p className="font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[12px]" data-node-id="I394:2915;394:2422">
            받고 싶은 소식을 직접 선택해 주세요.
          </p>
        </div>
        <div className="bg-white content-stretch flex flex-col gap-[12px] items-start p-[20px] relative rounded-[20px] shrink-0 w-[342px]" data-node-id="394:2939" data-name="재배 알림">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] relative shrink-0 text-[#117539] text-[12px] whitespace-nowrap" data-node-id="I394:2939;394:2919">
            내 미니팜 소식
          </p>
          <a className="content-stretch cursor-pointer flex gap-[12px] items-center relative shrink-0 w-[302px]" data-node-id="I394:2939;394:2920" data-name="물 보충 알림">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start leading-[1.5] relative shrink-0 text-left w-[248px] whitespace-nowrap" data-node-id="I394:2939;394:2921" data-name="알림 설명">
              <p className="font-['Noto_Sans_KR:Medium'] font-medium relative shrink-0 text-[#202d25] text-[13px]" data-node-id="I394:2939;394:2922">
                물 보충 알림
              </p>
              <p className="font-['Noto_Sans_KR:Regular'] font-normal relative shrink-0 text-[#59665d] text-[10px]" data-node-id="I394:2939;394:2923">
                물이 부족하면 알려드려요.
              </p>
            </div>
            <div className="h-[24px] relative shrink-0 w-[42px]" data-node-id="I394:2939;394:2924" data-name="알림 켜짐">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={img1} />
            </div>
          </a>
          <a className="content-stretch cursor-pointer flex gap-[12px] items-center relative shrink-0 w-[302px]" data-node-id="I394:2939;394:2926" data-name="수확 시기 알림">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start leading-[1.5] relative shrink-0 text-left w-[248px] whitespace-nowrap" data-node-id="I394:2939;394:2927" data-name="알림 설명">
              <p className="font-['Noto_Sans_KR:Medium'] font-medium relative shrink-0 text-[#202d25] text-[13px]" data-node-id="I394:2939;394:2928">
                수확 시기 알림
              </p>
              <p className="font-['Noto_Sans_KR:Regular'] font-normal relative shrink-0 text-[#59665d] text-[10px]" data-node-id="I394:2939;394:2929">
                채소를 수확할 때가 되면 알려드려요.
              </p>
            </div>
            <div className="h-[24px] relative shrink-0 w-[42px]" data-node-id="I394:2939;394:2930" data-name="알림 켜짐">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={img1} />
            </div>
          </a>
          <a className="content-stretch cursor-pointer flex gap-[12px] items-center relative shrink-0 w-[302px]" data-node-id="I394:2939;394:2932" data-name="기기 연결 알림">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start leading-[1.5] relative shrink-0 text-left w-[248px] whitespace-nowrap" data-node-id="I394:2939;394:2933" data-name="알림 설명">
              <p className="font-['Noto_Sans_KR:Medium'] font-medium relative shrink-0 text-[#202d25] text-[13px]" data-node-id="I394:2939;394:2934">
                기기 연결 알림
              </p>
              <p className="font-['Noto_Sans_KR:Regular'] font-normal relative shrink-0 text-[#59665d] text-[10px]" data-node-id="I394:2939;394:2935">
                연결 끊김 등 기기 상태를 알려드려요.
              </p>
            </div>
            <div className="h-[24px] relative shrink-0 w-[42px]" data-node-id="I394:2939;394:2936" data-name="알림 켜짐">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={img1} />
            </div>
          </a>
        </div>
        <div className="bg-white content-stretch flex flex-col gap-[12px] items-start p-[20px] relative rounded-[20px] shrink-0 w-[342px]" data-node-id="389:12047" data-name="기타 소식">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] relative shrink-0 text-[#117539] text-[12px] whitespace-nowrap" data-node-id="389:12048">
            소식 및 혜택
          </p>
          <Wells302X className="content-stretch flex gap-[12px] items-center relative shrink-0 w-[302px]" />
        </div>
        <Wells342X className="[word-break:break-word] bg-[#ffffff80] content-stretch cursor-pointer flex flex-col gap-[6px] items-start p-[18px] relative rounded-[18px] shrink-0 text-left w-[342px] whitespace-nowrap" />
        <a className="bg-[#14452b] content-stretch cursor-pointer flex h-[48px] items-center justify-center relative rounded-[25px] shrink-0 w-[342px]" data-node-id="394:2984" data-name="회원가입 / Primary button">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[14px] text-[color:var(--color-white,white)] text-left whitespace-nowrap" data-node-id="I394:2984;519:2120">
            알림 설정 저장
          </p>
        </a>
      </div>
      <div className="[word-break:break-word] absolute content-stretch flex gap-[12px] items-center left-[24px] text-[#202d25] top-[28px] w-[342px]" data-node-id="650:1839" data-name="Wells / Navigation / Screen Header">
        <button className="block cursor-pointer font-['Noto_Sans_KR:Regular'] font-normal leading-[0] relative shrink-0 text-[22px] text-left whitespace-nowrap" data-node-id="I650:1839;394:2396">
          <p className="leading-[1.5]">‹</p>
        </button>
        <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] relative shrink-0 text-[18px] text-center w-[310px]" data-node-id="I650:1839;394:2397">
          알림 설정
        </p>
      </div>
    </div>
  );
}

return Component;
})();
// (2) 알림 설정 · 수신 끔 [모바일] · Figma 469:1799
const S469_1799 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const img = `${assetPathPrefix}/cbe3b1f1f1f4244f.svg`;
const img1 = `${assetPathPrefix}/5f23030c2cac93e3.svg`;

function Wells342X({ className }: { className?: string }) {
  return (
    <div className={className || "[word-break:break-word] bg-[#ffffff80] content-stretch flex flex-col gap-[6px] items-start p-[18px] relative rounded-[18px] w-[342px] whitespace-nowrap"} data-node-id="394:2975" data-name="Wells / 기기 등록·상태 / 알림 수신 안내 · 342x98">
      <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] relative shrink-0 text-[#202d25] text-[13px]" data-node-id="394:2973">
        알림이 오지 않나요?
      </p>
      <div className="font-['Noto_Sans_KR:Regular'] font-normal leading-[0] relative shrink-0 text-[#59665d] text-[12px]" data-node-id="394:2974">
        <p className="leading-[1.5] mb-0">사용 중인 기기나 브라우저의 알림 권한을</p>
        <p className="leading-[1.5]">허용했는지 확인해 주세요.</p>
      </div>
    </div>
  );
}

function Wells302X({ className }: { className?: string }) {
  return (
    <div className={className || "content-stretch flex gap-[12px] items-center relative w-[302px]"} data-node-id="394:2965" data-name="Wells / 버튼 / 새로운 소식과 이벤트 · 302x42">
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start leading-[1.5] relative shrink-0 w-[248px] whitespace-nowrap" data-node-id="394:2960" data-name="알림 설명">
        <p className="font-['Noto_Sans_KR:Medium'] font-medium relative shrink-0 text-[#202d25] text-[13px]" data-node-id="394:2961">
          새로운 소식과 이벤트
        </p>
        <p className="font-['Noto_Sans_KR:Regular'] font-normal relative shrink-0 text-[#59665d] text-[12px]" data-node-id="394:2962">
          미니팜의 새로운 소식과 혜택을 받아요.
        </p>
      </div>
      <div className="h-[24px] relative shrink-0 w-[42px]" data-node-id="394:2963" data-name="알림 꺼짐">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={img} />
      </div>
    </div>
  );
}

function Component() {
  return (
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="469:1799" data-name="(2) 알림 설정 · 수신 끔 [모바일]">
      <div className="absolute content-stretch flex flex-col gap-[20px] items-start left-[24px] top-[96px] w-[342px]" data-node-id="469:1800" data-name="콘텐츠">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[342px] whitespace-nowrap" data-node-id="469:1801" data-name="알림 소개">
          <div className="font-['Noto_Sans_KR:Bold'] font-bold leading-[0] relative shrink-0 text-[#202d25] text-[23px]" data-node-id="I469:1801;394:2421">
            <p className="leading-[1.5] mb-0">필요한 순간에</p>
            <p className="leading-[1.5]">팜이가 알려드릴게요</p>
          </div>
          <p className="font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[12px]" data-node-id="I469:1801;394:2422">
            받고 싶은 소식을 직접 선택해 주세요.
          </p>
        </div>
        <div className="bg-white content-stretch flex flex-col gap-[12px] items-start p-[20px] relative rounded-[20px] shrink-0 w-[342px]" data-node-id="486:2040" data-name="재배 알림">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] relative shrink-0 text-[#117539] text-[12px] whitespace-nowrap" data-node-id="I486:2040;486:2019">
            내 미니팜 소식
          </p>
          <a className="content-stretch cursor-pointer flex gap-[12px] items-center relative shrink-0 w-[302px]" data-node-id="I486:2040;486:2020" data-name="물 보충 알림">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start leading-[1.5] relative shrink-0 text-left w-[248px] whitespace-nowrap" data-node-id="I486:2040;486:2021" data-name="알림 설명">
              <p className="font-['Noto_Sans_KR:Medium'] font-medium relative shrink-0 text-[#202d25] text-[13px]" data-node-id="I486:2040;486:2022">
                물 보충 알림
              </p>
              <p className="font-['Noto_Sans_KR:Regular'] font-normal relative shrink-0 text-[#59665d] text-[10px]" data-node-id="I486:2040;486:2023">
                물이 부족하면 알려드려요.
              </p>
            </div>
            <div className="h-[24px] relative shrink-0 w-[42px]" data-node-id="I486:2040;486:2024" data-name="알림 꺼짐">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={img1} />
            </div>
          </a>
          <a className="content-stretch cursor-pointer flex gap-[12px] items-center relative shrink-0 w-[302px]" data-node-id="I486:2040;486:2026" data-name="수확 시기 알림">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start leading-[1.5] relative shrink-0 text-left w-[248px] whitespace-nowrap" data-node-id="I486:2040;486:2027" data-name="알림 설명">
              <p className="font-['Noto_Sans_KR:Medium'] font-medium relative shrink-0 text-[#202d25] text-[13px]" data-node-id="I486:2040;486:2028">
                수확 시기 알림
              </p>
              <p className="font-['Noto_Sans_KR:Regular'] font-normal relative shrink-0 text-[#59665d] text-[10px]" data-node-id="I486:2040;486:2029">
                채소를 수확할 때가 되면 알려드려요.
              </p>
            </div>
            <div className="h-[24px] relative shrink-0 w-[42px]" data-node-id="I486:2040;486:2030" data-name="알림 꺼짐">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={img1} />
            </div>
          </a>
          <a className="content-stretch cursor-pointer flex gap-[12px] items-center relative shrink-0 w-[302px]" data-node-id="I486:2040;486:2032" data-name="기기 연결 알림">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start leading-[1.5] relative shrink-0 text-left w-[248px] whitespace-nowrap" data-node-id="I486:2040;486:2033" data-name="알림 설명">
              <p className="font-['Noto_Sans_KR:Medium'] font-medium relative shrink-0 text-[#202d25] text-[13px]" data-node-id="I486:2040;486:2034">
                기기 연결 알림
              </p>
              <p className="font-['Noto_Sans_KR:Regular'] font-normal relative shrink-0 text-[#59665d] text-[10px]" data-node-id="I486:2040;486:2035">
                연결 끊김 등 기기 상태를 알려드려요.
              </p>
            </div>
            <div className="h-[24px] relative shrink-0 w-[42px]" data-node-id="I486:2040;486:2036" data-name="알림 꺼짐">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={img1} />
            </div>
          </a>
        </div>
        <div className="bg-white content-stretch flex flex-col gap-[12px] items-start p-[20px] relative rounded-[20px] shrink-0 w-[342px]" data-node-id="469:1803" data-name="기타 소식">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] relative shrink-0 text-[#117539] text-[12px] whitespace-nowrap" data-node-id="469:1804">
            소식 및 혜택
          </p>
          <Wells302X className="content-stretch flex gap-[12px] items-center relative shrink-0 w-[302px]" />
        </div>
        <Wells342X className="[word-break:break-word] bg-[#ffffff80] content-stretch flex flex-col gap-[6px] items-start p-[18px] relative rounded-[18px] shrink-0 w-[342px] whitespace-nowrap" />
        <a className="bg-[#14452b] content-stretch cursor-pointer flex h-[48px] items-center justify-center relative rounded-[25px] shrink-0 w-[342px]" data-node-id="469:1807" data-name="회원가입 / Primary button">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[14px] text-[color:var(--color-white,white)] text-left whitespace-nowrap" data-node-id="I469:1807;519:2120">
            알림 설정 저장
          </p>
        </a>
      </div>
      <div className="[word-break:break-word] absolute content-stretch flex gap-[12px] items-center left-[24px] text-[#202d25] top-[28px] w-[342px]" data-node-id="650:1843" data-name="Wells / Navigation / Screen Header">
        <a className="block cursor-pointer font-['Noto_Sans_KR:Regular'] font-normal leading-[0] relative shrink-0 text-[22px] whitespace-nowrap" data-node-id="I650:1843;394:2396">
          <p className="leading-[1.5]">‹</p>
        </a>
        <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] relative shrink-0 text-[18px] text-center w-[310px]" data-node-id="I650:1843;394:2397">
          알림 설정
        </p>
      </div>
    </div>
  );
}

return Component;
})();
// (3) 알림 · 내 미니팜 소식 [모바일] · Figma 389:13977
const S389_13977 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const img = `${assetPathPrefix}/66dfc326ed725b0f.svg`;
const img1 = `${assetPathPrefix}/3ff40e23996abf23.svg`;

function WellsNavigationBackControlNotification({ className }: { className?: string }) {
  return <div className={className || "overflow-clip relative size-[44px]"} data-node-id="394:3000" data-name="Wells / Navigation / Back Control/Notification 44" />;
}

type WellsNotificationStatusGuidanceProps = {
  className?: string;
  state?: "New notification";
};

function WellsNotificationStatusGuidance({ className, state = "New notification" }: WellsNotificationStatusGuidanceProps) {
  return (
    <div className={className || "[word-break:break-word] content-stretch flex flex-col gap-[var(--spacing-8,8px)] items-start overflow-clip relative tracking-[-1%] w-[342px]"} data-node-id="394:2989">
      <div className="font-['Noto_Sans_KR:Bold'] font-bold leading-[0] relative shrink-0 text-[#202d25] text-[24px] w-full" data-node-id="394:2987">
        <p className="leading-[32px] mb-0">내 미니팜의</p>
        <p className="leading-[32px]">새로운 소식이 도착했어요</p>
      </div>
      <p className="font-['Noto_Sans_KR:Regular'] font-normal leading-[20px] relative shrink-0 text-[#59665d] text-[13px] w-full" data-node-id="394:2988">
        작은 변화도 놓치지 않도록 팜이가 알려드려요.
      </p>
    </div>
  );
}

function Component() {
  return (
    <div className="bg-gradient-to-t content-stretch flex flex-col from-[#f5fcf6] from-[1.248%] gap-[var(--spacing-24,24px)] items-start p-[var(--spacing-24,24px)] relative size-full to-[64.872%] to-white" data-node-id="389:13977" data-name="(3) 알림 · 내 미니팜 소식 [모바일]">
      <div className="h-[33px] relative shrink-0 w-[342px]" data-node-id="389:13978" data-name="알림 헤더">
        <div className="absolute content-stretch flex gap-[var(--spacing-12,12px)] items-center left-0 p-[var(--spacing-0,0px)] top-0 w-[342px]" data-node-id="I389:13978;3:681" data-name="상단 내비게이션">
          <div className="content-stretch flex h-[33px] items-center relative shrink-0 w-[7px]" data-node-id="I389:13978;154:188" data-name="Icon / Chevron left">
            <div className="absolute left-[-8.79px] size-[24px] top-[6.8px]" data-node-id="I389:13978;154:189" data-name="벡터 아이콘">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={img} />
            </div>
          </div>
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[24px] relative shrink-0 text-[#202d25] text-[17px] text-center tracking-[-1%] w-[310px]" data-node-id="I389:13978;3:683">
            알림
          </p>
        </div>
      </div>
      <WellsNotificationStatusGuidance className="[word-break:break-word] content-stretch flex flex-col gap-[var(--spacing-8,8px)] items-start overflow-clip relative shrink-0 tracking-[-1%] w-[342px]" />
      <div className="content-stretch flex flex-col gap-[var(--spacing-12,12px)] items-start overflow-clip relative shrink-0 w-[342px]" data-node-id="389:13982" data-name="오늘 받은 알림">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[18px] relative shrink-0 text-[#117539] text-[12px] tracking-[-1%] whitespace-nowrap" data-node-id="389:13983">
          오늘 · 새로운 알림 2
        </p>
        <button className="bg-[var(--surface-white,white)] content-stretch cursor-pointer flex flex-col gap-[var(--spacing-12,12px)] items-start p-[var(--spacing-20,20px)] relative rounded-[var(--radius-20,20px)] shrink-0 w-full" data-node-id="389:13984" data-name="물 보충 알림 · 미확인">
          <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="I389:13984;188:133" data-name="종류와 수신 시간">
            <div className="content-stretch flex gap-[var(--spacing-8,8px)] items-center overflow-clip relative shrink-0" data-node-id="I389:13984;188:134" data-name="새 알림 표시">
              <div className="relative shrink-0 size-[6px]" data-node-id="I389:13984;188:135" data-name="읽지 않음">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={img1} />
              </div>
              <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[18px] relative shrink-0 text-[#117539] text-[12px] text-left tracking-[-1%] whitespace-nowrap" data-node-id="I389:13984;188:136">
                물 보충 알림
              </p>
            </div>
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[18px] relative shrink-0 text-[#59665d] text-[12px] text-left tracking-[-1%] whitespace-nowrap" data-node-id="I389:13984;188:137">
              방금 전
            </p>
          </div>
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[24px] min-w-full relative shrink-0 text-[#202d25] text-[17px] text-left tracking-[-1%] w-[min-content]" data-node-id="I389:13984;188:138">
            미니팜에 물이 필요해요
          </p>
          <div className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[0] min-w-full relative shrink-0 text-[#59665d] text-[14px] text-left tracking-[-1%] w-[min-content]" data-node-id="I389:13984;188:139">
            <p className="leading-[22px] mb-0">물통의 물이 부족해요.</p>
            <p className="leading-[22px]">건강하게 자랄 수 있도록 물을 채워주세요.</p>
          </div>
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[20px] relative shrink-0 text-[#117539] text-[13px] text-left tracking-[-1%] whitespace-nowrap" data-node-id="I389:13984;188:140">
            물 보충 방법 보기
          </p>
        </button>
        <button className="bg-[var(--surface-white,white)] content-stretch cursor-pointer flex flex-col gap-[var(--spacing-12,12px)] items-start p-[var(--spacing-20,20px)] relative rounded-[var(--radius-20,20px)] shrink-0 w-full" data-node-id="389:13985" data-name="수확 시기 알림 · 미확인">
          <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="I389:13985;188:133" data-name="종류와 수신 시간">
            <div className="content-stretch flex gap-[var(--spacing-8,8px)] items-center overflow-clip relative shrink-0" data-node-id="I389:13985;188:134" data-name="새 알림 표시">
              <div className="relative shrink-0 size-[6px]" data-node-id="I389:13985;188:135" data-name="읽지 않음">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={img1} />
              </div>
              <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[18px] relative shrink-0 text-[#117539] text-[12px] text-left tracking-[-1%] whitespace-nowrap" data-node-id="I389:13985;188:136">
                수확 시기 알림
              </p>
            </div>
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[18px] relative shrink-0 text-[#59665d] text-[12px] text-left tracking-[-1%] whitespace-nowrap" data-node-id="I389:13985;188:137">
              10분 전
            </p>
          </div>
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[24px] min-w-full relative shrink-0 text-[#202d25] text-[17px] text-left tracking-[-1%] w-[min-content]" data-node-id="I389:13985;188:138">
            양상추가 수확을 기다려요
          </p>
          <div className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[0] min-w-full relative shrink-0 text-[#59665d] text-[14px] text-left tracking-[-1%] w-[min-content]" data-node-id="I389:13985;188:139">
            <p className="leading-[22px] mb-0">싱싱한 잎을 수확할 때가 되었어요.</p>
            <p className="leading-[22px]">첫 수확의 기쁨을 기록으로 남겨보세요.</p>
          </div>
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[20px] relative shrink-0 text-[#117539] text-[13px] text-left tracking-[-1%] whitespace-nowrap" data-node-id="I389:13985;188:140">
            수확 안내 보기
          </p>
        </button>
      </div>
      <div className="content-stretch flex flex-col gap-[var(--spacing-12,12px)] items-start overflow-clip relative shrink-0 w-[342px]" data-node-id="389:13986" data-name="안내">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[20px] relative shrink-0 text-[#59665d] text-[13px] tracking-[-1%] w-full" data-node-id="389:13987">
          알림을 누르면 필요한 관리를 바로 시작할 수 있어요.
        </p>
        <a className="content-stretch cursor-pointer flex h-[48px] items-center justify-center relative shrink-0 w-full" data-node-id="394:2996" data-name="알림 설정으로 이동">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[22px] relative shrink-0 text-[#117539] text-[15px] text-left tracking-[-1%] whitespace-nowrap" data-node-id="I394:2996;519:2128">
            알림 설정 변경
          </p>
        </a>
      </div>
      <WellsNavigationBackControlNotification className="absolute block cursor-pointer left-[16px] size-[44px] top-[18px]" />
    </div>
  );
}

return Component;
})();
// (4) 알림 도착 · 물 보충 배너 [모바일] · Figma 389:13991
const S389_13991 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const imgTypeNotification36 = `${assetPathPrefix}/4d6522e37d469f8c.svg`;
const imgTypeBack = `${assetPathPrefix}/cbe44ee49bcbf71a.svg`;
const imgTypeBell = `${assetPathPrefix}/e5aedc00dc5f4e41.svg`;
const imgVector14 = `${assetPathPrefix}/9c8cea738006ca19.svg`;
const imgVector15 = `${assetPathPrefix}/9ba4405b254598b3.svg`;
const img = `${assetPathPrefix}/22aed948c67c6fca.svg`;
const imgEllipse1 = `${assetPathPrefix}/36ecad67d20de21c.svg`;

type WellsControlToggleProps = {
  className?: string;
  type?: "Notification 36";
};

function WellsControlToggle({ className, type = "Notification 36" }: WellsControlToggleProps) {
  return (
    <div className={className || "h-[21px] relative w-[36px]"} data-node-id="394:3071">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTypeNotification36} />
    </div>
  );
}

type WellsIconNavigationActionProps = {
  className?: string;
  type?: "Back" | "Bell";
};

function WellsIconNavigationAction({ className, type = "Back" }: WellsIconNavigationActionProps) {
  const isBell = type === "Bell";
  return (
    <div className={className || `relative ${isBell ? "size-[18px]" : "size-[24px]"}`} id={isBell ? "node-394_3060" : "node-394_3007"}>
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={isBell ? imgTypeBell : imgTypeBack} />
    </div>
  );
}

type WellsControlCircularIndicatorProps = {
  className?: string;
  mode?: "Water low";
};

function WellsControlCircularIndicator({ className, mode = "Water low" }: WellsControlCircularIndicatorProps) {
  return (
    <div className={className || "content-stretch flex flex-col gap-[var(--spacing-4,4px)] items-center overflow-clip p-[var(--spacing-0,0px)] relative w-[218px]"} data-node-id="394:3050">
      <div className="[word-break:break-word] content-stretch drop-shadow-[0px_12px_14px_#1a4d331f] flex flex-col gap-[var(--spacing-0,0px)] items-center justify-center overflow-clip p-[var(--spacing-0,0px)] relative rounded-[var(--radius-full,9999px)] shrink-0 size-[198px] whitespace-nowrap" data-node-id="394:3044" data-name="Setting value">
        <p className="font-['Noto_Sans_KR:Regular'] font-normal leading-[20px] relative shrink-0 text-[#59665d] text-[14px] tracking-[-1%]" data-node-id="394:3045">
          물통잔량
        </p>
        <div className="content-stretch flex gap-[var(--spacing-4,4px)] items-center justify-center leading-[1.5] overflow-clip p-[var(--spacing-0,0px)] relative shrink-0 text-[color:var(--color-leaf-900,#14452b)] w-[170px]" data-node-id="394:3046" data-name="Value and unit">
          <p className="font-['Noto_Sans_KR:Bold'] font-bold relative shrink-0 text-[48px]" data-node-id="394:3047">
            0
          </p>
          <p className="font-['Noto_Sans_KR:Medium'] font-medium relative shrink-0 text-[25px]" data-node-id="394:3048">
            %
          </p>
        </div>
        <p className="font-['Noto_Sans_KR:Regular'] font-normal leading-[16px] relative shrink-0 text-[#59665d] text-[12px] tracking-[-1%]" data-node-id="394:3049">
          물이 부족해요
        </p>
      </div>
    </div>
  );
}

type WellsControlMetricLabelProps = {
  className?: string;
  type?: "Temperature notification" | "Lighting notification" | "Water notification";
};

function WellsControlMetricLabel({ className, type = "Temperature notification" }: WellsControlMetricLabelProps) {
  const isLightingNotification = type === "Lighting notification";
  const isWaterNotification = type === "Water notification";
  return (
    <div className={className || "content-stretch flex flex-col gap-[var(--spacing-8,8px)] items-center p-[var(--spacing-0,0px)] relative w-[36px]"} id={isWaterNotification ? "node-394_3040" : isLightingNotification ? "node-394_3033" : "node-394_3025"}>
      <p className={`[word-break:break-word] font-["Noto_Sans_KR:Regular"] font-normal leading-[16px] relative shrink-0 text-[12px] text-center tracking-[-1%] ${isWaterNotification ? "text-[#117539] w-full" : "min-w-full text-[#202d25] w-[min-content]"}`} id={isWaterNotification ? "node-394_3039" : isLightingNotification ? "node-394_3031" : "node-394_3023"}>
        {isWaterNotification ? "급수" : isLightingNotification ? "조명" : "온도"}
      </p>
      {["Temperature notification", "Lighting notification"].includes(type) && (
        <div className="h-0 relative shrink-0 w-[36px]" id={isLightingNotification ? "node-394_3032" : "node-394_3024"}>
          <div className="absolute inset-[-0.25px_0]">
            <img alt="" className="block max-w-none size-full" src={isLightingNotification ? imgVector15 : imgVector14} />
          </div>
        </div>
      )}
    </div>
  );
}

function WellsLegacyHelperCaption({ className }: { className?: string }) {
  return (
    <div className={className || "content-stretch flex flex-col gap-[var(--spacing-4,4px)] items-center overflow-clip p-[var(--spacing-0,0px)] relative w-[342px]"} data-node-id="394:3019" data-name="Wells / Legacy / Helper Caption · 394:3019">
      <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[18px] relative shrink-0 text-[#59665d] text-[13px] tracking-[-1%] whitespace-nowrap" data-node-id="394:3018">
        원하는 순간, 간편하게 ON / OFF
      </p>
    </div>
  );
}

function WellsLegacyWiFiStatus({ className }: { className?: string }) {
  return (
    <div className={className || '[word-break:break-word] content-stretch flex font-["Noto_Sans_KR:Regular"] font-normal gap-[var(--spacing-6,6px)] items-start justify-center overflow-clip p-[var(--spacing-0,0px)] relative w-[79px] whitespace-nowrap'} data-node-id="394:3013" data-name="Wells / Legacy / Wi-Fi Status · 394:3013">
      <p className="leading-[1.5] relative shrink-0 text-[#117539] text-[10px]" data-node-id="394:3011">
        ●
      </p>
      <p className="leading-[16px] relative shrink-0 text-[#59665d] text-[12px] tracking-[-1%]" data-node-id="394:3012">
        Wi-Fi 연결됨
      </p>
    </div>
  );
}

function Component() {
  return (
    <div className="bg-[var(--color-white,white)] relative size-full" data-node-id="389:13991" data-name="(4) 알림 도착 · 물 보충 배너 [모바일]">
      <a className="absolute content-stretch cursor-pointer flex gap-[var(--spacing-0,0px)] items-center left-[16px] overflow-clip p-[var(--spacing-8,8px)] top-[24px]" data-node-id="389:13992" data-name="메뉴로 돌아가기">
        <div className="content-stretch flex h-[28px] items-center relative shrink-0 w-[8px]" data-node-id="389:13993" data-name="Icon / Chevron left">
          <WellsIconNavigationAction className="absolute left-[-8.5px] size-[24px] top-[4.71px]" />
        </div>
      </a>
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Medium'] font-medium leading-[24px] left-[155px] text-[#202d25] text-[17px] top-[35px] tracking-[-1%] whitespace-nowrap" data-node-id="389:13995">
        스마트 제어
      </p>
      <div className="absolute h-[54px] left-[24px] top-[102px] w-[342px]" data-node-id="389:13996" data-name="Device identity">
        <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[var(--spacing-4,4px)] items-start left-0 overflow-clip p-[var(--spacing-0,0px)] top-0 tracking-[-1%] w-[342px] whitespace-nowrap" data-node-id="I389:13996;3:749" data-name="Device identity">
          <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[32px] relative shrink-0 text-[#202d25] text-[24px]" data-node-id="I389:13996;3:750">
            우리 집 미니팜
          </p>
          <p className="font-['Noto_Sans_KR:Regular'] font-normal leading-[18px] relative shrink-0 text-[#59665d] text-[13px]" data-node-id="I389:13996;3:751">
            작은 텃밭을 손끝으로 돌보세요.
          </p>
        </div>
      </div>
      <WellsLegacyWiFiStatus className="[word-break:break-word] absolute content-stretch flex font-['Noto_Sans_KR:Regular'] font-normal gap-[var(--spacing-6,6px)] items-start justify-center left-[24px] overflow-clip p-[var(--spacing-0,0px)] top-[179px] w-[79px] whitespace-nowrap" />
      <WellsLegacyHelperCaption className="absolute content-stretch flex flex-col gap-[var(--spacing-4,4px)] items-center left-[24px] overflow-clip p-[var(--spacing-0,0px)] top-[773px] w-[342px]" />
      <div className="absolute h-[83px] left-[24px] top-[648px] w-[342px]" data-node-id="389:14002" data-name="Device power row">
        <div className="absolute content-stretch flex gap-[var(--spacing-32,32px)] items-center left-0 overflow-clip p-[var(--spacing-20,20px)] rounded-[var(--radius-14,14px)] top-0 w-[342px]" data-node-id="I389:14002;3:760" data-name="Device power row">
          <div aria-hidden className="absolute bg-[var(--color-white,white)] inset-0 pointer-events-none rounded-[var(--radius-14,14px)]" />
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--spacing-4,4px)] items-start overflow-clip p-[var(--spacing-0,0px)] relative shrink-0 tracking-[-1%] w-[210px] whitespace-nowrap" data-node-id="I389:14002;3:761" data-name="Control label">
            <p className="font-['Noto_Sans_KR:Medium'] font-medium leading-[24px] relative shrink-0 text-[#202d25] text-[17px]" data-node-id="I389:14002;3:762">
              기기 전원
            </p>
            <p className="font-['Noto_Sans_KR:Regular'] font-normal leading-[16px] relative shrink-0 text-[#59665d] text-[12px]" data-node-id="I389:14002;3:763">
              켜짐 · 급수 대기
            </p>
          </div>
          <div className="h-[34px] relative shrink-0 w-[60px]" data-node-id="I389:14002;3:764" data-name="전원 스위치">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={img} />
          </div>
          <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_-2px_4px_16px_0px_#8ad7a540]" />
        </div>
      </div>
      <div className="absolute bg-[var(--surface-white,white)] h-[123px] left-[344px] rounded-bl-[var(--radius-10,10px)] rounded-tl-[var(--radius-10,10px)] shadow-[0px_4px_4px_0px_#0000001a] top-[109px] w-[46px]" data-node-id="389:14003" />
      <WellsControlMetricLabel className="absolute content-stretch cursor-pointer flex flex-col gap-[var(--spacing-8,8px)] items-center left-[349px] p-[var(--spacing-0,0px)] top-[122px] w-[36px]" />
      <WellsControlMetricLabel className="absolute content-stretch cursor-pointer flex flex-col gap-[var(--spacing-8,8px)] items-center left-[349px] p-[var(--spacing-0,0px)] top-[162px] w-[36px]" type="Lighting notification" />
      <WellsControlMetricLabel className="absolute content-stretch flex flex-col gap-[var(--spacing-8,8px)] items-center left-[349px] p-[var(--spacing-0,0px)] top-[200px] w-[36px]" type="Water notification" />
      <div className="absolute left-[352px] size-[4px] top-[199px]" data-node-id="389:14012">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
      </div>
      <div className="absolute bg-[var(--color-white,white)] border-[8.535px] border-[var(--color-leaf-100,#e3f3e7)] border-solid left-[68px] overflow-clip rounded-[var(--radius-full,9999px)] shadow-[0px_14.632px_31.702px_0px_#2e8f4f1f] size-[253.614px] top-[332px]" data-node-id="389:14013" data-name="원형 물통">
        <WellsControlCircularIndicator className="absolute content-stretch flex flex-col gap-[var(--spacing-4,4px)] items-center left-[9.46px] overflow-clip p-[var(--spacing-0,0px)] top-[19.59px] w-[218px]" />
      </div>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[18px] left-1/2 text-[#59665d] text-[13px] text-center top-[608px] tracking-[-1%] w-[342px]" data-node-id="389:14024">
        물을 채우면 급수를 다시 시작할 수 있어요.
      </p>
      <div className="absolute content-stretch flex gap-[var(--spacing-4,4px)] h-[21px] items-center left-[124px] overflow-clip p-[var(--spacing-0,0px)] top-[178px] w-[119px]" data-node-id="389:14025" data-name="알림 받기">
        <WellsIconNavigationAction className="relative shrink-0 size-[18px]" type="Bell" />
        <a className="content-stretch cursor-pointer flex flex-col gap-[var(--spacing-4,4px)] items-start overflow-clip p-[var(--spacing-0,0px)] relative shrink-0 w-[47px]" data-node-id="529:2852" data-name="알림 제목">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[16px] relative shrink-0 text-[#202d25] text-[12px] text-left tracking-[-1%] whitespace-nowrap" data-node-id="529:2853">
            알림받기
          </p>
        </a>
        <WellsControlToggle className="h-[21px] relative shrink-0 w-[36px]" />
      </div>
      <a className="absolute bg-[#ffffff00] block cursor-pointer h-[43px] left-[44px] top-[668px] w-[210px]" data-node-id="389:14032" data-name="컴포넌트 이동 Control label" />
      <a className="absolute bg-[#ffffff00] block cursor-pointer h-[34px] left-[286px] top-[673px] w-[60px]" data-node-id="389:14033" data-name="컴포넌트 이동 전원 스위치" />
      <div className="absolute bg-[var(--surface-white,white)] content-stretch cursor-pointer drop-shadow-[0px_4px_8px_#1731261a] flex flex-col gap-[var(--spacing-4,4px)] items-start left-[24px] pl-[var(--spacing-16,16px)] pr-[var(--spacing-12,12px)] py-[var(--spacing-8,8px)] rounded-[var(--radius-20,20px)] top-[224px] w-[342px]" data-node-id="389:14034" data-name="물 보충 알림 배너">
        <div className="content-stretch flex gap-[var(--spacing-8,8px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="I389:14034;198:149" data-name="배너 제목과 닫기">
          <a className="[word-break:break-word] block flex-[1_0_0] font-['Noto_Sans_KR:Medium'] font-medium leading-[0] min-w-px relative text-[#202d25] text-[17px] tracking-[-1%]" data-node-id="I389:14034;198:150">
            <p className="leading-[24px]">미니팜에 물이 필요해요</p>
          </a>
          <button className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[44px]" data-node-id="I389:14034;198:151" data-name="배너 닫기">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[18px] relative shrink-0 text-[#59665d] text-[12px] text-left tracking-[-1%] whitespace-nowrap" data-node-id="I389:14034;198:152">
              닫기
            </p>
          </button>
        </div>
        <a className="content-stretch flex h-[32px] items-center overflow-clip relative shrink-0 w-full" data-node-id="I389:14034;198:153" data-name="물 보충 방법 열기">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[22px] relative shrink-0 text-[#117539] text-[14px] text-left tracking-[-1%] whitespace-nowrap" data-node-id="I389:14034;198:154">
            급수가 멈췄어요. 물 보충 방법 보기
          </p>
        </a>
      </div>
    </div>
  );
}

return Component;
})();
// (5) 알림 도착 · 수확 시기 팝업 [모바일] · Figma 389:14035
const S389_14035 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const imgWellsIconChevronLeft = `${assetPathPrefix}/4914d617b59c054e.svg`;
const img = `${assetPathPrefix}/001c899103f09cff.png`;
const img1 = `${assetPathPrefix}/67166fd24a8df890.png`;

function WellsIconChevronLeft({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[24px]"} data-node-id="396:1916" data-name="Wells / Icon / Chevron Left">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWellsIconChevronLeft} />
    </div>
  );
}

function Component() {
  return (
    <div className="bg-white relative size-full" data-node-id="389:14035" data-name="(5) 알림 도착 · 수확 시기 팝업 [모바일]">
      <div className="absolute h-[100px] left-0 overflow-clip top-0 w-[390px]" data-node-id="485:2069">
        <a className="absolute content-stretch cursor-pointer flex h-[33px] items-center left-[32px] top-[31px] w-[8px]" data-node-id="I485:2069;485:2057" data-name="Icon / Chevron left">
          <WellsIconChevronLeft className="absolute left-[-8.5px] size-[24px] top-[6.71px]" />
        </a>
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Medium'] font-medium leading-[24px] left-[195px] text-[#202d25] text-[17px] text-center top-[35px] tracking-[-1%] w-[342px]" data-node-id="I485:2069;485:2059">
          오늘의 관리
        </p>
        <a className="absolute block cursor-pointer left-[16px] size-[44px] top-[24px]" data-node-id="I485:2069;485:2060" data-name="기록에서 알림으로 돌아가기" />
      </div>
      <div className="absolute h-[833px] left-0 overflow-clip top-[100px] w-[390px]" data-node-id="389:14041" data-name="Frame">
        <div className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[0] left-[24px] text-[#202d25] text-[24px] top-[24px] tracking-[-1%] w-[342px]" data-node-id="389:14042">
          <p className="leading-[32px] mb-0">초록이의 양상추가</p>
          <p className="leading-[32px]">수확할 만큼 자랐어요</p>
        </div>
        <div className="absolute bg-[#e7f6eb] h-[258px] left-[24px] overflow-clip rounded-[var(--radius-20,20px)] top-[116px] w-[342px]" data-node-id="389:14043" data-name="Frame">
          <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[20px] left-[95px] text-[#117539] text-[14px] top-[18px] tracking-[-1%] w-[153px]" data-node-id="389:14044">
            양상추 · 수확할 준비 완료
          </p>
          <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[142px] items-center justify-center left-[calc(50%+0.5px)] top-[calc(50%-12px)] w-[125px]" data-node-id="389:14045">
            <div className="-scale-y-100 flex-none rotate-180">
              <div className="h-[142px] relative w-[125px]" data-name="기존 웰스 채소 이미지">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute h-full left-[-34.56%] max-w-none top-0 w-[176.77%]" src={img} />
                </div>
              </div>
            </div>
          </div>
          <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[20px] left-[calc(50%+0.5px)] text-[#202d25] text-[14px] text-center top-[196px] tracking-[-1%] w-[173px]" data-node-id="389:14046">
            싱싱하게 자란 잎을 수확해 보세요.
          </p>
          <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[16px] left-1/2 text-[#59665d] text-[12px] text-center top-[224px] tracking-[-1%] whitespace-nowrap" data-node-id="389:14047">
            잎의 크기와 상태를 확인한 뒤 수확해 주세요.
          </p>
        </div>
        <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Medium'] font-medium leading-[24px] left-[24px] text-[#202d25] text-[17px] top-[394px] tracking-[-1%] w-[342px]" data-node-id="389:14048">
          오늘 할 일
        </p>
        <div className="[word-break:break-word] absolute bg-[var(--neutral-pure-white,white)] border border-[#e2eae2] border-solid h-[105px] left-[24px] rounded-[var(--radius-20,20px)] top-[440px] tracking-[-1%] w-[342px]" data-node-id="389:14049" data-name="Frame">
          <p className="absolute font-['Noto_Sans_KR:Medium'] font-medium h-[23px] leading-[24px] left-[18px] text-[#202d25] text-[17px] top-[18px] w-[306px]" data-node-id="I389:14049;3:556">
            빛 상태 확인
          </p>
          <div className="absolute font-['Noto_Sans_KR:Regular'] font-normal h-[38px] leading-[0] left-[18px] text-[#59665d] text-[13px] top-[47px] w-[306px]" data-node-id="I389:14049;3:557">
            <p className="leading-[18px] mb-0">기기의 조명 상태를 살펴보고</p>
            <p className="leading-[18px]">재배 가이드에 따라 확인해요.</p>
          </div>
          <p className="absolute font-['Noto_Sans_KR:Regular'] font-normal h-[18px] leading-[16px] left-[279px] text-[#117539] text-[12px] top-[43px] w-[34px] whitespace-pre-wrap" data-node-id="I389:14049;3:558">{`  완료`}</p>
        </div>
        <div className="[word-break:break-word] absolute bg-[var(--neutral-pure-white,white)] border border-[#e2eae2] border-solid h-[104px] left-[24px] rounded-[var(--radius-20,20px)] top-[565px] tracking-[-1%] w-[342px]" data-node-id="389:14050" data-name="Frame">
          <p className="absolute font-['Noto_Sans_KR:Medium'] font-medium h-[23px] leading-[24px] left-[18px] text-[#202d25] text-[17px] top-[18px] w-[306px]" data-node-id="I389:14050;3:553">
            물 상태 확인
          </p>
          <div className="absolute font-['Noto_Sans_KR:Regular'] font-normal h-[38px] leading-[0] left-[18px] text-[#59665d] text-[13px] top-[47px] w-[306px]" data-node-id="I389:14050;3:554">
            <p className="leading-[18px] mb-0">물통의 수위를 확인해요. 부족하다면</p>
            <p className="leading-[18px]">제품 안내에 맞춰 보충해 주세요.</p>
          </div>
        </div>
        <a className="absolute bg-[#14452b] content-stretch cursor-pointer flex h-[44px] items-center justify-center left-[24px] rounded-[9999px] top-[690px] w-[342px]" data-node-id="389:14051" data-name="Frame">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[20px] relative shrink-0 text-[15px] text-[color:var(--neutral-pure-white,white)] text-left tracking-[-1%] whitespace-nowrap" data-node-id="I389:14051;519:2122">
            오늘의 관리 완료
          </p>
        </a>
        <a className="absolute bg-[#e7f6eb] content-stretch cursor-pointer flex h-[52px] items-center justify-center left-[24px] rounded-[9999px] top-[755px] w-[342px]" data-node-id="389:14052" data-name="Frame">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[24px] relative shrink-0 text-[#14452b] text-[17px] text-left tracking-[-1%] whitespace-nowrap" data-node-id="I389:14052;519:2124">
            성장 일지 보기
          </p>
        </a>
      </div>
      <div className="absolute bg-[#17312666] h-[844px] left-0 top-0 w-[390px]" data-node-id="389:14053" data-name="팝업 배경" />
      <div className="absolute bg-[var(--surface-white,white)] content-stretch flex flex-col gap-[var(--spacing-20,20px)] items-center left-[24px] pb-[var(--spacing-20,20px)] pt-[var(--spacing-24,24px)] px-[var(--spacing-24,24px)] rounded-[var(--radius-24,24px)] top-[217px] w-[342px]" data-node-id="529:2878" data-name="수확 시기 안내 팝업">
        <div className="bg-[#e7f6eb] content-stretch flex items-start overflow-clip px-[var(--spacing-12,12px)] py-[var(--spacing-4,4px)] relative rounded-[var(--radius-full,9999px)] shrink-0" data-node-id="529:2879" data-name="수확 배지">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[18px] relative shrink-0 text-[#117539] text-[12px] tracking-[-1%] whitespace-nowrap" data-node-id="529:2880">
            수확 시기 알림
          </p>
        </div>
        <div className="relative shrink-0 size-[96px]" data-node-id="529:3293" data-name="기뻐하는 팜이">
          <div className="absolute left-0 size-[96px] top-0" data-node-id="I529:3293;394:3160" data-name="팜이">
            <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={img1} />
          </div>
        </div>
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--spacing-12,12px)] items-center overflow-clip relative shrink-0 text-center tracking-[-1%] w-full" data-node-id="529:2882" data-name="수확 안내">
          <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[32px] relative shrink-0 text-[#202d25] text-[24px] w-full" data-node-id="529:2883">
            드디어 수확할 시간이에요
          </p>
          <div className="font-['Noto_Sans_KR:Regular'] font-normal leading-[0] relative shrink-0 text-[#59665d] text-[14px] w-full" data-node-id="529:2884">
            <p className="leading-[22px] mb-0">싱싱하게 자란 양상추를 수확하고</p>
            <p className="leading-[22px]">오늘의 기쁨을 기록해 보세요.</p>
          </div>
        </div>
        <div className="content-stretch cursor-pointer flex flex-col gap-[var(--spacing-8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="529:2885" data-name="수확 행동">
          <a className="bg-[#14452b] content-stretch flex h-[44px] items-center justify-center relative rounded-[9999px] shrink-0 w-full" data-node-id="529:2886" data-name="수확 기록 남기기">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[20px] relative shrink-0 text-[15px] text-[color:var(--neutral-pure-white,white)] text-left tracking-[-1%] whitespace-nowrap" data-node-id="I529:2886;519:2122">
              수확 기록 남기기
            </p>
          </a>
          <a className="content-stretch flex h-[44px] items-center justify-center px-[16px] relative shrink-0 w-[294px]" data-node-id="529:3290" data-name="나중에 하기">
            <div className="[word-break:break-word] flex flex-col font-['Noto_Sans_KR:Medium'] font-medium justify-center leading-[0] relative shrink-0 text-[#59665d] text-[15px] text-center tracking-[-1%] whitespace-nowrap" data-node-id="I529:3290;519:2128">
              <p className="leading-[22px]">나중에 할게요</p>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}

return Component;
})();
// (6) 알림에서 · 물 보충 방법 [모바일] · Figma 389:14055
const S389_14055 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const imgTypeBack = `${assetPathPrefix}/cbe44ee49bcbf71a.svg`;

type WellsIconNavigationActionProps = {
  className?: string;
  type?: "Back";
};

function WellsIconNavigationAction({ className, type = "Back" }: WellsIconNavigationActionProps) {
  return (
    <div className={className || "relative size-[24px]"} data-node-id="394:3007">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTypeBack} />
    </div>
  );
}

function Component() {
  return (
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="389:14055" data-name="(6) 알림에서 · 물 보충 방법 [모바일]">
      <div className="absolute bg-[var(--neutral-pure-white,white)] drop-shadow-[0px_0px_13.5px_#0000000f] h-[273px] left-[24px] rounded-[var(--radius-24,24px)] top-[248px] w-[342px]" data-node-id="529:2912" data-name="물 보충 안내 카드">
        <div className="absolute h-[24px] left-[21px] top-[21px] w-[300px]" data-node-id="529:2913" data-name="기기명과 예시 표시">
          <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Medium'] font-medium h-[24px] leading-[24px] left-0 text-[#202d25] text-[17px] top-0 tracking-[-1%] w-[190px]" data-node-id="529:2914">
            물을 채우는 순서
          </p>
        </div>
        <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[18px] left-[21px] text-[#59665d] text-[13px] top-[58px] tracking-[-1%] w-[200px]" data-node-id="529:2915">
          우리 집 미니팜 물 보충 안내
        </p>
        <div className="[word-break:break-word] absolute bg-[#f3f5f4] font-['Noto_Sans_KR:Regular'] font-normal h-[104px] leading-[16px] left-[21px] rounded-[var(--radius-16,16px)] text-[#59665d] text-[13px] top-[91px] tracking-[-1%] w-[300px] whitespace-pre-wrap" data-node-id="529:2916" data-name="물 보충 3단계">
          <p className="absolute h-[20px] left-[14px] top-[14px] w-[272px]" data-node-id="529:2917">{`01   제품 안내에 따라 물통을 열어요`}</p>
          <p className="absolute h-[20px] left-[14px] top-[42px] w-[272px]" data-node-id="529:2918">{`02   최대 수위선을 넘지 않게 채워요`}</p>
          <p className="absolute h-[20px] left-[14px] top-[70px] w-[272px]" data-node-id="529:2919">{`03   물통을 제자리에 장착해요`}</p>
        </div>
        <a className="absolute bg-[#14452b] block cursor-pointer h-[45px] left-[21px] rounded-[var(--radius-full,9999px)] top-[208px] w-[300px]" data-node-id="529:2920" data-name="스마트 제어 열기">
          <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal h-[21px] leading-[20px] left-[109.5px] text-[14px] text-[color:var(--neutral-pure-white,white)] text-left top-[12px] tracking-[-1%] w-[81px]" data-node-id="529:2921">
            물 보충했어요
          </p>
        </a>
        <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[18px] left-[246px] text-[#59665d] text-[13px] top-[23px] tracking-[-1%] w-[63px]" data-node-id="529:2922">
          관리 가이드
        </p>
      </div>
      <div className="absolute h-[15px] left-[24px] top-[738px] w-[342px]" data-node-id="529:2925" data-name="Help" />
      <a className="absolute content-stretch cursor-pointer flex gap-[var(--spacing-0,0px)] items-center left-[24px] overflow-clip p-[var(--spacing-8,8px)] top-[24px] w-[24px]" data-node-id="389:14058" data-name="메뉴로 돌아가기">
        <div className="content-stretch flex h-[28px] items-center relative shrink-0 w-[8px]" data-node-id="389:14059" data-name="Icon / Chevron left">
          <WellsIconNavigationAction className="absolute left-[-8.5px] size-[24px] top-[4.71px]" />
        </div>
      </a>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Medium'] font-medium leading-[24px] left-1/2 text-[#202d25] text-[17px] text-center top-[35px] tracking-[-1%] w-[342px]" data-node-id="389:14061">
        물 보충 안내
      </p>
      <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[var(--spacing-12,12px)] items-start leading-[0] left-[24px] overflow-clip top-[108px] tracking-[-1%] w-[342px]" data-node-id="389:14062" data-name="물 보충 안내 제목">
        <div className="font-['Noto_Sans_KR:Bold'] font-bold relative shrink-0 text-[#202d25] text-[24px] w-full" data-node-id="389:14063">
          <p className="leading-[32px] mb-0">미니팜에 물을</p>
          <p className="leading-[32px]">채워주세요</p>
        </div>
        <div className="font-['Noto_Sans_KR:Regular'] font-normal relative shrink-0 text-[#59665d] text-[14px] w-full" data-node-id="389:14064">
          <p className="leading-[22px] mb-0">물통이 비어 급수가 잠시 멈췄어요.</p>
          <p className="leading-[22px]">아래 순서대로 물을 보충해 주세요.</p>
        </div>
      </div>
      <a className="absolute content-stretch cursor-pointer flex h-[44px] items-center justify-center left-[24px] top-[552px] w-[342px]" data-node-id="394:3091" data-name="안내에서 알림으로 돌아가기">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[22px] relative shrink-0 text-[#117539] text-[15px] text-left tracking-[-1%] whitespace-nowrap" data-node-id="I394:3091;519:2128">
          알림으로 돌아가기
        </p>
      </a>
    </div>
  );
}

return Component;
})();
// (7) 알림에서 · 물 보충 확인 [모바일] · Figma 389:14067
const S389_14067 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const imgTypeBack = `${assetPathPrefix}/cbe44ee49bcbf71a.svg`;

type WellsNotificationStatusGuidanceProps = {
  className?: string;
  state?: "Water restored";
};

function WellsNotificationStatusGuidance({ className, state = "Water restored" }: WellsNotificationStatusGuidanceProps) {
  return (
    <div className={className || "[word-break:break-word] content-stretch flex flex-col gap-[var(--spacing-12,12px)] items-start overflow-clip relative tracking-[-1%] w-[342px]"} data-node-id="394:3100">
      <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[32px] relative shrink-0 text-[#202d25] text-[24px] whitespace-nowrap" data-node-id="394:3098">
        물 보충을 확인했어요
      </p>
      <div className="font-['Noto_Sans_KR:Regular'] font-normal leading-[0] min-w-full relative shrink-0 text-[#59665d] text-[14px] w-[min-content]" data-node-id="394:3099">
        <p className="leading-[22px] mb-0">물 잔량이 충분해요.</p>
        <p className="leading-[22px]">이제 미니팜을 다시 돌볼 수 있어요.</p>
      </div>
    </div>
  );
}

type WellsIconNavigationActionProps = {
  className?: string;
  type?: "Back";
};

function WellsIconNavigationAction({ className, type = "Back" }: WellsIconNavigationActionProps) {
  return (
    <div className={className || "relative size-[24px]"} data-node-id="394:3007">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTypeBack} />
    </div>
  );
}

function Component() {
  return (
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="389:14067" data-name="(7) 알림에서 · 물 보충 확인 [모바일]">
      <div className="absolute bg-[var(--color-white,white)] content-stretch drop-shadow-[0px_0px_13.5px_#0000000f] flex flex-col gap-[var(--spacing-12,12px)] items-start left-[24px] p-[var(--spacing-20,20px)] rounded-[var(--radius-24,24px)] top-[272px] w-[342px]" data-node-id="389:14068" data-name="연결된 미니팜 상태 카드">
        <div className="content-stretch flex items-start justify-between p-[var(--spacing-0,0px)] relative shrink-0 w-[300px]" data-node-id="389:14069" data-name="기기명과 예시 표시">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[24px] relative shrink-0 text-[#202d25] text-[17px] tracking-[-1%] whitespace-nowrap" data-node-id="389:14070">
            쑥쑥이
          </p>
        </div>
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[18px] relative shrink-0 text-[#59665d] text-[13px] tracking-[-1%] whitespace-nowrap" data-node-id="389:14071">
          청경채 · 키우는 중
        </p>
        <div className="h-[77px] relative shrink-0 w-[300px]" data-node-id="529:2948" data-name="온도 조명 급수 요약">
          <div className="[word-break:break-word] absolute bg-[#f3f5f4] content-stretch flex gap-[var(--spacing-12,12px)] items-start left-0 p-[var(--spacing-14,14px)] rounded-[var(--radius-16,16px)] top-0 tracking-[-1%] w-[300px] whitespace-nowrap" data-node-id="529:2949" data-name="온도 조명 급수 요약">
            <div className="content-stretch flex flex-col gap-[var(--spacing-4,4px)] items-start p-[var(--spacing-0,0px)] relative shrink-0 w-[82px]" data-node-id="529:2950" data-name="온도">
              <p className="font-['Noto_Sans_KR:Regular'] font-normal leading-[16px] relative shrink-0 text-[#59665d] text-[12px]" data-node-id="529:2951">
                온도
              </p>
              <p className="font-['Noto_Sans_KR:Medium'] font-medium leading-[28px] relative shrink-0 text-[#202d25] text-[20px]" data-node-id="529:2952">
                22°C
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[var(--spacing-4,4px)] items-start p-[var(--spacing-0,0px)] relative shrink-0 w-[82px]" data-node-id="529:2953" data-name="조명">
              <p className="font-['Noto_Sans_KR:Regular'] font-normal leading-[16px] relative shrink-0 text-[#59665d] text-[12px]" data-node-id="529:2954">
                조명
              </p>
              <p className="font-['Noto_Sans_KR:Medium'] font-medium leading-[28px] relative shrink-0 text-[#202d25] text-[20px]" data-node-id="529:2955">
                켜짐
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[var(--spacing-4,4px)] items-start p-[var(--spacing-0,0px)] relative shrink-0 w-[82px]" data-node-id="529:2956" data-name="물 잔량">
              <p className="font-['Noto_Sans_KR:Regular'] font-normal leading-[16px] relative shrink-0 text-[#59665d] text-[12px]" data-node-id="529:2957">
                물 잔량
              </p>
              <p className="font-['Noto_Sans_KR:Medium'] font-medium leading-[28px] relative shrink-0 text-[#117539] text-[20px]" data-node-id="529:2958">
                충분
              </p>
            </div>
          </div>
        </div>
        <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[18px] left-[246px] text-[#59665d] text-[13px] top-[23px] tracking-[-1%] whitespace-nowrap" data-node-id="389:14073">
          방금 업데이트
        </p>
      </div>
      <div className="absolute h-[15px] left-[24px] top-[738px] w-[342px]" data-node-id="529:2961" data-name="Help" />
      <a className="absolute content-stretch cursor-pointer flex gap-[var(--spacing-0,0px)] items-center left-[24px] overflow-clip p-[var(--spacing-8,8px)] top-[24px] w-[24px]" data-node-id="389:14075" data-name="메뉴로 돌아가기">
        <div className="content-stretch flex h-[28px] items-center relative shrink-0 w-[8px]" data-node-id="389:14076" data-name="Icon / Chevron left">
          <WellsIconNavigationAction className="absolute left-[-8.5px] size-[24px] top-[4.71px]" />
        </div>
      </a>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Medium'] font-medium leading-[24px] left-1/2 text-[#202d25] text-[17px] text-center top-[35px] tracking-[-1%] w-[342px]" data-node-id="389:14078">
        물 보충 확인
      </p>
      <WellsNotificationStatusGuidance className="[word-break:break-word] absolute content-stretch flex flex-col gap-[var(--spacing-12,12px)] items-start left-[24px] overflow-clip top-[108px] tracking-[-1%] w-[342px]" />
      <a className="absolute bg-[#14452b] content-stretch cursor-pointer flex h-[44px] items-center justify-center left-[24px] rounded-[9999px] top-[492px] w-[342px]" data-node-id="389:14082" data-name="스마트 제어 확인">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[20px] relative shrink-0 text-[15px] text-[color:var(--neutral-pure-white,white)] text-left tracking-[-1%] whitespace-nowrap" data-node-id="I389:14082;519:2122">
          스마트 제어 확인
        </p>
      </a>
      <button className="absolute content-stretch cursor-pointer flex h-[44px] items-center justify-center left-[24px] top-[556px] w-[342px]" data-node-id="394:3104" data-name="확인 후 알림으로 돌아가기">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[22px] relative shrink-0 text-[#117539] text-[15px] text-left tracking-[-1%] whitespace-nowrap" data-node-id="I394:3104;519:2128">
          알림으로 돌아가기
        </p>
      </button>
    </div>
  );
}

return Component;
})();
// (8) 물 보충 후 · 스마트 제어 [모바일] · Figma 389:14085
const S389_14085 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const imgFrame = `${assetPathPrefix}/553d1ea1555d351a.svg`;
const imgOn = `${assetPathPrefix}/984b146e3bf438f4.svg`;
const imgWellsControlWaterLevelWave = `${assetPathPrefix}/06b458b8b053f677.svg`;
const imgVector14 = `${assetPathPrefix}/9c8cea738006ca19.svg`;
const imgVector15 = `${assetPathPrefix}/9ba4405b254598b3.svg`;
const imgTypeBack = `${assetPathPrefix}/cbe44ee49bcbf71a.svg`;
const img = `${assetPathPrefix}/22aed948c67c6fca.svg`;
const imgEllipse1 = `${assetPathPrefix}/36ecad67d20de21c.svg`;

function WellsLegacyNotificationSetting({ className }: { className?: string }) {
  return (
    <div className={className || "content-stretch flex gap-[var(--spacing-4,4px)] h-[21px] items-center overflow-clip p-[var(--spacing-0,0px)] relative w-[119px]"} data-node-id="394:3144" data-name="Wells / Legacy / Notification Setting · 394:3144">
      <div className="relative shrink-0 size-[18px]" data-node-id="394:3138" data-name="Frame">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} />
      </div>
      <div className="content-stretch flex flex-col gap-[var(--spacing-4,4px)] items-start overflow-clip p-[var(--spacing-0,0px)] relative shrink-0 w-[47px]" data-node-id="394:3140" data-name="알림 제목">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[16px] relative shrink-0 text-[#202d25] text-[12px] tracking-[-1%] whitespace-nowrap" data-node-id="394:3141">
          알림받기
        </p>
      </div>
      <div className="h-[21px] relative shrink-0 w-[36px]" data-node-id="394:3142" data-name="알림 ON">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgOn} />
      </div>
    </div>
  );
}

function WellsLegacyCircularIndicator({ className }: { className?: string }) {
  return (
    <div className={className || "content-stretch flex flex-col gap-[var(--spacing-4,4px)] items-center overflow-clip p-[var(--spacing-0,0px)] relative w-[218px]"} data-node-id="394:3129" data-name="Wells / Legacy / Circular Indicator · 394:3129">
      <div className="[word-break:break-word] content-stretch drop-shadow-[0px_12px_14px_#1a4d331f] flex flex-col gap-[var(--spacing-0,0px)] items-center justify-center overflow-clip p-[var(--spacing-0,0px)] relative rounded-[var(--radius-full,9999px)] shrink-0 size-[198px] whitespace-nowrap" data-node-id="394:3123" data-name="Setting value">
        <p className="font-['Noto_Sans_KR:Regular'] font-normal leading-[20px] relative shrink-0 text-[#59665d] text-[14px] tracking-[-1%]" data-node-id="394:3124">
          물통잔량
        </p>
        <div className="content-stretch flex gap-[var(--spacing-4,4px)] items-center justify-center leading-[1.5] overflow-clip p-[var(--spacing-0,0px)] relative shrink-0 text-[color:var(--color-leaf-900,#14452b)] w-[170px]" data-node-id="394:3125" data-name="Value and unit">
          <p className="font-['Noto_Sans_KR:Bold'] font-bold relative shrink-0 text-[48px]" data-node-id="394:3126">
            75
          </p>
          <p className="font-['Noto_Sans_KR:Medium'] font-medium relative shrink-0 text-[25px]" data-node-id="394:3127">
            %
          </p>
        </div>
        <p className="font-['Noto_Sans_KR:Regular'] font-normal leading-[16px] relative shrink-0 text-[#59665d] text-[12px] tracking-[-1%]" data-node-id="394:3128">
          물이 충분해요
        </p>
      </div>
    </div>
  );
}

function WellsControlWaterLevelWave({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[253.614px]"} data-node-id="485:1999" data-name="Wells / Control / Water Level Wave">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWellsControlWaterLevelWave} />
    </div>
  );
}

type WellsControlMetricLabelProps = {
  className?: string;
  type?: "Temperature notification" | "Lighting notification" | "Water notification";
};

function WellsControlMetricLabel({ className, type = "Temperature notification" }: WellsControlMetricLabelProps) {
  const isLightingNotification = type === "Lighting notification";
  const isWaterNotification = type === "Water notification";
  return (
    <div className={className || "content-stretch flex flex-col gap-[var(--spacing-8,8px)] items-center p-[var(--spacing-0,0px)] relative w-[36px]"} id={isWaterNotification ? "node-394_3040" : isLightingNotification ? "node-394_3033" : "node-394_3025"}>
      <p className={`[word-break:break-word] font-["Noto_Sans_KR:Regular"] font-normal leading-[16px] relative shrink-0 text-[12px] text-center tracking-[-1%] ${isWaterNotification ? "text-[#117539] w-full" : "min-w-full text-[#202d25] w-[min-content]"}`} id={isWaterNotification ? "node-394_3039" : isLightingNotification ? "node-394_3031" : "node-394_3023"}>
        {isWaterNotification ? "급수" : isLightingNotification ? "조명" : "온도"}
      </p>
      {["Temperature notification", "Lighting notification"].includes(type) && (
        <div className="h-0 relative shrink-0 w-[36px]" id={isLightingNotification ? "node-394_3032" : "node-394_3024"}>
          <div className="absolute inset-[-0.25px_0]">
            <img alt="" className="block max-w-none size-full" src={isLightingNotification ? imgVector15 : imgVector14} />
          </div>
        </div>
      )}
    </div>
  );
}

function WellsLegacyHelperCaption({ className }: { className?: string }) {
  return (
    <div className={className || "content-stretch flex flex-col gap-[var(--spacing-4,4px)] items-center overflow-clip p-[var(--spacing-0,0px)] relative w-[342px]"} data-node-id="394:3019" data-name="Wells / Legacy / Helper Caption · 394:3019">
      <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[18px] relative shrink-0 text-[#59665d] text-[13px] tracking-[-1%] whitespace-nowrap" data-node-id="394:3018">
        원하는 순간, 간편하게 ON / OFF
      </p>
    </div>
  );
}

function WellsLegacyWiFiStatus({ className }: { className?: string }) {
  return (
    <div className={className || '[word-break:break-word] content-stretch flex font-["Noto_Sans_KR:Regular"] font-normal gap-[var(--spacing-6,6px)] items-start justify-center overflow-clip p-[var(--spacing-0,0px)] relative w-[79px] whitespace-nowrap'} data-node-id="394:3013" data-name="Wells / Legacy / Wi-Fi Status · 394:3013">
      <p className="leading-[1.5] relative shrink-0 text-[#117539] text-[10px]" data-node-id="394:3011">
        ●
      </p>
      <p className="leading-[16px] relative shrink-0 text-[#59665d] text-[12px] tracking-[-1%]" data-node-id="394:3012">
        Wi-Fi 연결됨
      </p>
    </div>
  );
}

type WellsIconNavigationActionProps = {
  className?: string;
  type?: "Back";
};

function WellsIconNavigationAction({ className, type = "Back" }: WellsIconNavigationActionProps) {
  return (
    <div className={className || "relative size-[24px]"} data-node-id="394:3007">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTypeBack} />
    </div>
  );
}

function Component() {
  return (
    <div className="bg-[var(--color-white,white)] relative size-full" data-node-id="389:14085" data-name="(8) 물 보충 후 · 스마트 제어 [모바일]">
      <a className="absolute content-stretch cursor-pointer flex gap-[var(--spacing-0,0px)] items-center left-[16px] overflow-clip p-[var(--spacing-8,8px)] top-[24px] w-[44px]" data-node-id="389:14086" data-name="메뉴로 돌아가기">
        <div className="content-stretch flex h-[28px] items-center relative shrink-0 w-[8px]" data-node-id="389:14087" data-name="Icon / Chevron left">
          <WellsIconNavigationAction className="absolute left-[-8.5px] size-[24px] top-[4.71px]" />
        </div>
      </a>
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Medium'] font-medium leading-[24px] left-[155px] text-[#202d25] text-[17px] top-[35px] tracking-[-1%] whitespace-nowrap" data-node-id="389:14089">
        스마트 제어
      </p>
      <div className="absolute h-[54px] left-[24px] top-[102px] w-[342px]" data-node-id="389:14090" data-name="Device identity">
        <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[var(--spacing-4,4px)] items-start left-0 overflow-clip p-[var(--spacing-0,0px)] top-0 tracking-[-1%] w-[342px] whitespace-nowrap" data-node-id="I389:14090;3:749" data-name="Device identity">
          <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[32px] relative shrink-0 text-[#202d25] text-[24px]" data-node-id="I389:14090;3:750">
            우리 집 미니팜
          </p>
          <p className="font-['Noto_Sans_KR:Regular'] font-normal leading-[18px] relative shrink-0 text-[#59665d] text-[13px]" data-node-id="I389:14090;3:751">
            작은 텃밭을 손끝으로 돌보세요.
          </p>
        </div>
      </div>
      <WellsLegacyWiFiStatus className="[word-break:break-word] absolute content-stretch flex font-['Noto_Sans_KR:Regular'] font-normal gap-[var(--spacing-6,6px)] items-start justify-center left-[24px] overflow-clip p-[var(--spacing-0,0px)] top-[179px] w-[79px] whitespace-nowrap" />
      <WellsLegacyHelperCaption className="absolute content-stretch flex flex-col gap-[var(--spacing-4,4px)] items-center left-[24px] overflow-clip p-[var(--spacing-0,0px)] top-[683px] w-[342px]" />
      <div className="absolute h-[83px] left-[24px] top-[555px] w-[342px]" data-node-id="389:14096" data-name="Device power row">
        <div className="absolute content-stretch flex gap-[var(--spacing-32,32px)] items-center left-0 overflow-clip p-[var(--spacing-20,20px)] rounded-[var(--radius-14,14px)] top-0 w-[342px]" data-node-id="I389:14096;3:760" data-name="Device power row">
          <div aria-hidden className="absolute bg-[var(--color-white,white)] inset-0 pointer-events-none rounded-[var(--radius-14,14px)]" />
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--spacing-4,4px)] items-start overflow-clip p-[var(--spacing-0,0px)] relative shrink-0 tracking-[-1%] w-[210px] whitespace-nowrap" data-node-id="I389:14096;3:761" data-name="Control label">
            <p className="font-['Noto_Sans_KR:Medium'] font-medium leading-[24px] relative shrink-0 text-[#202d25] text-[17px]" data-node-id="I389:14096;3:762">
              기기 전원
            </p>
            <p className="font-['Noto_Sans_KR:Regular'] font-normal leading-[16px] relative shrink-0 text-[#59665d] text-[12px]" data-node-id="I389:14096;3:763">
              켜짐 · 작동 중
            </p>
          </div>
          <div className="h-[34px] relative shrink-0 w-[60px]" data-node-id="I389:14096;3:764" data-name="전원 스위치">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={img} />
          </div>
          <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_-2px_4px_16px_0px_#8ad7a540]" />
        </div>
      </div>
      <div className="absolute bg-[var(--surface-white,white)] h-[123px] left-[344px] rounded-bl-[var(--radius-10,10px)] rounded-tl-[var(--radius-10,10px)] shadow-[0px_4px_4px_0px_#0000001a] top-[109px] w-[46px]" data-node-id="389:14097" />
      <WellsControlMetricLabel className="absolute content-stretch cursor-pointer flex flex-col gap-[var(--spacing-8,8px)] items-center left-[349px] p-[var(--spacing-0,0px)] top-[122px] w-[36px]" />
      <WellsControlMetricLabel className="absolute content-stretch cursor-pointer flex flex-col gap-[var(--spacing-8,8px)] items-center left-[349px] p-[var(--spacing-0,0px)] top-[162px] w-[36px]" type="Lighting notification" />
      <WellsControlMetricLabel className="absolute content-stretch cursor-pointer flex flex-col gap-[var(--spacing-8,8px)] items-center left-[349px] p-[var(--spacing-0,0px)] top-[200px] w-[36px]" type="Water notification" />
      <div className="absolute left-[352px] size-[4px] top-[199px]" data-node-id="389:14106">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
      </div>
      <div className="absolute bg-[var(--color-white,white)] border-[8.535px] border-[var(--color-leaf-100,#e3f3e7)] border-solid left-[68px] overflow-clip rounded-[var(--radius-full,9999px)] shadow-[0px_14.632px_31.702px_0px_#2e8f4f1f] size-[253.614px] top-[230.88px]" data-node-id="389:14107" data-name="원형 물통">
        <WellsControlWaterLevelWave className="absolute left-[-8.54px] size-[253.614px] top-[-8.54px]" />
        <WellsLegacyCircularIndicator className="absolute content-stretch flex flex-col gap-[var(--spacing-4,4px)] items-center left-[9.46px] overflow-clip p-[var(--spacing-0,0px)] top-[19.59px] w-[218px]" />
      </div>
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[18px] left-[calc(50%-91px)] text-[#59665d] text-[13px] top-[505px] tracking-[-1%] whitespace-nowrap" data-node-id="389:14118">
        물 부족시 급수를 멈추고 알려드려요.
      </p>
      <WellsLegacyNotificationSetting className="absolute content-stretch cursor-pointer flex gap-[var(--spacing-4,4px)] h-[21px] items-center left-[124px] overflow-clip p-[var(--spacing-0,0px)] top-[178px] w-[119px]" />
      <a className="absolute bg-[#ffffff00] block cursor-pointer h-[43px] left-[44px] top-[575px] w-[210px]" data-node-id="389:14126" data-name="컴포넌트 이동 Control label" />
      <a className="absolute bg-[#ffffff00] block cursor-pointer h-[34px] left-[286px] top-[580px] w-[60px]" data-node-id="389:14127" data-name="컴포넌트 이동 전원 스위치" />
    </div>
  );
}

return Component;
})();
// (9) 수확 기록 · 사진 추가 [모바일] · Figma 389:14128
const S389_14128 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const imgWellsIconChevronLeft = `${assetPathPrefix}/4914d617b59c054e.svg`;

function WellsIconChevronLeft({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[24px]"} data-node-id="396:1916" data-name="Wells / Icon / Chevron Left">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWellsIconChevronLeft} />
    </div>
  );
}

function Component() {
  return (
    <div className="bg-white relative size-full" data-node-id="389:14128" data-name="(9) 수확 기록 · 사진 추가 [모바일]">
      <div className="absolute h-[100px] left-0 overflow-clip top-0 w-[390px]" data-node-id="485:2077">
        <div className="absolute content-stretch flex h-[33px] items-center left-[32px] top-[31px] w-[8px]" data-node-id="I485:2077;485:2057" data-name="Icon / Chevron left">
          <WellsIconChevronLeft className="absolute left-[-8.5px] size-[24px] top-[6.71px]" />
        </div>
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Medium'] font-medium leading-[24px] left-[195px] text-[#202d25] text-[17px] text-center top-[35px] tracking-[-1%] w-[342px]" data-node-id="I485:2077;485:2059">
          나의 재배 기록
        </p>
        <a className="absolute block cursor-pointer left-[16px] size-[44px] top-[24px]" data-node-id="I485:2077;485:2060" data-name="기록에서 알림으로 돌아가기" />
      </div>
      <div className="absolute content-stretch flex flex-col gap-[var(--spacing-20,20px)] items-start left-0 overflow-clip p-[var(--spacing-24,24px)] top-[100px] w-[390px]" data-node-id="389:14134" data-name="Frame">
        <div className="[word-break:break-word] font-['Noto_Sans_KR:Bold'] font-bold leading-[0] relative shrink-0 text-[#202d25] text-[24px] tracking-[-1%] w-[342px]" data-node-id="389:14135">
          <p className="leading-[32px] mb-0">정성껏 키운 양상추의</p>
          <p className="leading-[32px]">첫 수확을 남겨요</p>
        </div>
        <div className="[word-break:break-word] bg-[#e7f6eb] content-stretch flex flex-col gap-[var(--spacing-6,6px)] items-start p-[var(--spacing-12,12px)] relative rounded-[var(--radius-20,20px)] shrink-0 tracking-[-1%] w-[342px]" data-node-id="389:14136" data-name="Wells / Notification / Harvest Record Notice">
          <p className="font-['Noto_Sans_KR:Medium'] font-medium leading-[24px] relative shrink-0 text-[#117539] text-[17px] w-full" data-node-id="I389:14136;206:134">
            수확의 기쁨을 차곡차곡
          </p>
          <div className="font-['Noto_Sans_KR:Regular'] font-normal leading-[0] relative shrink-0 text-[#59665d] text-[12px] w-full" data-node-id="I389:14136;206:135">
            <p className="leading-[18px] mb-0">직접 키운 양상추의 사진과 이야기를 남겨요.</p>
            <p className="leading-[18px]">저장한 기록은 재배 기록에서 볼 수 있어요.</p>
          </div>
        </div>
        <a className="[word-break:break-word] border-[#c7dccb] border-[0.792px] border-solid content-stretch cursor-pointer flex flex-col font-['Noto_Sans_KR:Regular'] font-normal gap-[var(--spacing-12,12px)] h-[176px] items-start overflow-clip p-[var(--spacing-20,20px)] relative rounded-[var(--radius-16,16px)] shrink-0 text-left w-[342px]" data-node-id="389:14137" data-name="Wells / Form / Photo Upload/Empty">
          <p className="leading-[24px] relative shrink-0 text-[#117539] text-[16px] tracking-[-1%] w-[232.846px]" data-node-id="I389:14137;3:399">
            ＋
          </p>
          <p className="leading-[16px] relative shrink-0 text-[#202d25] text-[12px] tracking-[-1%] w-[232.846px]" data-node-id="I389:14137;3:400">
            직접 키운 채소 사진 추가
          </p>
          <p className="leading-[1.45] relative shrink-0 text-[#59665d] text-[9.504px] w-[232.846px]" data-node-id="I389:14137;3:401">
            사진을 선택해 나의 재배 기록에 남겨요.
          </p>
        </a>
        <div className="h-[82px] overflow-clip relative shrink-0 w-[342px]" data-node-id="389:14138" data-name="채소 이름 입력">
          <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[20px] left-0 text-[#202d25] text-[14px] top-0 tracking-[-1%] w-[342px]" data-node-id="389:14139">
            채소 이름
          </p>
          <div className="absolute bg-[var(--surface-white,white)] border-[#b8cdbd] border-[0.792px] border-solid content-stretch flex flex-col gap-[var(--spacing-8,8px)] h-[48px] items-start left-0 overflow-clip p-[var(--spacing-12,12px)] rounded-[var(--radius-10,10px)] top-[30px] w-[342px]" data-node-id="389:14140" data-name="Wells / Form / Input Field">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[16px] relative shrink-0 text-[#202d25] text-[12px] tracking-[-1%] w-[248.686px]" data-node-id="I389:14140;3:409">
              양상추
            </p>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--spacing-10,10px)] items-start p-[var(--spacing-0,0px)] relative rounded-[var(--radius-20,20px)] shrink-0 w-[342px]" data-node-id="389:14141" data-name="텍스트 입력 나의 한 줄 기록">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[24px] relative shrink-0 text-[#202d25] text-[17px] tracking-[-1%] w-[306px]" data-node-id="389:14142">
            나의 한 줄 기록
          </p>
          <div className="h-[120px] relative shrink-0 w-[342px]" data-node-id="389:14143" data-name="Input / Textarea">
            <div className="[word-break:break-word] absolute bg-[var(--surface-white,white)] border border-[#b8cdbd] border-solid content-stretch flex flex-col font-['Noto_Sans_KR:Regular'] font-normal gap-[var(--spacing-10,10px)] h-[120px] items-start left-0 overflow-clip p-[var(--spacing-14,14px)] rounded-[var(--radius-12,12px)] text-[#59665d] top-0 tracking-[-1%] w-[342px]" data-node-id="I389:14143;3:771" data-name="Input / Textarea">
              <div className="leading-[0] relative shrink-0 text-[14px] w-[314px]" data-node-id="I389:14143;3:772">
                <p className="leading-[20px] mb-0">직접 키운 채소의 변화와</p>
                <p className="leading-[20px]">수확한 순간을 적어주세요.</p>
              </div>
              <p className="leading-[16px] relative shrink-0 text-[12px] text-right w-[314px]" data-node-id="I389:14143;3:773">
                0 / 200
              </p>
            </div>
          </div>
        </div>
        <a className="bg-[#14452b] content-stretch cursor-pointer flex h-[45px] items-center justify-center relative rounded-[9999px] shrink-0 w-[342px]" data-node-id="389:14144" data-name="Frame">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[20px] relative shrink-0 text-[15px] text-[color:var(--neutral-pure-white,white)] text-left tracking-[-1%] whitespace-nowrap" data-node-id="I389:14144;519:2122">
            재배 기록 저장
          </p>
        </a>
      </div>
    </div>
  );
}

return Component;
})();
// (10) 수확 기록 · 사진 첨부 완료 [모바일] · Figma 389:14145
const S389_14145 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const imgWellsIconChevronLeft = `${assetPathPrefix}/4914d617b59c054e.svg`;
const img = `${assetPathPrefix}/7290a7cb4068ce20.png`;

function WellsIconChevronLeft({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[24px]"} data-node-id="396:1916" data-name="Wells / Icon / Chevron Left">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWellsIconChevronLeft} />
    </div>
  );
}

function Component() {
  return (
    <div className="bg-white relative size-full" data-node-id="389:14145" data-name="(10) 수확 기록 · 사진 첨부 완료 [모바일]">
      <div className="absolute h-[100px] left-0 overflow-clip top-0 w-[390px]" data-node-id="485:2084">
        <div className="absolute content-stretch flex h-[33px] items-center left-[32px] top-[31px] w-[8px]" data-node-id="I485:2084;485:2057" data-name="Icon / Chevron left">
          <WellsIconChevronLeft className="absolute left-[-8.5px] size-[24px] top-[6.71px]" />
        </div>
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Medium'] font-medium leading-[24px] left-[195px] text-[#202d25] text-[17px] text-center top-[35px] tracking-[-1%] w-[342px]" data-node-id="I485:2084;485:2059">
          나의 재배 기록
        </p>
        <a className="absolute block cursor-pointer left-[16px] size-[44px] top-[24px]" data-node-id="I485:2084;485:2060" data-name="기록에서 알림으로 돌아가기" />
      </div>
      <div className="absolute content-stretch flex flex-col gap-[var(--spacing-20,20px)] items-start left-0 overflow-clip p-[var(--spacing-24,24px)] top-[100px] w-[390px]" data-node-id="389:14151" data-name="Frame">
        <div className="[word-break:break-word] font-['Noto_Sans_KR:Bold'] font-bold leading-[0] relative shrink-0 text-[#202d25] text-[24px] tracking-[-1%] w-[342px]" data-node-id="389:14152">
          <p className="leading-[32px] mb-0">정성껏 키운 양상추의</p>
          <p className="leading-[32px]">첫 수확을 남겨요</p>
        </div>
        <div className="[word-break:break-word] bg-[#e7f6eb] content-stretch flex flex-col gap-[var(--spacing-6,6px)] items-start p-[var(--spacing-12,12px)] relative rounded-[var(--radius-20,20px)] shrink-0 tracking-[-1%] w-[342px]" data-node-id="389:14153" data-name="Wells / Notification / Harvest Record Notice">
          <p className="font-['Noto_Sans_KR:Medium'] font-medium leading-[24px] relative shrink-0 text-[#117539] text-[17px] w-full" data-node-id="I389:14153;206:134">
            수확의 기쁨을 차곡차곡
          </p>
          <div className="font-['Noto_Sans_KR:Regular'] font-normal leading-[0] relative shrink-0 text-[#59665d] text-[12px] w-full" data-node-id="I389:14153;206:135">
            <p className="leading-[18px] mb-0">직접 키운 양상추의 사진과 이야기를 남겨요.</p>
            <p className="leading-[18px]">저장한 기록은 재배 기록에서 볼 수 있어요.</p>
          </div>
        </div>
        <a className="bg-white border border-[#e5e9e6] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--spacing-8,8px)] h-[176px] items-center justify-center p-[var(--spacing-12,12px)] relative rounded-[var(--radius-16,16px)] shrink-0 w-[342px]" data-node-id="389:14154" data-name="Wells / Form / Photo Upload/Harvest attached">
          <div className="h-[124px] relative rounded-[var(--radius-12,12px)] shrink-0 w-[144px]" data-node-id="I389:14154;3:780" data-name="양상추 수확 사진">
            <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[var(--radius-12,12px)]">
              <img alt="" className="absolute h-[135.68%] left-[-266.79%] max-w-none top-[-6.57%] w-[399.54%]" src={img} />
            </div>
          </div>
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[18px] relative shrink-0 text-[#117539] text-[12px] text-left tracking-[-1%] whitespace-nowrap" data-node-id="I389:14154;206:141">
            양상추_수확기록.jpg · 눌러서 다시 선택
          </p>
        </a>
        <div className="h-[82px] overflow-clip relative shrink-0 w-[342px]" data-node-id="389:14155" data-name="채소 이름 입력">
          <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[20px] left-0 text-[#202d25] text-[14px] top-0 tracking-[-1%] w-[342px]" data-node-id="389:14156">
            채소 이름
          </p>
          <div className="absolute bg-[var(--surface-white,white)] border-[#b8cdbd] border-[0.792px] border-solid content-stretch flex flex-col gap-[var(--spacing-8,8px)] h-[48px] items-start left-0 overflow-clip p-[var(--spacing-12,12px)] rounded-[var(--radius-10,10px)] top-[30px] w-[342px]" data-node-id="389:14157" data-name="Wells / Form / Input Field">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[16px] relative shrink-0 text-[#202d25] text-[12px] tracking-[-1%] w-[248.686px]" data-node-id="I389:14157;3:409">
              양상추
            </p>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--spacing-10,10px)] items-start p-[var(--spacing-0,0px)] relative rounded-[var(--radius-20,20px)] shrink-0 w-[342px]" data-node-id="389:14158" data-name="텍스트 입력 나의 한 줄 기록">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[24px] relative shrink-0 text-[#202d25] text-[17px] tracking-[-1%] w-[306px]" data-node-id="389:14159">
            나의 한 줄 기록
          </p>
          <div className="h-[120px] relative shrink-0 w-[342px]" data-node-id="389:14160" data-name="Input / Textarea">
            <div className="[word-break:break-word] absolute bg-[var(--surface-white,white)] border border-[#b8cdbd] border-solid content-stretch flex flex-col font-['Noto_Sans_KR:Regular'] font-normal gap-[var(--spacing-10,10px)] h-[120px] items-start left-0 overflow-clip p-[var(--spacing-14,14px)] rounded-[var(--radius-12,12px)] top-0 tracking-[-1%] w-[342px]" data-node-id="I389:14160;3:775" data-name="Input / Textarea">
              <div className="leading-[0] relative shrink-0 text-[#202d25] text-[14px] w-[314px]" data-node-id="I389:14160;3:776">
                <p className="leading-[20px] mb-0">처음으로 키운 양상추를 수확했다.</p>
                <p className="leading-[20px]">샐러드로 먹으니 더 뿌듯하다.</p>
              </div>
              <p className="leading-[16px] relative shrink-0 text-[#59665d] text-[12px] text-right w-[314px]" data-node-id="I389:14160;3:777">
                39 / 200
              </p>
            </div>
          </div>
        </div>
        <a className="bg-[#14452b] content-stretch cursor-pointer flex h-[45px] items-center justify-center relative rounded-[9999px] shrink-0 w-[342px]" data-node-id="389:14161" data-name="Frame">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[20px] relative shrink-0 text-[15px] text-[color:var(--neutral-pure-white,white)] text-left tracking-[-1%] whitespace-nowrap" data-node-id="I389:14161;519:2122">
            재배 기록 저장
          </p>
        </a>
      </div>
    </div>
  );
}

return Component;
})();
// (11) 수확 기록 · 저장 완료 [모바일] · Figma 389:14162
const S389_14162 = (() => {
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
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="389:14162" data-name="(11) 수확 기록 · 저장 완료 [모바일]">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Medium'] font-medium leading-[24px] left-[195px] text-[#202d25] text-[17px] text-center top-[35px] tracking-[-1%] w-[342px]" data-node-id="389:14163">
        나의 재배 기록
      </p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[38px] left-[195px] text-[#202d25] text-[28px] text-center top-[317px] tracking-[-1%] w-[342px]" data-node-id="389:14164">
        재배 기록을 남겼어요!
      </p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[20px] left-[195px] text-[#59665d] text-[14px] text-center top-[373px] tracking-[-1%] w-[318px]" data-node-id="389:14165">
        재배기록에서 다시 볼 수 있어요.
      </p>
      <a className="absolute bg-[#14452b] content-stretch cursor-pointer flex h-[44px] items-center justify-center left-[24px] rounded-[9999px] top-[536px] w-[330px]" data-node-id="389:14166" data-name="Wells / 공통 버튼">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[20px] relative shrink-0 text-[15px] text-[color:var(--neutral-pure-white,white)] text-left tracking-[-1%] whitespace-nowrap" data-node-id="I389:14166;519:2122">
          재배 기록 보기
        </p>
      </a>
      <button className="absolute bg-[#e7f6eb] content-stretch cursor-pointer flex h-[52px] items-center justify-center left-[24px] rounded-[9999px] top-[596px] w-[330px]" data-node-id="389:14167" data-name="Wells / Button / Product">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[24px] relative shrink-0 text-[#14452b] text-[17px] text-left tracking-[-1%] whitespace-nowrap" data-node-id="I389:14167;519:2124">
          알림으로 돌아가기
        </p>
      </button>
      <Wells158X className="absolute left-[116px] size-[158px] top-[131px]" />
    </div>
  );
}

return Component;
})();
// (12) 알림 없음 [모바일] · Figma 389:14169
const S389_14169 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const img = `${assetPathPrefix}/67166fd24a8df890.png`;
const img1 = `${assetPathPrefix}/66dfc326ed725b0f.svg`;

function WellsNavigationBackControlNotification({ className }: { className?: string }) {
  return <div className={className || "overflow-clip relative size-[44px]"} data-node-id="394:3000" data-name="Wells / Navigation / Back Control/Notification 44" />;
}

type WellsNotificationStatusGuidanceProps = {
  className?: string;
  state?: "Empty" | "Settings guide";
};

function WellsNotificationStatusGuidance({ className, state = "Empty" }: WellsNotificationStatusGuidanceProps) {
  const isEmpty = state === "Empty";
  const isSettingsGuide = state === "Settings guide";
  return (
    <div className={className || `content-stretch flex flex-col overflow-clip relative w-[342px] ${isSettingsGuide ? String.raw`[word-break:break-word] bg-white gap-[var(--spacing-12,12px)] items-start p-[var(--spacing-20,20px)] rounded-[var(--radius-20,20px)] tracking-[-1%]` : String.raw`gap-[var(--spacing-20,20px)] items-center`}`} id={isSettingsGuide ? "node-394_3176" : "node-394_3168"}>
      {isEmpty && (
        <>
          <div className="relative shrink-0 size-[96px]" data-node-id="394:3165" data-name="안내하는 팜이">
            <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={img} />
          </div>
          <div className="[word-break:break-word] font-['Noto_Sans_KR:Bold'] font-bold leading-[0] min-w-full relative shrink-0 text-[#202d25] text-[24px] text-center tracking-[-1%] w-[min-content]" data-node-id="394:3166">
            <p className="leading-[32px] mb-0">아직 도착한</p>
            <p className="leading-[32px]">소식이 없어요</p>
          </div>
          <div className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[0] min-w-full relative shrink-0 text-[#59665d] text-[14px] text-center tracking-[-1%] w-[min-content]" data-node-id="394:3167">
            <p className="leading-[22px] mb-0">물 보충이 필요하거나 수확할 때가 되면</p>
            <p className="leading-[22px]">팜이가 이곳에 소식을 전해드릴게요.</p>
          </div>
        </>
      )}
      {isSettingsGuide && (
        <>
          <p className="font-['Noto_Sans_KR:Medium'] font-medium leading-[24px] relative shrink-0 text-[#202d25] text-[17px] whitespace-nowrap" data-node-id="394:3174">
            소식을 놓치지 않으려면
          </p>
          <div className="font-['Noto_Sans_KR:Regular'] font-normal leading-[0] min-w-full relative shrink-0 text-[#59665d] text-[14px] w-[min-content]" data-node-id="394:3175">
            <p className="leading-[22px] mb-0">알림 설정에서 물 보충·수확 시기 알림을 켜주세요.</p>
            <p className="leading-[22px]">기기 연결 상태도 함께 확인해 주세요.</p>
          </div>
        </>
      )}
    </div>
  );
}

function Component() {
  return (
    <div className="bg-gradient-to-t content-stretch flex flex-col from-[#f5fcf6] from-[1.248%] gap-[var(--spacing-24,24px)] items-start p-[var(--spacing-24,24px)] relative size-full to-[64.872%] to-white" data-node-id="389:14169" data-name="(12) 알림 없음 [모바일]">
      <div className="h-[33px] relative shrink-0 w-[342px]" data-node-id="389:14170" data-name="상단 알림 헤더">
        <div className="absolute content-stretch flex gap-[var(--spacing-12,12px)] items-center left-0 p-[var(--spacing-0,0px)] top-0 w-[342px]" data-node-id="I389:14170;3:681" data-name="상단 내비게이션">
          <div className="content-stretch flex h-[33px] items-center relative shrink-0 w-[7px]" data-node-id="I389:14170;154:188" data-name="Icon / Chevron left">
            <div className="absolute left-[-8.79px] size-[24px] top-[6.8px]" data-node-id="I389:14170;154:189" data-name="벡터 아이콘">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={img1} />
            </div>
          </div>
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[24px] relative shrink-0 text-[#202d25] text-[17px] text-center tracking-[-1%] w-[310px]" data-node-id="I389:14170;3:683">
            알림
          </p>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[var(--spacing-20,20px)] items-center overflow-clip relative shrink-0 w-[342px]" data-node-id="394:3169" data-name="상태 설명">
        <div className="relative shrink-0 size-[96px]" data-node-id="I394:3169;394:3165" data-name="안내하는 팜이">
          <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={img} />
        </div>
        <div className="[word-break:break-word] font-['Noto_Sans_KR:Bold'] font-bold leading-[0] min-w-full relative shrink-0 text-[#202d25] text-[24px] text-center tracking-[-1%] w-[min-content]" data-node-id="I394:3169;394:3166">
          <p className="leading-[32px] mb-0">아직 도착한</p>
          <p className="leading-[32px]">소식이 없어요</p>
        </div>
        <div className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[0] min-w-full relative shrink-0 text-[#59665d] text-[14px] text-center tracking-[-1%] w-[min-content]" data-node-id="I394:3169;394:3167">
          <p className="leading-[22px] mb-0">물 보충이 필요하거나 수확할 때가 되면</p>
          <p className="leading-[22px]">팜이가 이곳에 소식을 전해드릴게요.</p>
        </div>
      </div>
      <WellsNotificationStatusGuidance className="[word-break:break-word] bg-white content-stretch flex flex-col gap-[var(--spacing-12,12px)] items-start overflow-clip p-[var(--spacing-20,20px)] relative rounded-[var(--radius-20,20px)] shrink-0 tracking-[-1%] w-[342px]" state="Settings guide" />
      <div className="content-stretch cursor-pointer flex flex-col gap-[var(--spacing-8,8px)] items-start overflow-clip relative shrink-0 w-[342px]" data-node-id="389:14178" data-name="이어서 할 일">
        <a className="bg-[#14452b] content-stretch flex h-[44px] items-center justify-center relative rounded-[9999px] shrink-0 w-[342px]" data-node-id="389:14179" data-name="내 미니팜 보기">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[20px] relative shrink-0 text-[15px] text-[color:var(--neutral-pure-white,white)] text-left tracking-[-1%] whitespace-nowrap" data-node-id="I389:14179;519:2122">
            내 미니팜 보기
          </p>
        </a>
        <a className="content-stretch flex h-[44px] items-center justify-center relative shrink-0 w-[342px]" data-node-id="394:3183" data-name="알림 설정 확인">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[22px] relative shrink-0 text-[#117539] text-[15px] text-left tracking-[-1%] whitespace-nowrap" data-node-id="I394:3183;519:2128">
            알림 설정 확인
          </p>
        </a>
      </div>
      <WellsNavigationBackControlNotification className="absolute block cursor-pointer left-[16px] size-[44px] top-[18px]" />
    </div>
  );
}

return Component;
})();
// (13) 알림 권한 꺼짐 [모바일] · Figma 389:14183
const S389_14183 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const img = `${assetPathPrefix}/67166fd24a8df890.png`;
const img1 = `${assetPathPrefix}/66dfc326ed725b0f.svg`;

function WellsNavigationBackControlNotification({ className }: { className?: string }) {
  return <div className={className || "overflow-clip relative size-[44px]"} data-node-id="394:3000" data-name="Wells / Navigation / Back Control/Notification 44" />;
}

type WellsNotificationStatusGuidanceProps = {
  className?: string;
  state?: "Empty" | "Permission guide";
};

function WellsNotificationStatusGuidance({ className, state = "Empty" }: WellsNotificationStatusGuidanceProps) {
  const isEmpty = state === "Empty";
  const isPermissionGuide = state === "Permission guide";
  return (
    <div className={className || `content-stretch flex flex-col overflow-clip relative w-[342px] ${isPermissionGuide ? String.raw`[word-break:break-word] bg-white gap-[var(--spacing-12,12px)] items-start p-[var(--spacing-20,20px)] rounded-[var(--radius-20,20px)] tracking-[-1%]` : String.raw`gap-[var(--spacing-20,20px)] items-center`}`} id={isPermissionGuide ? "node-394_3200" : "node-394_3168"}>
      {isEmpty && (
        <>
          <div className="relative shrink-0 size-[96px]" data-node-id="394:3165" data-name="안내하는 팜이">
            <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={img} />
          </div>
          <div className="[word-break:break-word] font-['Noto_Sans_KR:Bold'] font-bold leading-[0] min-w-full relative shrink-0 text-[#202d25] text-[24px] text-center tracking-[-1%] w-[min-content]" data-node-id="394:3166">
            <p className="leading-[32px] mb-0">아직 도착한</p>
            <p className="leading-[32px]">소식이 없어요</p>
          </div>
          <div className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[0] min-w-full relative shrink-0 text-[#59665d] text-[14px] text-center tracking-[-1%] w-[min-content]" data-node-id="394:3167">
            <p className="leading-[22px] mb-0">물 보충이 필요하거나 수확할 때가 되면</p>
            <p className="leading-[22px]">팜이가 이곳에 소식을 전해드릴게요.</p>
          </div>
        </>
      )}
      {isPermissionGuide && (
        <>
          <p className="font-['Noto_Sans_KR:Medium'] font-medium leading-[24px] relative shrink-0 text-[#202d25] text-[17px] whitespace-nowrap" data-node-id="394:3198">
            알림 권한을 허용하는 순서
          </p>
          <div className="font-['Noto_Sans_KR:Regular'] font-normal leading-[0] min-w-full relative shrink-0 text-[#59665d] text-[14px] w-[min-content]" data-node-id="394:3199">
            <p className="leading-[22px] mb-0">기기 또는 브라우저의 설정을 열어요.</p>
            <p className="leading-[22px] mb-0">웰스 미니팜의 알림을 허용해 주세요.</p>
            <p className="leading-[22px]">이 페이지로 돌아와 알림 설정을 확인해요.</p>
          </div>
        </>
      )}
    </div>
  );
}

function Component() {
  return (
    <div className="bg-gradient-to-t content-stretch flex flex-col from-[#f5fcf6] from-[1.248%] gap-[var(--spacing-24,24px)] items-start p-[var(--spacing-24,24px)] relative size-full to-[64.872%] to-white" data-node-id="389:14183" data-name="(13) 알림 권한 꺼짐 [모바일]">
      <div className="h-[33px] relative shrink-0 w-[342px]" data-node-id="389:14184" data-name="상단 알림 헤더">
        <div className="absolute content-stretch flex gap-[var(--spacing-12,12px)] items-center left-0 p-[var(--spacing-0,0px)] top-0 w-[342px]" data-node-id="I389:14184;3:681" data-name="상단 내비게이션">
          <div className="content-stretch flex h-[33px] items-center relative shrink-0 w-[7px]" data-node-id="I389:14184;154:188" data-name="Icon / Chevron left">
            <div className="absolute left-[-8.79px] size-[24px] top-[6.8px]" data-node-id="I389:14184;154:189" data-name="벡터 아이콘">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={img1} />
            </div>
          </div>
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[24px] relative shrink-0 text-[#202d25] text-[17px] text-center tracking-[-1%] w-[310px]" data-node-id="I389:14184;3:683">
            알림
          </p>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[var(--spacing-20,20px)] items-center overflow-clip relative shrink-0 w-[342px]" data-node-id="394:3193" data-name="상태 설명">
        <div className="relative shrink-0 size-[96px]" data-node-id="I394:3193;394:3165" data-name="안내하는 팜이">
          <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={img} />
        </div>
        <div className="[word-break:break-word] font-['Noto_Sans_KR:Bold'] font-bold leading-[0] min-w-full relative shrink-0 text-[#202d25] text-[24px] text-center tracking-[-1%] w-[min-content]" data-node-id="I394:3193;394:3166">
          <p className="leading-[32px] mb-0">알림을 받을 수 있도록</p>
          <p className="leading-[32px]">권한을 확인해 주세요</p>
        </div>
        <div className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[0] min-w-full relative shrink-0 text-[#59665d] text-[14px] text-center tracking-[-1%] w-[min-content]" data-node-id="I394:3193;394:3167">
          <p className="leading-[22px] mb-0">기기나 브라우저에서 알림이 차단되어 있어요.</p>
          <p className="leading-[22px]">권한을 허용하면 필요한 소식을 받을 수 있어요.</p>
        </div>
      </div>
      <WellsNotificationStatusGuidance className="[word-break:break-word] bg-white content-stretch flex flex-col gap-[var(--spacing-12,12px)] items-start overflow-clip p-[var(--spacing-20,20px)] relative rounded-[var(--radius-20,20px)] shrink-0 tracking-[-1%] w-[342px]" state="Permission guide" />
      <div className="content-stretch cursor-pointer flex flex-col gap-[var(--spacing-8,8px)] items-start overflow-clip relative shrink-0 w-[342px]" data-node-id="389:14192" data-name="이어서 할 일">
        <a className="bg-[#14452b] content-stretch flex h-[44px] items-center justify-center relative rounded-[9999px] shrink-0 w-[342px]" data-node-id="389:14193" data-name="알림 설정 확인">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[20px] relative shrink-0 text-[15px] text-[color:var(--neutral-pure-white,white)] text-left tracking-[-1%] whitespace-nowrap" data-node-id="I389:14193;519:2122">
            알림 설정 확인
          </p>
        </a>
        <a className="content-stretch flex h-[44px] items-center justify-center relative shrink-0 w-[342px]" data-node-id="394:3207" data-name="받은 알림 보기">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[22px] relative shrink-0 text-[#117539] text-[15px] text-left tracking-[-1%] whitespace-nowrap" data-node-id="I394:3207;519:2128">
            받은 알림 보기
          </p>
        </a>
      </div>
      <WellsNavigationBackControlNotification className="absolute block cursor-pointer left-[16px] size-[44px] top-[18px]" />
    </div>
  );
}

return Component;
})();
// (14) 기기 연결 끊김 [모바일] · Figma 389:14197
const S389_14197 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const img1 = `${assetPathPrefix}/67166fd24a8df890.png`;
const img = `${assetPathPrefix}/66dfc326ed725b0f.svg`;

function WellsNavigationBackControlNotification({ className }: { className?: string }) {
  return <div className={className || "overflow-clip relative size-[44px]"} data-node-id="394:3000" data-name="Wells / Navigation / Back Control/Notification 44" />;
}

function Component() {
  return (
    <div className="bg-gradient-to-t content-stretch flex flex-col from-[#f5fcf6] from-[1.248%] gap-[var(--spacing-24,24px)] items-start p-[var(--spacing-24,24px)] relative size-full to-[64.872%] to-white" data-node-id="389:14197" data-name="(14) 기기 연결 끊김 [모바일]">
      <div className="h-[33px] relative shrink-0 w-[342px]" data-node-id="389:14198" data-name="상단 알림 헤더">
        <div className="absolute content-stretch flex gap-[var(--spacing-12,12px)] items-center left-0 p-[var(--spacing-0,0px)] top-0 w-[342px]" data-node-id="I389:14198;3:681" data-name="상단 내비게이션">
          <div className="content-stretch flex h-[33px] items-center relative shrink-0 w-[7px]" data-node-id="I389:14198;154:188" data-name="Icon / Chevron left">
            <div className="absolute left-[-8.79px] size-[24px] top-[6.8px]" data-node-id="I389:14198;154:189" data-name="벡터 아이콘">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={img} />
            </div>
          </div>
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[24px] relative shrink-0 text-[#202d25] text-[17px] text-center tracking-[-1%] w-[310px]" data-node-id="I389:14198;3:683">
            알림
          </p>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[var(--spacing-20,20px)] items-center overflow-clip relative shrink-0 w-[342px]" data-node-id="394:3217" data-name="상태 설명">
        <div className="relative shrink-0 size-[96px]" data-node-id="I394:3217;394:3165" data-name="안내하는 팜이">
          <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={img1} />
        </div>
        <div className="[word-break:break-word] font-['Noto_Sans_KR:Bold'] font-bold leading-[0] min-w-full relative shrink-0 text-[#202d25] text-[24px] text-center tracking-[-1%] w-[min-content]" data-node-id="I394:3217;394:3166">
          <p className="leading-[32px] mb-0">미니팜과 잠시</p>
          <p className="leading-[32px]">연결이 끊겼어요</p>
        </div>
        <div className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[0] min-w-full relative shrink-0 text-[#59665d] text-[14px] text-center tracking-[-1%] w-[min-content]" data-node-id="I394:3217;394:3167">
          <p className="leading-[22px] mb-0">최신 상태를 가져올 수 없어</p>
          <p className="leading-[22px]">새로운 관리 알림이 늦어질 수 있어요.</p>
        </div>
      </div>
      <div className="[word-break:break-word] bg-white content-stretch flex flex-col gap-[var(--spacing-12,12px)] items-start overflow-clip p-[var(--spacing-20,20px)] relative rounded-[var(--radius-20,20px)] shrink-0 tracking-[-1%] w-[342px]" data-node-id="394:3225" data-name="상태별 안내">
        <p className="font-['Noto_Sans_KR:Medium'] font-medium leading-[24px] relative shrink-0 text-[#202d25] text-[17px] whitespace-nowrap" data-node-id="I394:3225;394:3198">
          기기와 Wi-Fi를 확인해 주세요
        </p>
        <div className="font-['Noto_Sans_KR:Regular'] font-normal leading-[0] min-w-full relative shrink-0 text-[#59665d] text-[14px] w-[min-content]" data-node-id="I394:3225;394:3199">
          <p className="leading-[22px] mb-0">미니팜의 전원이 켜져 있는지 확인해요.</p>
          <p className="leading-[22px] mb-0">연결한 Wi-Fi가 정상인지 살펴봐 주세요.</p>
          <p className="leading-[22px]">연결 설정에서 다시 연결할 수 있어요.</p>
        </div>
      </div>
      <div className="content-stretch cursor-pointer flex flex-col gap-[var(--spacing-8,8px)] items-start overflow-clip relative shrink-0 w-[342px]" data-node-id="389:14206" data-name="이어서 할 일">
        <a className="bg-[#14452b] content-stretch flex h-[44px] items-center justify-center relative rounded-[9999px] shrink-0 w-[342px]" data-node-id="389:14207" data-name="Wi-Fi 연결 설정">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[20px] relative shrink-0 text-[15px] text-[color:var(--neutral-pure-white,white)] text-left tracking-[-1%] whitespace-nowrap" data-node-id="I389:14207;519:2122">
            Wi-Fi 연결 설정
          </p>
        </a>
        <a className="content-stretch flex h-[44px] items-center justify-center relative shrink-0 w-[342px]" data-node-id="394:3228" data-name="받은 알림 보기">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[22px] relative shrink-0 text-[#117539] text-[15px] text-left tracking-[-1%] whitespace-nowrap" data-node-id="I394:3228;519:2128">
            받은 알림 보기
          </p>
        </a>
      </div>
      <WellsNavigationBackControlNotification className="absolute block cursor-pointer left-[16px] size-[44px] top-[18px]" />
    </div>
  );
}

return Component;
})();
// (15) 관리 완료된 알림 목록 [모바일] · Figma 389:14211
const S389_14211 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const img = `${assetPathPrefix}/66dfc326ed725b0f.svg`;

function WellsNavigationBackControlNotification({ className }: { className?: string }) {
  return <div className={className || "overflow-clip relative size-[44px]"} data-node-id="394:3000" data-name="Wells / Navigation / Back Control/Notification 44" />;
}

type WellsNotificationStatusGuidanceProps = {
  className?: string;
  state?: "Care completed";
};

function WellsNotificationStatusGuidance({ className, state = "Care completed" }: WellsNotificationStatusGuidanceProps) {
  return (
    <div className={className || "[word-break:break-word] content-stretch flex flex-col gap-[var(--spacing-8,8px)] items-start overflow-clip relative tracking-[-1%] w-[342px] whitespace-nowrap"} data-node-id="394:3236">
      <div className="font-['Noto_Sans_KR:Bold'] font-bold leading-[0] relative shrink-0 text-[#202d25] text-[24px]" data-node-id="394:3234">
        <p className="leading-[32px] mb-0">오늘의 관리를</p>
        <p className="leading-[32px]">모두 마쳤어요</p>
      </div>
      <p className="font-['Noto_Sans_KR:Regular'] font-normal leading-[18px] relative shrink-0 text-[#59665d] text-[12px]" data-node-id="394:3235">
        읽은 알림과 완료한 관리를 구분해 볼 수 있어요.
      </p>
    </div>
  );
}

function Component() {
  return (
    <div className="bg-gradient-to-t content-stretch flex flex-col from-[#f5fcf6] from-[1.248%] gap-[var(--spacing-24,24px)] items-start p-[var(--spacing-24,24px)] relative size-full to-[64.872%] to-white" data-node-id="389:14211" data-name="(15) 관리 완료된 알림 목록 [모바일]">
      <div className="h-[33px] relative shrink-0 w-[342px]" data-node-id="389:14212" data-name="관리 완료 알림 헤더">
        <div className="absolute content-stretch flex gap-[var(--spacing-12,12px)] items-center left-0 p-[var(--spacing-0,0px)] top-0 w-[342px]" data-node-id="I389:14212;3:681" data-name="상단 내비게이션">
          <div className="content-stretch flex h-[33px] items-center relative shrink-0 w-[7px]" data-node-id="I389:14212;154:188" data-name="Icon / Chevron left">
            <div className="absolute left-[-8.79px] size-[24px] top-[6.8px]" data-node-id="I389:14212;154:189" data-name="벡터 아이콘">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={img} />
            </div>
          </div>
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[24px] relative shrink-0 text-[#202d25] text-[17px] text-center tracking-[-1%] w-[310px]" data-node-id="I389:14212;3:683">
            알림
          </p>
        </div>
      </div>
      <WellsNotificationStatusGuidance className="[word-break:break-word] content-stretch flex flex-col gap-[var(--spacing-8,8px)] items-start overflow-clip relative shrink-0 tracking-[-1%] w-[342px] whitespace-nowrap" />
      <div className="content-stretch flex flex-col gap-[var(--spacing-12,12px)] items-start overflow-clip relative shrink-0 w-[342px]" data-node-id="389:14216" data-name="완료한 알림">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[18px] relative shrink-0 text-[#117539] text-[12px] tracking-[-1%] whitespace-nowrap" data-node-id="389:14217">
          오늘 · 물 보충 완료 / 수확 기록 완료
        </p>
        <a className="bg-[var(--surface-white,white)] content-stretch cursor-pointer flex flex-col gap-[var(--spacing-12,12px)] items-start p-[var(--spacing-20,20px)] relative rounded-[var(--radius-20,20px)] shrink-0 w-[342px]" data-node-id="389:14218" data-name="물 보충 완료 알림">
          <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="I389:14218;188:133" data-name="종류와 수신 시간">
            <div className="content-stretch flex gap-[var(--spacing-8,8px)] items-center overflow-clip relative shrink-0" data-node-id="I389:14218;188:134" data-name="새 알림 표시">
              <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[18px] relative shrink-0 text-[#117539] text-[12px] text-left tracking-[-1%] whitespace-nowrap" data-node-id="I389:14218;188:136">
                물 보충 알림 · 보충 완료
              </p>
            </div>
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[18px] relative shrink-0 text-[#59665d] text-[12px] text-left tracking-[-1%] whitespace-nowrap" data-node-id="I389:14218;188:137">
              확인 완료
            </p>
          </div>
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[24px] min-w-full relative shrink-0 text-[#202d25] text-[17px] text-left tracking-[-1%] w-[min-content]" data-node-id="I389:14218;188:138">
            물 보충을 마쳤어요
          </p>
          <div className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[0] min-w-full relative shrink-0 text-[#59665d] text-[14px] text-left tracking-[-1%] w-[min-content]" data-node-id="I389:14218;188:139">
            <p className="leading-[22px] mb-0">물 잔량을 확인했어요.</p>
            <p className="leading-[22px]">미니팜이 다시 건강하게 자랄 수 있어요.</p>
          </div>
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[20px] relative shrink-0 text-[#117539] text-[13px] text-left tracking-[-1%] whitespace-nowrap" data-node-id="I389:14218;188:140">
            보충 후 상태 보기
          </p>
        </a>
        <a className="bg-[var(--surface-white,white)] content-stretch cursor-pointer flex flex-col gap-[var(--spacing-12,12px)] items-start p-[var(--spacing-20,20px)] relative rounded-[var(--radius-20,20px)] shrink-0 w-[342px]" data-node-id="389:14219" data-name="수확 기록 완료 알림">
          <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="I389:14219;188:133" data-name="종류와 수신 시간">
            <div className="content-stretch flex gap-[var(--spacing-8,8px)] items-center overflow-clip relative shrink-0" data-node-id="I389:14219;188:134" data-name="새 알림 표시">
              <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[18px] relative shrink-0 text-[#117539] text-[12px] text-left tracking-[-1%] whitespace-nowrap" data-node-id="I389:14219;188:136">
                수확 시기 알림 · 기록 완료
              </p>
            </div>
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[18px] relative shrink-0 text-[#59665d] text-[12px] text-left tracking-[-1%] whitespace-nowrap" data-node-id="I389:14219;188:137">
              확인 완료
            </p>
          </div>
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[24px] min-w-full relative shrink-0 text-[#202d25] text-[17px] text-left tracking-[-1%] w-[min-content]" data-node-id="I389:14219;188:138">
            양상추 수확 기록을 남겼어요
          </p>
          <div className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[0] min-w-full relative shrink-0 text-[#59665d] text-[14px] text-left tracking-[-1%] w-[min-content]" data-node-id="I389:14219;188:139">
            <p className="leading-[22px] mb-0">정성껏 키운 첫 수확을 기록했어요.</p>
            <p className="leading-[22px]">재배 기록에서 언제든 다시 볼 수 있어요.</p>
          </div>
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[20px] relative shrink-0 text-[#117539] text-[13px] text-left tracking-[-1%] whitespace-nowrap" data-node-id="I389:14219;188:140">
            저장한 기록 보기
          </p>
        </a>
      </div>
      <WellsNavigationBackControlNotification className="absolute block cursor-pointer left-[16px] size-[44px] top-[18px]" />
    </div>
  );
}

return Component;
})();

export const screens = {"389:12022":S389_12022,"469:1799":S469_1799,"389:13977":S389_13977,"389:13991":S389_13991,"389:14035":S389_14035,"389:14055":S389_14055,"389:14067":S389_14067,"389:14085":S389_14085,"389:14128":S389_14128,"389:14145":S389_14145,"389:14162":S389_14162,"389:14169":S389_14169,"389:14183":S389_14183,"389:14197":S389_14197,"389:14211":S389_14211};
