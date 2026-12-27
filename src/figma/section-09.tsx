import React from "react";
import { CropArtwork, useCrop } from "./CropExperience";
// Wells design components: native editable JSX from the corresponding Figma screens.
// 미니팜 체험 (1) 모종 장착 [모바일] · Figma 389:13708
const S389_13708 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const img = `${assetPathPrefix}/0104da97d92ec36f.png`;

type WellsNavigationBackControlProps = {
  className?: string;
  type?: "Header 44";
};

function WellsNavigationBackControl({ className, type = "Header 44" }: WellsNavigationBackControlProps) {
  return (
    <div className={className || "h-[34px] relative w-[44px]"} data-node-id="394:2226">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Medium'] font-medium leading-[34px] left-[22px] text-[#14452b] text-[24px] text-center top-0 tracking-[-2%] w-[44px]" data-node-id="394:2225">
        ‹
      </p>
    </div>
  );
}

function Component() {
  const {crop,particle}=useCrop();
  return (
    <div className="relative size-full" data-node-id="389:13708" style={{ backgroundImage: "linear-gradient(135.75913510724783deg, rgb(255, 255, 255) 6.8966%, rgb(248, 255, 253) 35.632%, rgb(237, 249, 255) 64.368%, rgb(246, 255, 249) 93.103%)" }} data-name="미니팜 체험 (1) 모종 장착 [모바일]">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[25px] left-[195px] text-[#202d25] text-[18px] text-center top-[30px] tracking-[-2%] w-[342px]" data-node-id="389:13709">
        가상 재배 체험
      </p>
      <WellsNavigationBackControl className="absolute block cursor-pointer h-[34px] left-[12px] top-[24px] w-[44px]" />
      <div className="absolute bg-[#239447] h-[4px] left-[24px] rounded-[2px] top-[86px] w-[62px]" data-node-id="389:13711" data-name="진행 단계 1" />
      <div className="absolute bg-[#e0ece6] h-[4px] left-[94px] rounded-[2px] top-[86px] w-[62px]" data-node-id="389:13712" data-name="진행 단계 2" />
      <div className="absolute bg-[#e0ece6] h-[4px] left-[164px] rounded-[2px] top-[86px] w-[62px]" data-node-id="389:13713" data-name="진행 단계 3" />
      <div className="absolute bg-[#e0ece6] h-[4px] left-[234px] rounded-[2px] top-[86px] w-[62px]" data-node-id="389:13714" data-name="진행 단계 4" />
      <div className="absolute bg-[#e0ece6] h-[4px] left-[304px] rounded-[2px] top-[86px] w-[62px]" data-node-id="389:13715" data-name="진행 단계 5" />
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[20px] left-[24px] text-[#117539] text-[14px] top-[117px] tracking-[-2%] w-[240px] whitespace-pre-wrap" data-node-id="389:13716">{`01   모종 장착`}</p>
      <div className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[0] left-[24px] text-[#202d25] text-[26px] top-[146px] tracking-[-2%] w-[342px]" data-node-id="389:13717">
        <p className="leading-[36px] mb-0">배송받은 {crop} 모종으로</p>
        <p className="leading-[36px]">작은 정원을 시작해요</p>
      </div>
      <div className="absolute h-[266px] left-[24px] rounded-[26px] top-[240px] w-[342px]" data-node-id="389:13718" style={{ backgroundImage: "linear-gradient(160.70995333712784deg, rgb(223, 243, 255) 6.8966%, rgb(237, 252, 248) 50%, rgb(216, 246, 229) 93.103%)" }} data-name="재배 모습" />
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[20px] left-[195px] text-[#14452b] text-[20px] text-center top-[269px] tracking-[-2%] w-[342px]" data-node-id="389:13719">
        {crop} 모종
      </p>
      <div className="absolute h-[154.38px] left-[126.94px] top-[325px] w-[136.12px]" data-node-id="394:2231" data-name="상추 모종 — 배양토">
        <div className="absolute h-[154.38px] left-0 top-0 w-[136.12px]" data-node-id="I394:2231;394:2264" data-name="상추 모종 — 배양토">
          <CropArtwork className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" stage="seedling" />
        </div>
      </div>
      <div className="absolute bg-[#ffffffe6] h-[126px] left-[24px] rounded-[22px] top-[526px] w-[342px]" data-node-id="389:13729" data-name="단계별 안내" />
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[24px] left-[44px] text-[#202d25] text-[17px] top-[546px] tracking-[-2%] w-[309px]" data-node-id="389:13730">
        모종을 재배기에 꽂아요
      </p>
      <div className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[0] left-[44px] text-[#506359] text-[14px] top-[582px] tracking-[-2%] w-[306px]" data-node-id="389:13731">
        <p className="leading-[20px] mb-0">배송받은 모종을 준비해 주세요.</p>
        <p className="leading-[20px]">재배기의 모종 자리에 꽂아 보세요.</p>
      </div>
      <a className="absolute bg-[#14452b] content-stretch cursor-pointer flex h-[52px] items-center justify-center left-[24px] rounded-[26px] top-[689px] w-[342px]" data-node-id="394:2236" data-name="씨앗 심기">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[22px] relative shrink-0 text-[16px] text-center text-white tracking-[-2%] whitespace-nowrap" data-node-id="I394:2236;519:2120">
          모종 장착하기
        </p>
      </a>
      <a className="absolute bg-[#e2f5e9] content-stretch cursor-pointer flex h-[52px] items-center justify-center left-[24px] rounded-[26px] top-[753px] w-[342px]" data-node-id="394:2242" data-name="재배 체험 나가기">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[22px] relative shrink-0 text-[#14452b] text-[16px] text-center tracking-[-2%] whitespace-nowrap" data-node-id="I394:2242;519:2124">
          재배 체험 나가기
        </p>
      </a>
    </div>
  );
}

return Component;
})();
// 미니팜 체험 (2) 물 채우기 [모바일] · Figma 389:13736
const S389_13736 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const img = `${assetPathPrefix}/0104da97d92ec36f.png`;

type WellsNavigationBackControlProps = {
  className?: string;
  type?: "Header 44";
};

function WellsNavigationBackControl({ className, type = "Header 44" }: WellsNavigationBackControlProps) {
  return (
    <div className={className || "h-[34px] relative w-[44px]"} data-node-id="394:2226">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Medium'] font-medium leading-[34px] left-[22px] text-[#14452b] text-[24px] text-center top-0 tracking-[-2%] w-[44px]" data-node-id="394:2225">
        ‹
      </p>
    </div>
  );
}

function Component() {
  const {crop,particle}=useCrop();
  return (
    <div className="relative size-full" data-node-id="389:13736" style={{ backgroundImage: "linear-gradient(135.75913510724783deg, rgb(255, 255, 255) 6.8966%, rgb(248, 255, 253) 35.632%, rgb(237, 249, 255) 64.368%, rgb(246, 255, 249) 93.103%)" }} data-name="미니팜 체험 (2) 물 채우기 [모바일]">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[25px] left-[195px] text-[#202d25] text-[18px] text-center top-[30px] tracking-[-2%] w-[342px]" data-node-id="389:13737">
        가상 재배 체험
      </p>
      <WellsNavigationBackControl className="absolute block cursor-pointer h-[34px] left-[12px] top-[24px] w-[44px]" />
      <div className="absolute bg-[#239447] h-[4px] left-[24px] rounded-[2px] top-[86px] w-[62px]" data-node-id="389:13739" data-name="진행 단계 1" />
      <div className="absolute bg-[#239447] h-[4px] left-[94px] rounded-[2px] top-[86px] w-[62px]" data-node-id="389:13740" data-name="진행 단계 2" />
      <div className="absolute bg-[#e0ece6] h-[4px] left-[164px] rounded-[2px] top-[86px] w-[62px]" data-node-id="389:13741" data-name="진행 단계 3" />
      <div className="absolute bg-[#e0ece6] h-[4px] left-[234px] rounded-[2px] top-[86px] w-[62px]" data-node-id="389:13742" data-name="진행 단계 4" />
      <div className="absolute bg-[#e0ece6] h-[4px] left-[304px] rounded-[2px] top-[86px] w-[62px]" data-node-id="389:13743" data-name="진행 단계 5" />
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[20px] left-[24px] text-[#117539] text-[14px] top-[117px] tracking-[-2%] w-[240px] whitespace-pre-wrap" data-node-id="389:13744">{`02   물 채우기`}</p>
      <div className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[0] left-[24px] text-[#202d25] text-[26px] top-[146px] tracking-[-2%] w-[342px]" data-node-id="389:13745">
        <p className="leading-[36px] mb-0">모종이 잘 자라도록</p>
        <p className="leading-[36px]">물을 채워 주세요</p>
      </div>
      <div className="absolute h-[266px] left-[24px] rounded-[26px] top-[240px] w-[342px]" data-node-id="389:13746" style={{ backgroundImage: "linear-gradient(160.70995333712784deg, rgb(223, 243, 255) 6.8966%, rgb(237, 252, 248) 50%, rgb(216, 246, 229) 93.103%)" }} data-name="재배 모습" />
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[20px] left-[195px] text-[#14452b] text-[20px] text-center top-[269px] tracking-[-2%] w-[342px]" data-node-id="389:13747">
        {crop} 모종 장착 완료!
      </p>
      <div className="absolute h-[154.38px] left-[126.94px] top-[325px] w-[136.12px]" data-node-id="394:2247" data-name="상추 모종 — 배양토">
        <div className="absolute h-[154.38px] left-0 top-0 w-[136.12px]" data-node-id="I394:2247;394:2264" data-name="상추 모종 — 배양토">
          <CropArtwork className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" stage="seedling" />
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[167.74px] size-[32.527px] top-[299px]" data-node-id="389:13754">
        <div className="flex-none rotate-45">
          <div className="relative rounded-bl-[11.5px] rounded-br-[11.5px] rounded-tl-[1px] rounded-tr-[11.5px] size-[23px]" style={{ backgroundImage: "linear-gradient(155.7722541495467deg, rgb(178, 239, 255) 6.8966%, rgb(72, 182, 223) 93.103%)" }} data-name="물방울" />
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[211.51px] size-[16.971px] top-[321px]" data-node-id="389:13755">
        <div className="flex-none rotate-45">
          <div className="relative rounded-bl-[6px] rounded-br-[6px] rounded-tl-[1px] rounded-tr-[6px] size-[12px]" style={{ backgroundImage: "linear-gradient(155.7722541495467deg, rgb(178, 239, 255) 6.8966%, rgb(72, 182, 223) 93.103%)" }} data-name="물방울" />
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[153.93px] size-[14.142px] top-[314px]" data-node-id="389:13756">
        <div className="flex-none rotate-45">
          <div className="relative rounded-bl-[5px] rounded-br-[5px] rounded-tl-[1px] rounded-tr-[5px] size-[10px]" style={{ backgroundImage: "linear-gradient(155.77225414954668deg, rgb(178, 239, 255) 6.8966%, rgb(72, 182, 223) 93.103%)" }} data-name="물방울" />
        </div>
      </div>
      <div className="absolute bg-[#ffffffe6] h-[126px] left-[24px] rounded-[22px] top-[526px] w-[342px]" data-node-id="389:13757" data-name="단계별 안내" />
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[24px] left-[44px] text-[#202d25] text-[17px] top-[546px] tracking-[-2%] w-[309px]" data-node-id="389:13758">
        물통에 물을 채워요
      </p>
      <div className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[0] left-[44px] text-[#506359] text-[14px] top-[582px] tracking-[-2%] w-[306px]" data-node-id="389:13759">
        <p className="leading-[20px] mb-0">아래 버튼을 눌러 물통에 물을 채우고</p>
        <p className="leading-[20px]">재배를 준비해요.</p>
      </div>
      <a className="absolute bg-[#14452b] content-stretch cursor-pointer flex h-[52px] items-center justify-center left-[24px] rounded-[26px] top-[689px] w-[342px]" data-node-id="394:2252" data-name="물 채우기">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[22px] relative shrink-0 text-[16px] text-center text-white tracking-[-2%] whitespace-nowrap" data-node-id="I394:2252;519:2120">
          물 채우기
        </p>
      </a>
      <a className="absolute bg-[#e2f5e9] content-stretch cursor-pointer flex h-[52px] items-center justify-center left-[24px] rounded-[26px] top-[753px] w-[342px]" data-node-id="394:2258" data-name="처음부터 다시 하기">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[22px] relative shrink-0 text-[#14452b] text-[16px] text-center tracking-[-2%] whitespace-nowrap" data-node-id="I394:2258;519:2124">
          처음부터 다시 하기
        </p>
      </a>
    </div>
  );
}

return Component;
})();
// 미니팜 체험 (3) 조명 켜기 [모바일] · Figma 389:13764
const S389_13764 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const img = `${assetPathPrefix}/0104da97d92ec36f.png`;

function Wells164X({ className }: { className?: string }) {
  return (
    <div className={className || "h-[186px] relative w-[164px]"} data-node-id="394:2265" data-name="Wells / 이미지 · 팜이 / 상추 모종 — 배양토 · 164x186">
      <div className="absolute h-[186px] left-0 top-0 w-[164px]" data-node-id="394:2264" data-name="상추 모종 — 배양토">
        <CropArtwork className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" stage="growing" />
      </div>
    </div>
  );
}

type WellsNavigationBackControlProps = {
  className?: string;
  type?: "Header 44";
};

function WellsNavigationBackControl({ className, type = "Header 44" }: WellsNavigationBackControlProps) {
  return (
    <div className={className || "h-[34px] relative w-[44px]"} data-node-id="394:2226">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Medium'] font-medium leading-[34px] left-[22px] text-[#14452b] text-[24px] text-center top-0 tracking-[-2%] w-[44px]" data-node-id="394:2225">
        ‹
      </p>
    </div>
  );
}

function Component() {
  const {crop,particle}=useCrop();
  return (
    <div className="relative size-full" data-node-id="389:13764" style={{ backgroundImage: "linear-gradient(135.75913510724783deg, rgb(255, 255, 255) 6.8966%, rgb(248, 255, 253) 35.632%, rgb(237, 249, 255) 64.368%, rgb(246, 255, 249) 93.103%)" }} data-name="미니팜 체험 (3) 조명 켜기 [모바일]">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[25px] left-[195px] text-[#202d25] text-[18px] text-center top-[30px] tracking-[-2%] w-[342px]" data-node-id="389:13765">
        가상 재배 체험
      </p>
      <WellsNavigationBackControl className="absolute block cursor-pointer h-[34px] left-[12px] top-[24px] w-[44px]" />
      <div className="absolute bg-[#239447] h-[4px] left-[24px] rounded-[2px] top-[86px] w-[62px]" data-node-id="389:13767" data-name="진행 단계 1" />
      <div className="absolute bg-[#239447] h-[4px] left-[94px] rounded-[2px] top-[86px] w-[62px]" data-node-id="389:13768" data-name="진행 단계 2" />
      <div className="absolute bg-[#239447] h-[4px] left-[164px] rounded-[2px] top-[86px] w-[62px]" data-node-id="389:13769" data-name="진행 단계 3" />
      <div className="absolute bg-[#e0ece6] h-[4px] left-[234px] rounded-[2px] top-[86px] w-[62px]" data-node-id="389:13770" data-name="진행 단계 4" />
      <div className="absolute bg-[#e0ece6] h-[4px] left-[304px] rounded-[2px] top-[86px] w-[62px]" data-node-id="389:13771" data-name="진행 단계 5" />
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[20px] left-[24px] text-[#117539] text-[14px] top-[117px] tracking-[-2%] w-[240px] whitespace-pre-wrap" data-node-id="389:13772">{`03   조명 켜기`}</p>
      <div className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[0] left-[24px] text-[#202d25] text-[26px] top-[146px] tracking-[-2%] w-[342px]" data-node-id="389:13773">
        <p className="leading-[36px] mb-0">모종이 잘 자라도록</p>
        <p className="leading-[36px]">빛을 켜 주세요</p>
      </div>
      <div className="absolute h-[266px] left-[24px] rounded-[26px] top-[240px] w-[342px]" data-node-id="389:13774" style={{ backgroundImage: "linear-gradient(160.70995333712784deg, rgb(223, 243, 255) 6.8966%, rgb(237, 252, 248) 50%, rgb(216, 246, 229) 93.103%)" }} data-name="재배 모습" />
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[20px] left-[195px] text-[#14452b] text-[20px] text-center top-[269px] tracking-[-2%] w-[342px]" data-node-id="389:13775">
        {crop} 모종 재배 중
      </p>
      <Wells164X className="absolute h-[186px] left-[117px] top-[309px] w-[164px]" />
      <div className="absolute bg-[#ffffffe6] h-[126px] left-[24px] rounded-[22px] top-[526px] w-[342px]" data-node-id="389:13777" data-name="단계별 안내" />
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[24px] left-[44px] text-[#202d25] text-[17px] top-[546px] tracking-[-2%] w-[309px]" data-node-id="389:13778">
        빛을 켜고 성장을 지켜봐요
      </p>
      <div className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[0] left-[44px] text-[#506359] text-[14px] top-[582px] tracking-[-2%] w-[306px]" data-node-id="389:13779">
        <p className="leading-[20px] mb-0">물은 충분해요. 모종이 잘 자랄 수 있도록</p>
        <p className="leading-[20px]">미니팜의 LED 조명을 켜 주세요.</p>
      </div>
      <a className="absolute bg-[#14452b] content-stretch cursor-pointer flex h-[52px] items-center justify-center left-[24px] rounded-[26px] top-[689px] w-[342px]" data-node-id="394:2271" data-name="조명 켜고 성장 보기">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[22px] relative shrink-0 text-[16px] text-center text-white tracking-[-2%] whitespace-nowrap" data-node-id="I394:2271;519:2120">
          조명 켜고 성장 보기
        </p>
      </a>
      <a className="absolute bg-[#e2f5e9] content-stretch cursor-pointer flex h-[52px] items-center justify-center left-[24px] rounded-[26px] top-[753px] w-[342px]" data-node-id="394:2277" data-name="성장 일지 보기">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[22px] relative shrink-0 text-[#14452b] text-[16px] text-center tracking-[-2%] whitespace-nowrap" data-node-id="I394:2277;519:2124">
          성장 일지 보기
        </p>
      </a>
    </div>
  );
}

return Component;
})();
// 미니팜 체험 (4) 수확하기 [모바일] · Figma 389:13784
const S389_13784 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const img = `${assetPathPrefix}/01d2bcf7f5b0efd5.png`;

function Wells218X({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[218px]"} data-node-id="394:2284" data-name="Wells / 이미지 · 팜이 / 상추 · 218x218">
      <div className="absolute left-0 size-[218px] top-0" data-node-id="394:2283" data-name="상추">
        <CropArtwork className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" stage="mature" />
      </div>
    </div>
  );
}

type WellsNavigationBackControlProps = {
  className?: string;
  type?: "Header 44";
};

function WellsNavigationBackControl({ className, type = "Header 44" }: WellsNavigationBackControlProps) {
  return (
    <div className={className || "h-[34px] relative w-[44px]"} data-node-id="394:2226">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Medium'] font-medium leading-[34px] left-[22px] text-[#14452b] text-[24px] text-center top-0 tracking-[-2%] w-[44px]" data-node-id="394:2225">
        ‹
      </p>
    </div>
  );
}

function Component() {
  const {crop,particle}=useCrop();
  return (
    <div className="relative size-full" data-node-id="389:13784" style={{ backgroundImage: "linear-gradient(135.75913510724783deg, rgb(255, 255, 255) 6.8966%, rgb(248, 255, 253) 35.632%, rgb(237, 249, 255) 64.368%, rgb(246, 255, 249) 93.103%)" }} data-name="미니팜 체험 (4) 수확하기 [모바일]">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[25px] left-[195px] text-[#202d25] text-[18px] text-center top-[30px] tracking-[-2%] w-[342px]" data-node-id="389:13785">
        가상 재배 체험
      </p>
      <WellsNavigationBackControl className="absolute block cursor-pointer h-[34px] left-[12px] top-[24px] w-[44px]" />
      <div className="absolute bg-[#239447] h-[4px] left-[24px] rounded-[2px] top-[86px] w-[62px]" data-node-id="389:13787" data-name="진행 단계 1" />
      <div className="absolute bg-[#239447] h-[4px] left-[94px] rounded-[2px] top-[86px] w-[62px]" data-node-id="389:13788" data-name="진행 단계 2" />
      <div className="absolute bg-[#239447] h-[4px] left-[164px] rounded-[2px] top-[86px] w-[62px]" data-node-id="389:13789" data-name="진행 단계 3" />
      <div className="absolute bg-[#239447] h-[4px] left-[234px] rounded-[2px] top-[86px] w-[62px]" data-node-id="389:13790" data-name="진행 단계 4" />
      <div className="absolute bg-[#e0ece6] h-[4px] left-[304px] rounded-[2px] top-[86px] w-[62px]" data-node-id="389:13791" data-name="진행 단계 5" />
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[20px] left-[24px] text-[#117539] text-[14px] top-[117px] tracking-[-2%] w-[240px] whitespace-pre-wrap" data-node-id="389:13792">{`04   수확하기`}</p>
      <div className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[0] left-[24px] text-[#202d25] text-[26px] top-[146px] tracking-[-2%] w-[342px]" data-node-id="389:13793">
        <p className="leading-[36px] mb-0">잎이 풍성해졌어요</p>
        <p className="leading-[36px]">이제 수확해 볼까요?</p>
      </div>
      <div className="absolute h-[266px] left-[24px] rounded-[26px] top-[240px] w-[342px]" data-node-id="389:13794" style={{ backgroundImage: "linear-gradient(160.70995333712784deg, rgb(223, 243, 255) 6.8966%, rgb(237, 252, 248) 50%, rgb(216, 246, 229) 93.103%)" }} data-name="재배 모습" />
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[20px] left-[194.5px] text-[#14452b] text-[20px] text-center top-[263px] tracking-[-2%] whitespace-nowrap" data-node-id="389:13795">
        {crop} · 수확 준비 완료
      </p>
      <Wells218X className="absolute left-[86px] size-[218px] top-[273px]" />
      <div className="absolute bg-[#ffffffe6] h-[126px] left-[24px] rounded-[22px] top-[526px] w-[342px]" data-node-id="389:13797" data-name="단계별 안내" />
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[24px] left-[44px] text-[#202d25] text-[17px] top-[546px] tracking-[-2%] w-[309px]" data-node-id="389:13798">
        바깥쪽 큰 잎부터 수확해요
      </p>
      <div className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[0] left-[44px] text-[#506359] text-[14px] top-[582px] tracking-[-2%] w-[306px]" data-node-id="389:13799">
        <p className="leading-[20px] mb-0">안쪽의 작은 잎은 남겨 두고</p>
        <p className="leading-[20px]">잘 자란 바깥 잎을 따 보세요.</p>
      </div>
      <a className="absolute bg-[#14452b] content-stretch cursor-pointer flex h-[52px] items-center justify-center left-[24px] rounded-[26px] top-[689px] w-[342px]" data-node-id="394:2290" data-name={crop+" 수확하기"}>
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[22px] relative shrink-0 text-[16px] text-center text-white tracking-[-2%] whitespace-nowrap" data-node-id="I394:2290;519:2120">
          {crop} 수확하기
        </p>
      </a>
      <a className="absolute bg-[#e2f5e9] content-stretch cursor-pointer flex h-[52px] items-center justify-center left-[24px] rounded-[26px] top-[753px] w-[342px]" data-node-id="394:2293" data-name="성장 일지 보기">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[22px] relative shrink-0 text-[#14452b] text-[16px] text-center tracking-[-2%] whitespace-nowrap" data-node-id="I394:2293;519:2124">
          성장 일지 보기
        </p>
      </a>
    </div>
  );
}

return Component;
})();
// 미니팜 체험 (5)수확 완료 [모바일] · Figma 389:13804
const S389_13804 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const img = `${assetPathPrefix}/0817c4bef9ffc5c2.png`;
const img1 = `${assetPathPrefix}/ffaf8e0cd6065afa.svg`;

function Wells201X({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[201.409px]"} data-node-id="394:2300" data-name="Wells / 이미지 · 팜이 / 상추 · 201x201">
      <div className="absolute left-0 size-[201.409px] top-0" data-node-id="394:2299" data-name="상추">
        <CropArtwork className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" stage="harvest" />
      </div>
    </div>
  );
}

type WellsNavigationBackControlProps = {
  className?: string;
  type?: "Header 44";
};

function WellsNavigationBackControl({ className, type = "Header 44" }: WellsNavigationBackControlProps) {
  return (
    <div className={className || "h-[34px] relative w-[44px]"} data-node-id="394:2226">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Medium'] font-medium leading-[34px] left-[22px] text-[#14452b] text-[24px] text-center top-0 tracking-[-2%] w-[44px]" data-node-id="394:2225">
        ‹
      </p>
    </div>
  );
}

function Component() {
  const {crop,particle}=useCrop();
  return (
    <div className="relative size-full" data-node-id="389:13804" style={{ backgroundImage: "linear-gradient(135.75913510724783deg, rgb(255, 255, 255) 6.8966%, rgb(248, 255, 253) 35.632%, rgb(237, 249, 255) 64.368%, rgb(246, 255, 249) 93.103%)" }} data-name="미니팜 체험 (5)수확 완료 [모바일]">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[25px] left-[195px] text-[#202d25] text-[18px] text-center top-[30px] tracking-[-2%] w-[342px]" data-node-id="389:13805">
        가상 재배 체험
      </p>
      <WellsNavigationBackControl className="absolute block cursor-pointer h-[34px] left-[12px] top-[24px] w-[44px]" />
      <div className="absolute bg-[#239447] h-[4px] left-[24px] rounded-[2px] top-[86px] w-[62px]" data-node-id="389:13807" data-name="진행 단계 1" />
      <div className="absolute bg-[#239447] h-[4px] left-[94px] rounded-[2px] top-[86px] w-[62px]" data-node-id="389:13808" data-name="진행 단계 2" />
      <div className="absolute bg-[#239447] h-[4px] left-[164px] rounded-[2px] top-[86px] w-[62px]" data-node-id="389:13809" data-name="진행 단계 3" />
      <div className="absolute bg-[#239447] h-[4px] left-[234px] rounded-[2px] top-[86px] w-[62px]" data-node-id="389:13810" data-name="진행 단계 4" />
      <div className="absolute bg-[#239447] h-[4px] left-[304px] rounded-[2px] top-[86px] w-[62px]" data-node-id="389:13811" data-name="진행 단계 5" />
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[20px] left-[24px] text-[#117539] text-[14px] top-[117px] tracking-[-2%] w-[240px] whitespace-pre-wrap" data-node-id="389:13812">{`05   수확 완료`}</p>
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[36px] left-[24px] text-[#202d25] text-[26px] top-[166px] tracking-[-2%] w-[342px]" data-node-id="389:13813">
        첫 수확을 축하해요!
      </p>
      <div className="absolute h-[266px] left-[24px] rounded-[26px] top-[240px] w-[342px]" data-node-id="389:13814" style={{ backgroundImage: "linear-gradient(160.70995333712784deg, rgb(223, 243, 255) 6.8966%, rgb(237, 252, 248) 50%, rgb(216, 246, 229) 93.103%)" }} data-name="재배 모습" />
      <div className="absolute h-[15.223px] left-[115.08px] top-[470.78px] w-[159.254px]" data-node-id="389:13815" data-name="그림자">
        <div className="absolute inset-[-69.23%_-6.62%]">
          <img alt="" className="block max-w-none size-full" src={img1} />
        </div>
      </div>
      <Wells201X className="absolute left-[94px] size-[201.409px] top-[260px]" />
      <div className="absolute bg-[#ffffffe6] h-[126px] left-[24px] rounded-[22px] top-[526px] w-[342px]" data-node-id="389:13817" data-name="단계별 안내" />
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[24px] left-[44px] text-[#202d25] text-[17px] top-[546px] tracking-[-2%] w-[309px]" data-node-id="389:13818">
        작은 모종이 수확에 이르기까지
      </p>
      <div className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[0] left-[44px] text-[#506359] text-[14px] top-[582px] tracking-[-2%] w-[306px]" data-node-id="389:13819">
        <p className="leading-[20px] mb-0">물과 빛을 관리하며 {particle} 키웠어요.</p>
        <p className="leading-[20px]">이제 우리 집에서도 미니팜을 만나 보세요.</p>
      </div>
      <a className="absolute bg-[#14452b] content-stretch cursor-pointer flex h-[52px] items-center justify-center left-[24px] rounded-[26px] top-[689px] w-[342px]" data-node-id="394:2306" data-name="미니팜 렌탈 알아보기">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[22px] relative shrink-0 text-[16px] text-center text-white tracking-[-2%] whitespace-nowrap" data-node-id="I394:2306;519:2120">
          미니팜 렌탈 알아보기
        </p>
      </a>
      <a className="absolute bg-[#e2f5e9] content-stretch cursor-pointer flex h-[52px] items-center justify-center left-[24px] rounded-[26px] top-[753px] w-[342px]" data-node-id="394:2311" data-name="재배 기록 남기기">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[22px] relative shrink-0 text-[#14452b] text-[16px] text-center tracking-[-2%] whitespace-nowrap" data-node-id="I394:2311;519:2124">
          재배 기록 남기기
        </p>
      </a>
    </div>
  );
}

return Component;
})();

export const screens = {"389:13708":S389_13708,"389:13736":S389_13736,"389:13764":S389_13764,"389:13784":S389_13784,"389:13804":S389_13804};
