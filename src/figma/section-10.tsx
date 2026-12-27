import React from "react";
// Wells design components: native editable JSX from the corresponding Figma screens.
// 성장 일지 (1) 내 미니팜 [모바일] · Figma 389:12315
const S389_12315 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const img = `${assetPathPrefix}/001c899103f09cff.png`;

function WellsJournalCareSummary({ className }: { className?: string }) {
  return (
    <div className={className || "[word-break:break-word] bg-white border border-[#e2eae2] border-solid content-stretch flex flex-col gap-[6px] items-start leading-[1.45] overflow-clip p-[18px] relative rounded-[20px] w-[342px]"} data-node-id="394:2556" data-name="Wells / Journal / Care Summary">
      <p className="font-['Noto_Sans_KR:Bold'] font-bold relative shrink-0 text-[#202d25] text-[16px] w-[306px]" data-node-id="394:2554">
        관리 기록
      </p>
      <p className="font-['Noto_Sans_KR:Regular'] font-normal relative shrink-0 text-[#59665d] text-[13px] w-[306px] whitespace-pre-wrap" data-node-id="394:2555">{`빛 상태 확인 완료  ·  물 상태 확인 완료`}</p>
    </div>
  );
}

type WellsJournalDayTabProps = {
  className?: string;
  label?: string;
  state?: "Default" | "Selected";
};

function WellsJournalDayTab({ className, label = "2일차", state = "Default" }: WellsJournalDayTabProps) {
  const isSelected = state === "Selected";
  return (
    <div className={className || `${String.raw`h-[51px] relative rounded-[var(--radius-20,20px)] w-[62px] `}${isSelected ? "bg-[#239447]" : "bg-[#e7f6eb]"}`} id={isSelected ? "node-3_467" : "node-3_465"}>
      {state === "Default" && (
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[18px] left-[31px] text-[#117539] text-[13px] text-center top-[16.5px] tracking-[-1%] w-[62px]" data-node-id="3:466">
          {label}
        </p>
      )}
      {isSelected && (
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[18px] left-[31px] text-[#eaf5ec] text-[13px] text-center top-[16.5px] tracking-[-1%] w-[62px]" data-node-id="3:468">
          {label}
        </p>
      )}
    </div>
  );
}

function Component() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-node-id="389:12315" data-name="성장 일지 (1) 내 미니팜 [모바일]">
      <div className="[word-break:break-word] font-['Noto_Sans_KR:Bold'] font-bold h-[100px] overflow-clip relative shrink-0 text-[#202d25] w-[390px]" data-node-id="485:2028">
        <button className="absolute block cursor-pointer leading-[0] left-[32px] text-[22px] text-left top-[31px] whitespace-nowrap" data-node-id="I485:2028;485:2022">
          <p className="leading-[1.5]">‹</p>
        </button>
        <p className="-translate-x-1/2 absolute leading-[1.5] left-[195px] text-[18px] text-center top-[35px] w-[342px]" data-node-id="I485:2028;485:2023">
          성장 일지
        </p>
      </div>
      <div className="h-[941px] overflow-clip relative shrink-0 w-[390px]" data-node-id="389:12319" data-name="Frame">
        <div className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[0] left-[24px] text-[#202d25] text-[25px] top-[24px] w-[342px]" data-node-id="389:12320">
          <p className="leading-[1.45] mb-0">조금씩 자라는 변화를</p>
          <p className="leading-[1.45]">차곡차곡 남겨요</p>
        </div>
        <div className="absolute content-stretch flex gap-[8px] h-[51px] items-center left-[24px] top-[116px] w-[342px]" data-node-id="470:5038" data-name="Wells / Journal / Day Tabs">
          <WellsJournalDayTab className="bg-[#e7f6eb] h-[51px] relative rounded-[var(--radius-20,20px)] shrink-0 w-[62px]" label="10일차" />
          <WellsJournalDayTab className="bg-[#e7f6eb] h-[51px] relative rounded-[var(--radius-20,20px)] shrink-0 w-[62px]" label="11일차" />
          <WellsJournalDayTab className="bg-[#239447] h-[51px] relative rounded-[var(--radius-20,20px)] shrink-0 w-[62px]" label="12일차" state="Selected" />
          <WellsJournalDayTab className="bg-[#e7f6eb] h-[51px] relative rounded-[var(--radius-20,20px)] shrink-0 w-[62px]" label="13일차" />
          <WellsJournalDayTab className="bg-[#e7f6eb] h-[51px] relative rounded-[var(--radius-20,20px)] shrink-0 w-[62px]" label="14일차" />
        </div>
        <div className="absolute bg-white h-[274.04px] left-[24px] overflow-clip rounded-[20px] top-[187px] w-[342px]" data-node-id="389:12331" data-name="Frame">
          <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[1.45] left-1/2 text-[#202d25] text-[17px] text-center top-[18px] whitespace-nowrap" data-node-id="389:12332">
            재배 12일차 · 새잎이 보였어요
          </p>
          <div className="-translate-x-1/2 absolute flex h-[159.04px] items-center justify-center left-1/2 top-[51px] w-[140px]" data-node-id="389:12333">
            <div className="-scale-y-100 flex-none rotate-180">
              <div className="h-[159.04px] relative w-[140px]" data-name="기존 웰스 채소 이미지">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute h-full left-[-34.56%] max-w-none top-0 w-[176.77%]" src={img} />
                </div>
              </div>
            </div>
          </div>
          <div className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[0] left-[calc(50%+0.5px)] text-[#59665d] text-[13px] text-center top-[218.04px] whitespace-nowrap" data-node-id="389:12334">
            <p className="leading-[1.45] mb-0">어제보다 잎이 조금 더 펼쳐졌어요.</p>
            <p className="leading-[1.45]">작은 변화를 관찰하고 기록해 보세요.</p>
          </div>
        </div>
        <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[1.45] left-[24px] text-[#202d25] text-[18px] top-[481.04px] w-[342px]" data-node-id="389:12335">
          오늘의 기록
        </p>
        <WellsJournalCareSummary className="[word-break:break-word] absolute bg-white border border-[#e2eae2] border-solid content-stretch flex flex-col gap-[6px] items-start leading-[1.45] left-[24px] overflow-clip p-[18px] rounded-[20px] top-[527.04px] w-[342px]" />
        <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[10px] items-start left-[24px] rounded-[20px] top-[633.04px] w-[342px]" data-node-id="531:1965" data-name="텍스트 입력 · 한 줄 일기">
          <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.45] relative shrink-0 text-[#202d25] text-[16px] w-[306px]" data-node-id="531:1966">
            한 줄 일기
          </p>
          <div className="bg-white border border-[#b8cdbd] border-solid content-stretch flex flex-col font-['Noto_Sans_KR:Regular'] font-normal gap-[10px] h-[110px] items-start overflow-clip p-[14px] relative rounded-[12px] shrink-0 w-[342px]" data-node-id="531:1967" data-name="Input / Textarea">
            <div className="leading-[0] relative shrink-0 text-[#202d25] text-[14px] w-[314px]" data-node-id="531:1968">
              <p className="leading-[1.45] mb-0">작은 잎이 보여서 신기했다.</p>
              <p className="leading-[1.45]">내일은 얼마나 자랄까?</p>
            </div>
            <p className="leading-[1.5] relative shrink-0 text-[#59665d] text-[11px] text-right w-[314px]" data-node-id="531:1969">
              29 / 200
            </p>
          </div>
        </div>
        <a className="absolute bg-[#14452b] content-stretch cursor-pointer flex h-[45px] items-center justify-center left-[24px] rounded-[24px] top-[796px] w-[342px]" data-node-id="394:2574" data-name="Frame">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.45] relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" data-node-id="I394:2574;519:2120">
            오늘의 일기 저장
          </p>
        </a>
        <a className="absolute bg-[#e7f6eb] content-stretch cursor-pointer flex h-[45px] items-center justify-center left-[24px] rounded-[24px] top-[866px] w-[342px]" data-node-id="394:2580" data-name="Frame">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.45] relative shrink-0 text-[#117539] text-[12px] text-center whitespace-nowrap" data-node-id="I394:2580;519:2124">
            나의 재배 기록 보기
          </p>
        </a>
      </div>
    </div>
  );
}

return Component;
})();
// 성장 일지 (2) 일기 입력 [모바일] · Figma 389:12232
const S389_12232 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const img = `${assetPathPrefix}/001c899103f09cff.png`;

function WellsJournalCareSummary({ className }: { className?: string }) {
  return (
    <div className={className || "[word-break:break-word] bg-white border border-[#e2eae2] border-solid content-stretch flex flex-col gap-[6px] items-start leading-[1.45] overflow-clip p-[18px] relative rounded-[20px] w-[342px]"} data-node-id="394:2556" data-name="Wells / Journal / Care Summary">
      <p className="font-['Noto_Sans_KR:Bold'] font-bold relative shrink-0 text-[#202d25] text-[16px] w-[306px]" data-node-id="394:2554">
        관리 기록
      </p>
      <p className="font-['Noto_Sans_KR:Regular'] font-normal relative shrink-0 text-[#59665d] text-[13px] w-[306px] whitespace-pre-wrap" data-node-id="394:2555">{`빛 상태 확인 완료  ·  물 상태 확인 완료`}</p>
    </div>
  );
}

type WellsJournalDayTabProps = {
  className?: string;
  label?: string;
  state?: "Default" | "Selected";
};

function WellsJournalDayTab({ className, label = "2일차", state = "Default" }: WellsJournalDayTabProps) {
  const isSelected = state === "Selected";
  return (
    <div className={className || `${String.raw`h-[51px] relative rounded-[var(--radius-20,20px)] w-[62px] `}${isSelected ? "bg-[#239447]" : "bg-[#e7f6eb]"}`} id={isSelected ? "node-3_467" : "node-3_465"}>
      {state === "Default" && (
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[18px] left-[31px] text-[#117539] text-[13px] text-center top-[16.5px] tracking-[-1%] w-[62px]" data-node-id="3:466">
          {label}
        </p>
      )}
      {isSelected && (
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[18px] left-[31px] text-[#eaf5ec] text-[13px] text-center top-[16.5px] tracking-[-1%] w-[62px]" data-node-id="3:468">
          {label}
        </p>
      )}
    </div>
  );
}

function Component() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-node-id="389:12232" data-name="성장 일지 (2) 일기 입력 [모바일]">
      <div className="[word-break:break-word] font-['Noto_Sans_KR:Bold'] font-bold h-[100px] overflow-clip relative shrink-0 text-[#202d25] w-[390px]" data-node-id="485:2032">
        <button className="absolute block cursor-pointer leading-[0] left-[32px] text-[22px] text-left top-[31px] whitespace-nowrap" data-node-id="I485:2032;485:2022">
          <p className="leading-[1.5]">‹</p>
        </button>
        <p className="-translate-x-1/2 absolute leading-[1.5] left-[195px] text-[18px] text-center top-[35px] w-[342px]" data-node-id="I485:2032;485:2023">
          성장 일지
        </p>
      </div>
      <div className="h-[941px] overflow-clip relative shrink-0 w-[390px]" data-node-id="389:12236" data-name="Frame">
        <div className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[0] left-[24px] text-[#202d25] text-[25px] top-[24px] w-[342px]" data-node-id="389:12237">
          <p className="leading-[1.45] mb-0">조금씩 자라는 변화를</p>
          <p className="leading-[1.45]">차곡차곡 남겨요</p>
        </div>
        <div className="absolute content-stretch flex gap-[8px] h-[51px] items-center left-[24px] overflow-clip top-[116px] w-[342px]" data-node-id="649:1817" data-name="Wells / Journal / Day Tabs">
          <WellsJournalDayTab className="bg-[#e7f6eb] h-[51px] relative rounded-[var(--radius-20,20px)] shrink-0 w-[62px]" label="1일차" />
          <WellsJournalDayTab className="bg-[#e7f6eb] h-[51px] relative rounded-[var(--radius-20,20px)] shrink-0 w-[62px]" />
          <WellsJournalDayTab className="bg-[#239447] h-[51px] relative rounded-[var(--radius-20,20px)] shrink-0 w-[62px]" label="3일차" state="Selected" />
          <WellsJournalDayTab className="bg-[#e7f6eb] h-[51px] relative rounded-[var(--radius-20,20px)] shrink-0 w-[62px]" label="4일차" />
          <WellsJournalDayTab className="bg-[#e7f6eb] h-[51px] relative rounded-[var(--radius-20,20px)] shrink-0 w-[62px]" label="5일차" />
        </div>
        <div className="absolute bg-white h-[274.04px] left-[24px] overflow-clip rounded-[20px] top-[187px] w-[342px]" data-node-id="389:12248" data-name="Frame">
          <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[1.45] left-1/2 text-[#202d25] text-[17px] text-center top-[18px] whitespace-nowrap" data-node-id="389:12249">
            체험 3일차 · 새잎이 보였어요
          </p>
          <div className="-translate-x-1/2 absolute flex h-[159.04px] items-center justify-center left-1/2 top-[51px] w-[140px]" data-node-id="389:12250">
            <div className="-scale-y-100 flex-none rotate-180">
              <div className="h-[159.04px] relative w-[140px]" data-name="기존 웰스 채소 이미지">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute h-full left-[-34.56%] max-w-none top-0 w-[176.77%]" src={img} />
                </div>
              </div>
            </div>
          </div>
          <div className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[0] left-[calc(50%+0.5px)] text-[#59665d] text-[13px] text-center top-[218.04px] whitespace-nowrap" data-node-id="389:12251">
            <p className="leading-[1.45] mb-0">어제보다 잎이 조금 더 펼쳐졌어요.</p>
            <p className="leading-[1.45]">작은 변화를 관찰하고 기록해 보세요.</p>
          </div>
        </div>
        <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[1.45] left-[24px] text-[#202d25] text-[18px] top-[481.04px] w-[342px]" data-node-id="389:12252">
          오늘의 기록
        </p>
        <WellsJournalCareSummary className="[word-break:break-word] absolute bg-white border border-[#e2eae2] border-solid content-stretch flex flex-col gap-[6px] items-start leading-[1.45] left-[24px] overflow-clip p-[18px] rounded-[20px] top-[527.04px] w-[342px]" />
        <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[10px] items-start left-[24px] rounded-[20px] top-[633.04px] w-[342px]" data-node-id="531:1980" data-name="텍스트 입력 · 한 줄 일기">
          <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.45] relative shrink-0 text-[#202d25] text-[16px] w-[306px]" data-node-id="531:1981">
            한 줄 일기
          </p>
          <div className="bg-white border border-[#b8cdbd] border-solid content-stretch flex flex-col font-['Noto_Sans_KR:Regular'] font-normal gap-[10px] h-[110px] items-start overflow-clip p-[14px] relative rounded-[12px] shrink-0 w-[342px]" data-node-id="531:1982" data-name="Input / Textarea">
            <div className="leading-[0] relative shrink-0 text-[#202d25] text-[14px] w-[314px]" data-node-id="531:1983">
              <p className="leading-[1.45] mb-0">작은 잎이 보여서 신기했다.</p>
              <p className="leading-[1.45]">내일은 얼마나 자랄까?</p>
            </div>
            <p className="leading-[1.5] relative shrink-0 text-[#59665d] text-[11px] text-right w-[314px]" data-node-id="531:1984">
              29 / 200
            </p>
          </div>
        </div>
        <a className="absolute bg-[#14452b] content-stretch cursor-pointer flex h-[45px] items-center justify-center left-[24px] rounded-[24px] top-[796px] w-[342px]" data-node-id="394:2591" data-name="Frame">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.45] relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" data-node-id="I394:2591;519:2120">
            오늘의 일기 저장
          </p>
        </a>
        <a className="absolute bg-[#e7f6eb] content-stretch cursor-pointer flex h-[45px] items-center justify-center left-[24px] rounded-[24px] top-[866px] w-[342px]" data-node-id="394:2593" data-name="Frame">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.45] relative shrink-0 text-[#117539] text-[12px] text-center whitespace-nowrap" data-node-id="I394:2593;519:2124">
            나의 재배 기록 보기
          </p>
        </a>
      </div>
    </div>
  );
}

return Component;
})();
// 나의 재배 기록 (3) 사진 추가 전 [모바일] · Figma 389:12265
const S389_12265 = (() => {
type WellsJournalNotesProps = {
  className?: string;
  type?: "Card empty";
};

function WellsJournalNotes({ className, type = "Card empty" }: WellsJournalNotesProps) {
  return (
    <div className={className || "[word-break:break-word] content-stretch flex flex-col gap-[10px] items-start relative rounded-[20px] w-[342px]"} data-node-id="394:2616">
      <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.45] relative shrink-0 text-[#202d25] text-[16px] w-[306px]" data-node-id="394:2612">
        나의 한 줄 기록
      </p>
      <div className="bg-white border border-[#b8cdbd] border-solid content-stretch flex flex-col font-['Noto_Sans_KR:Regular'] font-normal gap-[10px] h-[120px] items-start overflow-clip p-[14px] relative rounded-[12px] shrink-0 text-[#59665d] w-[342px]" data-node-id="394:2613" data-name="Input / Textarea">
        <div className="leading-[0] relative shrink-0 text-[14px] w-[314px]" data-node-id="394:2614">
          <p className="leading-[1.45] mb-0">직접 키운 채소의 변화와</p>
          <p className="leading-[1.45]">수확한 순간을 적어주세요.</p>
        </div>
        <p className="leading-[1.5] relative shrink-0 text-[11px] text-right w-[314px]" data-node-id="394:2615">
          0 / 200
        </p>
      </div>
    </div>
  );
}

function Component() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-node-id="389:12265" data-name="나의 재배 기록 (3) 사진 추가 전 [모바일]">
      <div className="[word-break:break-word] font-['Noto_Sans_KR:Bold'] font-bold h-[100px] overflow-clip relative shrink-0 text-[#202d25] w-[390px]" data-node-id="485:2036">
        <button className="absolute block cursor-pointer leading-[0] left-[32px] text-[22px] text-left top-[31px] whitespace-nowrap" data-node-id="I485:2036;485:2022">
          <p className="leading-[1.5]">‹</p>
        </button>
        <p className="-translate-x-1/2 absolute leading-[1.5] left-[195px] text-[18px] text-center top-[35px] w-[342px]" data-node-id="I485:2036;485:2023">
          나의 재배 기록
        </p>
      </div>
      <div className="content-stretch flex flex-col gap-[20px] items-start overflow-clip p-[24px] relative shrink-0 w-[390px]" data-node-id="389:12269" data-name="Frame">
        <div className="[word-break:break-word] font-['Noto_Sans_KR:Bold'] font-bold leading-[0] relative shrink-0 text-[#202d25] text-[25px] w-[342px]" data-node-id="389:12270">
          <p className="leading-[1.45] mb-0">첫 재배의 경험을</p>
          <p className="leading-[1.45]">나만의 기록으로</p>
        </div>
        <div className="[word-break:break-word] bg-[#e7f6eb] content-stretch flex flex-col gap-[8px] items-start overflow-clip p-[18px] relative rounded-[20px] shrink-0 w-[342px]" data-node-id="394:2599" data-name="Frame">
          <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.45] relative shrink-0 text-[#117539] text-[18px] w-[306px]" data-node-id="I394:2599;394:2596">
            가상 재배 체험 완료
          </p>
          <div className="font-['Noto_Sans_KR:Regular'] font-normal leading-[0] relative shrink-0 text-[#59665d] text-[13px] w-[306px]" data-node-id="I394:2599;394:2597">
            <p className="leading-[1.45] mb-0">모종 장착부터 수확까지의 과정을 살펴봤어요.</p>
            <p className="leading-[1.45]">이제 직접 키운 채소도 기록해 보세요.</p>
          </div>
        </div>
        <div className="[word-break:break-word] bg-white border border-[#c7dccb] border-solid content-stretch flex flex-col gap-[14px] items-start overflow-clip p-[24px] relative rounded-[20px] shrink-0 w-[342px]" data-node-id="389:12274" data-name="Frame">
          <p className="font-['Noto_Sans_KR:Regular'] font-normal leading-[1.45] relative shrink-0 text-[#117539] text-[40px] w-[294px]" data-node-id="389:12275">
            ＋
          </p>
          <a className="block cursor-pointer font-['Noto_Sans_KR:Bold'] font-bold leading-[0] relative shrink-0 text-[#202d25] text-[16px] w-[294px]" data-node-id="389:12276">
            <p className="leading-[1.45]">직접 키운 채소 사진 추가</p>
          </a>
          <p className="font-['Noto_Sans_KR:Regular'] font-normal leading-[1.45] relative shrink-0 text-[#59665d] text-[12px] w-[294px]" data-node-id="389:12277">
            사진을 선택해 나의 재배 기록에 남겨요.
          </p>
        </div>
        <div className="content-stretch flex flex-col gap-[10px] items-start relative rounded-[20px] shrink-0 w-[342px]" data-node-id="394:2607" data-name="입력 필드 · 채소 이름">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Bold'] font-bold leading-[1.45] relative shrink-0 text-[#202d25] text-[16px] w-[306px]" data-node-id="I394:2607;394:2603">
            채소 이름
          </p>
          <div className="bg-[#f3f5f4] border border-[#b8cdbd] border-solid content-stretch flex flex-col h-[48px] items-start overflow-clip p-[14px] relative rounded-[12px] shrink-0 w-[342px]" data-node-id="I394:2607;394:2604" data-name="Input / 입력됨">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.45] relative shrink-0 text-[#202d25] text-[14px] w-[314px]" data-node-id="I394:2607;394:2605">
              상추
            </p>
          </div>
        </div>
        <WellsJournalNotes className="[word-break:break-word] content-stretch cursor-pointer flex flex-col gap-[10px] items-start relative rounded-[20px] shrink-0 w-[342px]" />
        <a className="bg-[#14452b] content-stretch cursor-pointer flex h-[45px] items-center justify-center relative rounded-[24px] shrink-0 w-[342px]" data-node-id="394:2625" data-name="Frame">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.45] relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" data-node-id="I394:2625;519:2120">
            재배 기록 저장
          </p>
        </a>
        <a className="bg-[#e7f6eb] content-stretch cursor-pointer flex h-[45px] items-center justify-center relative rounded-[24px] shrink-0 w-[342px]" data-node-id="394:2630" data-name="Frame">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.45] relative shrink-0 text-[#117539] text-[12px] text-center whitespace-nowrap" data-node-id="I394:2630;519:2124">
            기록 공유하기
          </p>
        </a>
      </div>
    </div>
  );
}

return Component;
})();
// 나의 재배 기록 (4) 사진 첨부 후 [모바일] · Figma 389:12291
const S389_12291 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const img = `${assetPathPrefix}/0817c4bef9ffc5c2.png`;

function Wells201X({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[201.409px]"} data-node-id="394:2300" data-name="Wells / 이미지 · 팜이 / 상추 · 201x201">
      <div className="absolute left-0 size-[201.409px] top-0" data-node-id="394:2299" data-name="상추">
        <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={img} />
      </div>
    </div>
  );
}

function Component() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-node-id="389:12291" data-name="나의 재배 기록 (4) 사진 첨부 후 [모바일]">
      <div className="[word-break:break-word] font-['Noto_Sans_KR:Bold'] font-bold h-[100px] overflow-clip relative shrink-0 text-[#202d25] w-[390px]" data-node-id="485:2040">
        <button className="absolute block cursor-pointer leading-[0] left-[32px] text-[22px] text-left top-[31px] whitespace-nowrap" data-node-id="I485:2040;485:2022">
          <p className="leading-[1.5]">‹</p>
        </button>
        <p className="-translate-x-1/2 absolute leading-[1.5] left-[195px] text-[18px] text-center top-[35px] w-[342px]" data-node-id="I485:2040;485:2023">
          나의 재배 기록
        </p>
      </div>
      <div className="h-[896px] overflow-clip relative shrink-0 w-[390px]" data-node-id="389:12295" data-name="Frame">
        <div className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[0] left-[24px] text-[#202d25] text-[25px] top-[24px] w-[342px]" data-node-id="389:12296">
          <p className="leading-[1.45] mb-0">첫 재배의 경험을</p>
          <p className="leading-[1.45]">나만의 기록으로</p>
        </div>
        <div className="[word-break:break-word] absolute bg-[#e7f6eb] content-stretch flex flex-col gap-[8px] items-start left-[24px] overflow-clip p-[18px] rounded-[20px] top-[116px] w-[342px]" data-node-id="394:2632" data-name="Frame">
          <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.45] relative shrink-0 text-[#117539] text-[18px] w-[306px]" data-node-id="I394:2632;394:2596">
            가상 재배 체험 완료
          </p>
          <div className="font-['Noto_Sans_KR:Regular'] font-normal leading-[0] relative shrink-0 text-[#59665d] text-[13px] w-[306px]" data-node-id="I394:2632;394:2597">
            <p className="leading-[1.45] mb-0">모종 장착부터 수확까지의 과정을 살펴봤어요.</p>
            <p className="leading-[1.45]">이제 직접 키운 채소도 기록해 보세요.</p>
          </div>
        </div>
        <div className="absolute bg-white border border-[#c7dccb] border-solid h-[224px] left-[24px] overflow-clip rounded-[20px] top-[244px] w-[342px]" data-node-id="394:2638" data-name="사진 미리보기 · 첨부 완료" />
        <div className="absolute content-stretch flex flex-col gap-[10px] items-start left-[24px] rounded-[20px] top-[488px] w-[342px]" data-node-id="394:2640" data-name="입력 필드 · 채소 이름">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Bold'] font-bold leading-[1.45] relative shrink-0 text-[#202d25] text-[16px] w-[306px]" data-node-id="I394:2640;394:2603">
            채소 이름
          </p>
          <div className="bg-[#f3f5f4] border border-[#b8cdbd] border-solid content-stretch flex flex-col h-[48px] items-start overflow-clip p-[14px] relative rounded-[12px] shrink-0 w-[342px]" data-node-id="I394:2640;394:2604" data-name="Input / 입력됨">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.45] relative shrink-0 text-[#202d25] text-[14px] w-[314px]" data-node-id="I394:2640;394:2605">
              상추
            </p>
          </div>
        </div>
        <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[10px] items-start left-[24px] rounded-[20px] top-[589px] w-[342px]" data-node-id="394:2650" data-name="텍스트 입력 · 나의 한 줄 기록">
          <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.45] relative shrink-0 text-[#202d25] text-[16px] w-[306px]" data-node-id="I394:2650;394:2645">
            나의 한 줄 기록
          </p>
          <div className="bg-white border border-[#b8cdbd] border-solid content-stretch flex flex-col font-['Noto_Sans_KR:Regular'] font-normal gap-[10px] h-[120px] items-start overflow-clip p-[14px] relative rounded-[12px] shrink-0 w-[342px]" data-node-id="I394:2650;394:2646" data-name="Input / Textarea">
            <div className="leading-[0] relative shrink-0 text-[#202d25] text-[14px] w-[314px]" data-node-id="I394:2650;394:2647">
              <p className="leading-[1.45] mb-0">처음으로 키운 상추를 수확했다.</p>
              <p className="leading-[1.45]">샐러드로 먹으니 더 뿌듯하다.</p>
            </div>
            <p className="leading-[1.5] relative shrink-0 text-[#59665d] text-[11px] text-right w-[314px]" data-node-id="I394:2650;394:2648">
              39 / 200
            </p>
          </div>
        </div>
        <a className="absolute bg-[#14452b] content-stretch cursor-pointer flex h-[45px] items-center justify-center left-[24px] rounded-[24px] top-[762px] w-[342px]" data-node-id="394:2655" data-name="Frame">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.45] relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" data-node-id="I394:2655;519:2120">
            재배 기록 저장
          </p>
        </a>
        <a className="absolute bg-[#e7f6eb] content-stretch cursor-pointer flex h-[45px] items-center justify-center left-[24px] rounded-[24px] top-[827px] w-[342px]" data-node-id="394:2657" data-name="Frame">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.45] relative shrink-0 text-[#117539] text-[12px] text-center whitespace-nowrap" data-node-id="I394:2657;519:2124">
            기록 공유하기
          </p>
        </a>
        <Wells201X className="absolute left-[94px] size-[201.409px] top-[255px]" />
      </div>
    </div>
  );
}

return Component;
})();
// 나의 재배 기록 (5) 저장 완료 [모바일] · Figma 468:1816
const S468_1816 = (() => {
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
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="468:1816" data-name="나의 재배 기록 (5) 저장 완료 [모바일]">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Medium'] font-medium leading-[24px] left-[195px] text-[#202d25] text-[17px] text-center top-[35px] tracking-[-1%] w-[342px]" data-node-id="468:1817">
        재배 기록 저장 완료
      </p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[38px] left-[195px] text-[#202d25] text-[28px] text-center top-[317px] tracking-[-1%] w-[342px]" data-node-id="468:1818">
        재배 기록을 남겼어요!
      </p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[20px] left-[195px] text-[#59665d] text-[14px] text-center top-[373px] tracking-[-1%] w-[318px]" data-node-id="468:1819">
        나의 재배 기록에서 언제든 다시 볼 수 있어요.
      </p>
      <a className="absolute bg-[#14452b] content-stretch cursor-pointer flex h-[44px] items-center justify-center left-[24px] rounded-[9999px] top-[536px] w-[330px]" data-node-id="468:1820" data-name="Wells / 공통 버튼">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[20px] relative shrink-0 text-[15px] text-[color:var(--neutral-pure-white,white)] text-left tracking-[-1%] whitespace-nowrap" data-node-id="I468:1820;519:2122">
          재배 기록 보기
        </p>
      </a>
      <a className="absolute bg-[#e7f6eb] content-stretch cursor-pointer flex h-[52px] items-center justify-center left-[24px] rounded-[9999px] top-[596px] w-[330px]" data-node-id="468:1821" data-name="Wells / Button / Product">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[24px] relative shrink-0 text-[#14452b] text-[17px] text-left tracking-[-1%] whitespace-nowrap" data-node-id="I468:1821;519:2124">
          성장 일지로 돌아가기
        </p>
      </a>
      <Wells158X className="absolute left-[116px] size-[158px] top-[131px]" />
    </div>
  );
}

return Component;
})();
// 나의재배 기록 (6) 공유 [모바일] · Figma 468:1827
const S468_1827 = (() => {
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
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="468:1827" data-name="나의재배 기록 (6) 공유 [모바일]">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Medium'] font-medium leading-[24px] left-[195px] text-[#202d25] text-[17px] text-center top-[35px] tracking-[-1%] w-[342px]" data-node-id="468:1828">
        재배 기록 공유
      </p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[38px] left-[195px] text-[#202d25] text-[28px] text-center top-[317px] tracking-[-1%] w-[342px]" data-node-id="468:1829">
        기록을 공유할 수 있어요!
      </p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[20px] left-[195px] text-[#59665d] text-[14px] text-center top-[373px] tracking-[-1%] w-[318px]" data-node-id="468:1830">
        공유 링크를 복사하거나 기록으로 돌아갈 수 있어요. (체험 화면)
      </p>
      <a className="absolute bg-[#14452b] content-stretch cursor-pointer flex h-[44px] items-center justify-center left-[24px] rounded-[9999px] top-[536px] w-[330px]" data-node-id="468:1831" data-name="Wells / 공통 버튼">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[20px] relative shrink-0 text-[15px] text-[color:var(--neutral-pure-white,white)] text-left tracking-[-1%] whitespace-nowrap" data-node-id="I468:1831;519:2122">
          링크 복사하기
        </p>
      </a>
      <a className="absolute bg-[#e7f6eb] content-stretch cursor-pointer flex h-[52px] items-center justify-center left-[24px] rounded-[9999px] top-[596px] w-[330px]" data-node-id="468:1832" data-name="Wells / Button / Product">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[24px] relative shrink-0 text-[#14452b] text-[17px] text-left tracking-[-1%] whitespace-nowrap" data-node-id="I468:1832;519:2124">
          기록으로 돌아가기
        </p>
      </a>
      <Wells158X className="absolute left-[116px] size-[158px] top-[131px]" />
    </div>
  );
}

return Component;
})();
// 나의재배 기록 (7) 공유 링크 복사 완료 [모바일] · Figma 481:1940
const S481_1940 = (() => {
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
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="481:1940" data-name="나의재배 기록 (7) 공유 링크 복사 완료 [모바일]">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Medium'] font-medium leading-[24px] left-[195px] text-[#202d25] text-[17px] text-center top-[35px] tracking-[-1%] w-[342px]" data-node-id="481:1941">
        재배 기록 공유
      </p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[38px] left-[195px] text-[#202d25] text-[28px] text-center top-[317px] tracking-[-1%] w-[342px]" data-node-id="481:1942">
        공유 링크를 복사했어요!
      </p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[20px] left-[195px] text-[#59665d] text-[14px] text-center top-[373px] tracking-[-1%] w-[318px]" data-node-id="481:1943">
        프로토타입 체험 화면이에요.
      </p>
      <a className="absolute bg-[#14452b] content-stretch cursor-pointer flex h-[44px] items-center justify-center left-[24px] rounded-[9999px] top-[536px] w-[330px]" data-node-id="481:1944" data-name="Wells / 공통 버튼">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[20px] relative shrink-0 text-[15px] text-[color:var(--neutral-pure-white,white)] text-left tracking-[-1%] whitespace-nowrap" data-node-id="I481:1944;519:2122">
          재배 기록 보기
        </p>
      </a>
      <a className="absolute bg-[#e7f6eb] content-stretch cursor-pointer flex h-[52px] items-center justify-center left-[24px] rounded-[9999px] top-[596px] w-[330px]" data-node-id="481:1945" data-name="Wells / Button / Product">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[24px] relative shrink-0 text-[#14452b] text-[17px] text-left tracking-[-1%] whitespace-nowrap" data-node-id="I481:1945;519:2124">
          기록으로 돌아가기
        </p>
      </a>
      <Wells158X className="absolute left-[116px] size-[158px] top-[131px]" />
    </div>
  );
}

return Component;
})();
// 나의재배 기록 (8) 및 수확 도감 [모바일] · Figma 389:11768
const S389_11768 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const img4Kg48D86366Df3B4E698F14B0E44D22A0B91 = `${assetPathPrefix}/a2327768d3126558.png`;
const img1 = `${assetPathPrefix}/30815e477a9e1247.png`;
const img = `${assetPathPrefix}/58af80ac89365c64.svg`;
const img2 = `${assetPathPrefix}/d80495182af7ccc8.svg`;

function WellsJournalCurrentCropPhoto({ className }: { className?: string }) {
  return (
    <div className={className || "h-[149px] relative w-[125px]"} data-node-id="503:1957" data-name="Wells / Journal / Current Crop Photo">
      <div className="absolute left-0 size-[125px] top-[12px]" data-node-id="503:1958" data-name="Wells / 이미지 · 팜이 / 채소 사진 · 110x110">
        <div className="absolute left-0 size-[125px] top-0" data-node-id="I503:1958;394:2332" data-name="국내산-청경채-특-4kg_48d86366-df3b-4e69-8f14-b0e44d22a0b9 1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img4Kg48D86366Df3B4E698F14B0E44D22A0B91} />
        </div>
      </div>
    </div>
  );
}

function Component() {
  return (
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="389:11768" data-name="나의재배 기록 (8) 및 수확 도감 [모바일]">
      <div className="[word-break:break-word] absolute content-stretch flex gap-[12px] items-center left-[24px] text-[#202d25] top-[28px] w-[342px]" data-node-id="650:1851" data-name="Wells / Navigation / Screen Header">
        <button className="block cursor-pointer font-['Noto_Sans_KR:Regular'] font-normal leading-[0] relative shrink-0 text-[22px] text-left whitespace-nowrap" data-node-id="I650:1851;394:2396">
          <p className="leading-[1.5]">‹</p>
        </button>
        <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] relative shrink-0 text-[18px] text-center w-[310px]" data-node-id="I650:1851;394:2397">
          재배기록 및 수확도감
        </p>
      </div>
      <div className="absolute content-stretch flex flex-col items-start left-[22px] top-[105px] w-[344px]" data-node-id="389:11771">
        <div className="content-stretch flex gap-[7px] h-[27px] items-center relative shrink-0 w-full" data-node-id="389:11772">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Noto_Sans_KR:Bold'] font-bold h-full leading-[1.5] min-w-px relative text-[#202d25] text-[18px]" data-node-id="389:11773">
            재배기록
          </p>
          <a className="bg-[#e7f6eb] content-stretch cursor-pointer flex h-[27px] items-start justify-center px-[12px] py-[4px] relative rounded-[24px] shrink-0 w-[110px]" data-node-id="389:11774" data-name="성장 일지 열기">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.45] relative shrink-0 text-[#14452b] text-[12px] text-left whitespace-pre" data-node-id="389:11775">{`성장 일지  ›`}</p>
          </a>
        </div>
        <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="389:11776">
          <WellsJournalCurrentCropPhoto className="h-[149px] relative shrink-0 w-[125px]" />
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="529:2688">
            <div className="bg-white content-stretch flex flex-col gap-[12px] items-start p-[20px] relative rounded-[24px] shrink-0 w-full" data-node-id="529:2689" data-name="현재 키우는 채소">
              <div className="content-stretch flex items-start justify-between relative shrink-0 w-[302px]" data-node-id="529:2690" data-name="재배 상태">
                <p className="[word-break:break-word] font-['Noto_Sans_KR:Bold'] font-bold leading-[1.45] relative shrink-0 text-[#117539] text-[21px] whitespace-nowrap" data-node-id="529:2691">
                  DAY 12
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex font-['Noto_Sans_KR:Bold'] font-bold items-start justify-between leading-[1.45] relative shrink-0 w-[302px] whitespace-nowrap" data-node-id="529:2692" data-name="채소명과 성장률">
                <p className="relative shrink-0 text-[#202d25] text-[18px]" data-node-id="529:2693">
                  싱싱한 청경채
                </p>
                <p className="relative shrink-0 text-[#117539] text-[16px]" data-node-id="529:2694">
                  68%
                </p>
              </div>
              <div className="bg-[#e0ecdc] h-[8px] overflow-clip relative rounded-[4px] shrink-0 w-[302px]" data-node-id="529:2695" data-name="성장 진행률 68%">
                <div className="absolute bg-[#239447] h-[8px] left-0 rounded-[4px] top-0 w-[205.36px]" data-node-id="529:2696" data-name="Rectangle" />
              </div>
              <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[12px] whitespace-nowrap" data-node-id="529:2697">
                성장 진행률 68% · 새잎이 자라는 중이에요.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[30px] items-end left-[22px] top-[460px] w-[344.01px]" data-node-id="389:11788">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[7px] items-start leading-[1.5] relative shrink-0 w-full" data-node-id="529:2704">
          <p className="font-['Noto_Sans_KR:Bold'] font-bold relative shrink-0 text-[#202d25] text-[18px] w-full" data-node-id="529:2705">
            나의 수확도감
          </p>
          <p className="font-['Noto_Sans_KR:Regular'] font-normal relative shrink-0 text-[#59665d] text-[13px] w-full" data-node-id="529:2706">
            새로운 수확을 기다려요.
          </p>
        </div>
        <div className="h-[221px] relative shrink-0 w-full" data-node-id="389:11792">
          <div className="absolute content-stretch flex gap-[8.826px] h-[123px] items-start left-0 right-0 top-0" data-node-id="529:2753" data-name="수확한 채소 스티커">
            <div className="content-stretch flex flex-col gap-[4.413px] h-[123px] items-center p-[8.826px] relative rounded-[12px] shrink-0 w-[109px]" data-node-id="529:2754" data-name="바질 수집 카드">
              <div className="absolute left-[28px] size-[53px] top-[29px]" data-node-id="529:2755" data-name="채소 원형 배경">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={img} />
              </div>
              <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Medium'] font-medium leading-[1.4] left-[11px] text-[#59665d] text-[12px] top-[9px] whitespace-nowrap" data-node-id="529:2756">
                01
              </p>
              <div className="absolute h-[62px] left-[25px] overflow-clip top-[22px] w-[58px]" data-node-id="529:2757" data-name="바질 사진">
                <div className="absolute h-[62px] left-[1.72px] top-0 w-[54.56px]" data-node-id="529:2758" data-name="Wells / Asset / 바질 · 수확 이미지" />
              </div>
              <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[1.4] left-[41.5px] text-[#59665d] text-[13.239px] top-[88px] whitespace-nowrap" data-node-id="529:2759">
                바질
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[4.413px] h-[123px] items-center p-[8.826px] relative rounded-[12px] shrink-0 w-[108px]" data-node-id="529:2760" data-name="바질 수집 카드">
              <div className="absolute left-[27.5px] size-[53px] top-[29px]" data-node-id="529:2761" data-name="채소 원형 배경">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={img} />
              </div>
              <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Medium'] font-medium leading-[1.4] left-[11px] text-[#59665d] text-[12px] top-[9px] whitespace-nowrap" data-node-id="529:2762">
                02
              </p>
              <div className="absolute content-stretch flex flex-col gap-[4px] items-center left-[25px] top-[21.83px]" data-node-id="529:2763">
                <div className="h-[63px] overflow-clip relative shrink-0 w-[59px]" data-node-id="529:2764" data-name="양상추 사진">
                  <div className="absolute h-[60.063px] left-0 top-[1.47px] w-[59px]" data-node-id="529:2765" data-name="Wells / 이미지 · 팜이 / 상추 이미지 · 111x113">
                    <div className="absolute h-[60.063px] left-0 top-0 w-[59px]" data-node-id="I529:2765;394:762" data-name="상추 이미지">
                      <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={img1} />
                    </div>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Noto_Sans_KR:Bold'] font-bold leading-[1.4] relative shrink-0 text-[#59665d] text-[13.239px] whitespace-nowrap" data-node-id="529:2766">
                  양상추
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[4.413px] h-[123px] items-center p-[8.826px] relative rounded-[12px] shrink-0 w-[109px]" data-node-id="529:2767" data-name="바질 수집 카드">
              <div className="absolute left-[28px] size-[53px] top-[29px]" data-node-id="529:2768" data-name="채소 원형 배경">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={img} />
              </div>
              <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Medium'] font-medium leading-[1.4] left-[11px] text-[#59665d] text-[12px] top-[9px] whitespace-nowrap" data-node-id="529:2769">
                03
              </p>
              <div className="absolute content-stretch flex flex-col gap-[4px] items-center left-[25px] top-[21.83px]" data-node-id="529:2770">
                <div className="h-[64px] overflow-clip relative shrink-0 w-[54px]" data-node-id="529:2771" data-name="청경채 사진">
                  <div className="absolute left-0 size-[54px] top-[5px]" data-node-id="529:2772" data-name="Wells / 이미지 · 팜이 / 채소 사진 · 110x110">
                    <div className="absolute left-0 size-[54px] top-0" data-node-id="I529:2772;394:2332" data-name="국내산-청경채-특-4kg_48d86366-df3b-4e69-8f14-b0e44d22a0b9 1">
                      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img4Kg48D86366Df3B4E698F14B0E44D22A0B91} />
                    </div>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Noto_Sans_KR:Bold'] font-bold leading-[1.4] relative shrink-0 text-[#59665d] text-[13.239px] whitespace-nowrap" data-node-id="529:2773">
                  청경채
                </p>
              </div>
            </div>
          </div>
          <div className="[word-break:break-word] absolute content-stretch flex gap-[8.826px] h-[86px] items-start leading-[1.4] left-0 opacity-80 right-0 text-[#59665d] top-[135px] whitespace-nowrap" data-node-id="529:2796" data-name="다음 수집 페이지">
            <div className="bg-white border border-[var(--color,#a7c8af)] border-dashed content-stretch flex flex-col gap-[2.206px] h-[86px] items-center p-[8.826px] relative rounded-[12px] shrink-0 w-[109px]" data-node-id="529:2797" data-name="미수집 슬롯 4">
              <p className="absolute font-['Noto_Sans_KR:Bold'] font-bold left-[46px] text-[25.374px] top-[13.93px]" data-node-id="529:2798">
                ?
              </p>
              <p className="absolute font-['Noto_Sans_KR:Regular'] font-normal left-[21.5px] text-[8.826px] top-[52.14px]" data-node-id="529:2799">
                어떤 친구일까요?
              </p>
            </div>
            <div className="bg-white border border-[var(--color,#a7c8af)] border-dashed content-stretch flex flex-col gap-[2.206px] h-[86px] items-center p-[8.826px] relative rounded-[12px] shrink-0 w-[108px]" data-node-id="529:2800" data-name="미수집 슬롯 5">
              <p className="absolute font-['Noto_Sans_KR:Bold'] font-bold left-[46px] text-[25.374px] top-[13.93px]" data-node-id="529:2801">
                ?
              </p>
              <p className="absolute font-['Noto_Sans_KR:Regular'] font-normal left-[21.5px] text-[8.826px] top-[52.14px]" data-node-id="529:2802">
                어떤 친구일까요?
              </p>
            </div>
            <div className="bg-white border border-[var(--color,#a7c8af)] border-dashed content-stretch flex flex-col gap-[2.206px] h-[86px] items-center p-[8.826px] relative rounded-[12px] shrink-0 w-[109px]" data-node-id="529:2803" data-name="미수집 슬롯 6">
              <p className="absolute font-['Noto_Sans_KR:Bold'] font-bold left-[46px] text-[25.374px] top-[13.93px]" data-node-id="529:2804">
                ?
              </p>
              <p className="absolute font-['Noto_Sans_KR:Regular'] font-normal left-[21.5px] text-[8.826px] top-[52.14px]" data-node-id="529:2805">
                어떤 친구일까요?
              </p>
            </div>
          </div>
        </div>
        <a className="absolute content-stretch cursor-pointer flex gap-[8px] items-center justify-end left-[281.94px] opacity-80 top-[62px]" data-node-id="389:11821">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.45] relative shrink-0 text-[#59665d] text-[11px] text-left tracking-[-1%] whitespace-nowrap" data-node-id="389:11822">
            전체 이력
          </p>
          <div className="h-[6.656px] relative shrink-0 w-[3.072px]" data-node-id="389:11823" data-name="›">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={img2} />
          </div>
        </a>
      </div>
    </div>
  );
}

return Component;
})();
// (09) 전체 재배 이력 [모바일] · Figma 389:11961
const S389_11961 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const img4Kg48D86366Df3B4E698F14B0E44D22A0B91 = `${assetPathPrefix}/a2327768d3126558.png`;
const img = `${assetPathPrefix}/30815e477a9e1247.png`;
const imgEllipse = `${assetPathPrefix}/3b9bbd2d2263d240.svg`;
const imgPlant = `${assetPathPrefix}/aae557f6b1053178.svg`;

type WellsJournalHistoryCropThumbnailProps = {
  className?: string;
  plant?: "청경채" | "양상추" | "바질";
};

function WellsJournalHistoryCropThumbnail({ className, plant = "청경채" }: WellsJournalHistoryCropThumbnailProps) {
  const is = plant === "양상추";
  const is1 = plant === "바질";
  return (
    <div className={className || "h-[54px] relative w-[56px]"} id={is1 ? "node-503_1995" : is ? "node-503_1991" : "node-503_1987"}>
      {["청경채", "양상추"].includes(plant) && (
        <div className="absolute left-[3px] size-[50px] top-[7px]" id={is ? "node-503_1992" : "node-503_1988"} data-name="Ellipse">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse} />
        </div>
      )}
      {plant === "청경채" && (
        <div className="absolute left-[4px] size-[48px] top-[3px]" data-node-id="503:1989" data-name="Wells / 이미지 · 팜이 / 채소 사진 · 110x110">
          <div className="absolute left-0 size-[48px] top-0" data-node-id="I503:1989;394:2332" data-name="국내산-청경채-특-4kg_48d86366-df3b-4e69-8f14-b0e44d22a0b9 1">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img4Kg48D86366Df3B4E698F14B0E44D22A0B91} />
          </div>
        </div>
      )}
      {is && (
        <div className="absolute h-[48.865px] left-[4px] top-[2.57px] w-[48px]" data-node-id="503:1993" data-name="Wells / 이미지 · 팜이 / 상추 이미지 · 111x113">
          <div className="absolute h-[48.865px] left-0 top-0 w-[48px]" data-node-id="I503:1993;394:762" data-name="상추 이미지">
            <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={img} />
          </div>
        </div>
      )}
      {is1 && (
        <div className="absolute inset-[0_0_-5.56%_0]">
          <img alt="" className="block max-w-none size-full" src={imgPlant} />
        </div>
      )}
    </div>
  );
}

function Component() {
  return (
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="389:11961" data-name="(09) 전체 재배 이력 [모바일]">
      <div className="absolute content-stretch flex flex-col gap-[16px] items-start left-[24px] top-[96px] w-[342px]" data-node-id="389:11962" data-name="콘텐츠">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start leading-[1.5] relative shrink-0 w-[342px]" data-node-id="389:11963" data-name="이력 소개">
          <p className="font-['Noto_Sans_KR:Bold'] font-bold min-w-full relative shrink-0 text-[#202d25] text-[23px] w-[min-content]" data-node-id="389:11964">
            차곡차곡 쌓이는 나의 재배기록
          </p>
          <p className="font-['Noto_Sans_KR:Regular'] font-normal relative shrink-0 text-[#59665d] text-[12px] whitespace-nowrap" data-node-id="389:11965">
            모종 장착부터 수확까지 함께한 시간을 모았어요.
          </p>
        </div>
        <div className="[word-break:break-word] bg-[#e7f6eb] content-stretch flex font-['Noto_Sans_KR:Bold'] font-bold items-start justify-between leading-[1.5] p-[16px] relative rounded-[16px] shrink-0 text-[#117539] text-[12px] w-[342px] whitespace-pre" data-node-id="529:2812" data-name="재배 요약">
          <p className="relative shrink-0" data-node-id="529:2813">{`누적 재배  4회`}</p>
          <p className="relative shrink-0" data-node-id="529:2814">{`수확한 채소  3종`}</p>
        </div>
        <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-[342px]" data-node-id="389:11969" data-name="이력 필터">
          <div className="bg-[#239447] content-stretch flex items-start justify-center p-[9px] relative rounded-[20px] shrink-0 w-[108.66px]" data-node-id="389:11970" data-name="전체 4">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[12px] text-white whitespace-nowrap" data-node-id="389:11971">
              전체 4
            </p>
          </div>
          <div className="bg-white content-stretch flex items-start justify-center p-[9px] relative rounded-[20px] shrink-0 w-[108.66px]" data-node-id="389:11972" data-name="재배 중 1">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[#59665d] text-[12px] whitespace-nowrap" data-node-id="389:11973">
              재배 중 1
            </p>
          </div>
          <div className="bg-white content-stretch flex items-start justify-center p-[9px] relative rounded-[20px] shrink-0 w-[108.66px]" data-node-id="529:2819" data-name="수확 완료 3">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[#59665d] text-[12px] whitespace-nowrap" data-node-id="529:2820">
              수확 완료 3
            </p>
          </div>
        </div>
        <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[1.5] py-[6px] relative shrink-0 text-[12px] w-[342px] whitespace-nowrap" data-node-id="389:11976" data-name="2026년">
          <p className="font-['Noto_Sans_KR:Regular'] font-normal relative shrink-0 text-[#202d25]" data-node-id="389:11977">
            2026년
          </p>
          <p className="font-['Noto_Sans_KR:Medium'] font-medium relative shrink-0 text-[#117539]" data-node-id="389:11978">
            최신순
          </p>
        </div>
        <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[342px]" data-node-id="389:11979" data-name="재배 이력 목록">
          <div className="bg-white content-stretch flex gap-[12px] items-center p-[14px] relative rounded-[18px] shrink-0 w-[342px]" data-node-id="389:11980" data-name="싱싱한 청경채 이력">
            <WellsJournalHistoryCropThumbnail className="h-[54px] relative shrink-0 w-[56px]" />
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-[224px] whitespace-nowrap" data-node-id="389:11984" data-name="이력 정보">
              <p className="font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[#117539] text-[11px]" data-node-id="389:11985">
                재배 중
              </p>
              <a className="block cursor-pointer font-['Noto_Sans_KR:Bold'] font-bold leading-[0] relative shrink-0 text-[#202d25] text-[14px]" data-node-id="389:11986">
                <p className="leading-[1.5]">싱싱한 청경채</p>
              </a>
              <p className="font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[12px]" data-node-id="389:11987">
                10.20 심기 · DAY 12
              </p>
              <p className="font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[12px]" data-node-id="389:11988">
                새잎이 자라는 중이에요
              </p>
            </div>
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[16px] whitespace-nowrap" data-node-id="389:11989">
              ›
            </p>
          </div>
          <div className="bg-white content-stretch flex gap-[12px] items-center p-[14px] relative rounded-[18px] shrink-0 w-[342px]" data-node-id="389:11990" data-name="청경채 이력">
            <WellsJournalHistoryCropThumbnail className="h-[54px] relative shrink-0 w-[56px]" />
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-[224px] whitespace-nowrap" data-node-id="389:11994" data-name="이력 정보">
              <p className="font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[#117539] text-[11px]" data-node-id="389:11995">
                수확 완료
              </p>
              <a className="block cursor-pointer font-['Noto_Sans_KR:Bold'] font-bold leading-[0] relative shrink-0 text-[#202d25] text-[14px]" data-node-id="389:11996">
                <p className="leading-[1.5]">청경채</p>
              </a>
              <p className="font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[12px]" data-node-id="389:11997">
                09.01 — 10.02
              </p>
              <p className="font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[12px]" data-node-id="389:11998">
                32일 동안 함께 자랐어요
              </p>
            </div>
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[16px] whitespace-nowrap" data-node-id="389:11999">
              ›
            </p>
          </div>
          <div className="bg-white content-stretch flex gap-[12px] items-center p-[14px] relative rounded-[18px] shrink-0 w-[342px]" data-node-id="389:12000" data-name="양상추 이력">
            <WellsJournalHistoryCropThumbnail className="h-[54px] relative shrink-0 w-[56px]" plant="양상추" />
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-[224px] whitespace-nowrap" data-node-id="389:12004" data-name="이력 정보">
              <p className="font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[#117539] text-[11px]" data-node-id="389:12005">
                수확 완료
              </p>
              <a className="block cursor-pointer font-['Noto_Sans_KR:Bold'] font-bold leading-[0] relative shrink-0 text-[#202d25] text-[14px]" data-node-id="389:12006">
                <p className="leading-[1.5]">양상추</p>
              </a>
              <p className="font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[12px]" data-node-id="389:12007">
                08.20 — 09.18
              </p>
              <p className="font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[12px]" data-node-id="389:12008">
                30일 동안 함께 자랐어요
              </p>
            </div>
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[16px] whitespace-nowrap" data-node-id="389:12009">
              ›
            </p>
          </div>
          <div className="bg-white content-stretch flex gap-[12px] items-center p-[14px] relative rounded-[18px] shrink-0 w-[342px]" data-node-id="389:12010" data-name="바질 이력">
            <WellsJournalHistoryCropThumbnail className="h-[54px] relative shrink-0 w-[56px]" plant="바질" />
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start leading-[1.5] relative shrink-0 w-[224px] whitespace-nowrap" data-node-id="389:12014" data-name="이력 정보">
              <p className="font-['Noto_Sans_KR:Medium'] font-medium relative shrink-0 text-[#117539] text-[11px]" data-node-id="389:12015">
                수확 완료
              </p>
              <p className="font-['Noto_Sans_KR:Bold'] font-bold relative shrink-0 text-[#202d25] text-[14px]" data-node-id="389:12016">
                바질
              </p>
              <p className="font-['Noto_Sans_KR:Regular'] font-normal relative shrink-0 text-[#59665d] text-[12px]" data-node-id="389:12017">
                07.26 — 08.24
              </p>
              <p className="font-['Noto_Sans_KR:Regular'] font-normal relative shrink-0 text-[#59665d] text-[12px]" data-node-id="389:12018">
                30일 동안 함께 자랐어요
              </p>
            </div>
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[16px] whitespace-nowrap" data-node-id="389:12019">
              ›
            </p>
          </div>
        </div>
      </div>
      <div className="[word-break:break-word] absolute content-stretch flex gap-[12px] items-center left-[24px] text-[#202d25] top-[28px] w-[342px]" data-node-id="650:1855" data-name="Wells / Navigation / Screen Header">
        <button className="block cursor-pointer font-['Noto_Sans_KR:Regular'] font-normal leading-[0] relative shrink-0 text-[22px] text-left whitespace-nowrap" data-node-id="I650:1855;394:2396">
          <p className="leading-[1.5]">‹</p>
        </button>
        <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] relative shrink-0 text-[18px] text-center w-[310px]" data-node-id="I650:1855;394:2397">
          재배기록 및 수확도감
        </p>
      </div>
    </div>
  );
}

return Component;
})();
// 나의 재배 기록 (10) 상세 [모바일] · Figma 469:1840
const S469_1840 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const img = `${assetPathPrefix}/01d2bcf7f5b0efd5.png`;

function Wells218X({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[218px]"} data-node-id="394:2284" data-name="Wells / 이미지 · 팜이 / 상추 · 218x218">
      <div className="absolute left-0 size-[218px] top-0" data-node-id="394:2283" data-name="상추">
        <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={img} />
      </div>
    </div>
  );
}

type WellsNavigationFullWidthHeaderProps = {
  className?: string;
  layout?: "Full width";
  title?: string;
};

function WellsNavigationFullWidthHeader({ className, layout = "Full width", title = "성장 일지" }: WellsNavigationFullWidthHeaderProps) {
  return (
    <div className={className || '[word-break:break-word] font-["Noto_Sans_KR:Bold"] font-bold h-[100px] leading-[1.5] overflow-clip relative text-[#202d25] w-[390px]'} data-node-id="485:2024">
      <p className="absolute left-[32px] text-[22px] top-[31px] whitespace-nowrap" data-node-id="485:2022">
        ‹
      </p>
      <p className="-translate-x-1/2 absolute left-[195px] text-[18px] text-center top-[35px] w-[342px]" data-node-id="485:2023">
        {title}
      </p>
    </div>
  );
}

function Component() {
  return (
    <div className="bg-white relative size-full" data-node-id="469:1840" data-name="나의 재배 기록 (10) 상세 [모바일]">
      <WellsNavigationFullWidthHeader className="[word-break:break-word] absolute block cursor-pointer font-['Noto_Sans_KR:Bold'] font-bold h-[100px] leading-[1.5] left-0 overflow-clip text-[#202d25] top-0 w-[390px]" title="재배 기록 상세" />
      <div className="absolute h-[860px] left-0 overflow-clip top-[100px] w-[390px]" data-node-id="469:1844" data-name="Frame">
        <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[1.45] left-[24px] text-[#202d25] text-[25px] top-[24px] w-[342px]" data-node-id="469:1845">
          온전히 돌본 시간의 기록
        </p>
        <div className="[word-break:break-word] absolute bg-[#e7f6eb] content-stretch flex flex-col gap-[8px] items-start left-[24px] overflow-clip p-[18px] rounded-[20px] top-[80px] w-[342px]" data-node-id="469:1846" data-name="Frame">
          <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.45] relative shrink-0 text-[#117539] text-[18px] w-[306px]" data-node-id="I469:1846;394:2596">
            가상 재배 체험 완료
          </p>
          <div className="font-['Noto_Sans_KR:Regular'] font-normal leading-[0] relative shrink-0 text-[#59665d] text-[13px] w-[306px]" data-node-id="I469:1846;394:2597">
            <p className="leading-[1.45] mb-0">모종 장착부터 수확까지의 과정을 살펴봤어요.</p>
            <p className="leading-[1.45]">이제 직접 키운 채소도 기록해 보세요.</p>
          </div>
        </div>
        <div className="absolute content-stretch flex flex-col gap-[10px] items-start left-[24px] rounded-[20px] top-[452px] w-[342px]" data-node-id="469:1848" data-name="입력 필드 · 채소 이름">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Bold'] font-bold leading-[1.45] relative shrink-0 text-[#202d25] text-[16px] w-[306px]" data-node-id="I469:1848;394:2603">
            채소 이름
          </p>
          <div className="bg-[#f3f5f4] border border-[#b8cdbd] border-solid content-stretch flex flex-col h-[48px] items-start overflow-clip p-[14px] relative rounded-[12px] shrink-0 w-[342px]" data-node-id="I469:1848;394:2604" data-name="Input / 입력됨">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.45] relative shrink-0 text-[#202d25] text-[14px] w-[314px]" data-node-id="I469:1848;394:2605">
              상추
            </p>
          </div>
        </div>
        <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[10px] items-start left-[24px] rounded-[20px] top-[553px] w-[342px]" data-node-id="469:1849" data-name="텍스트 입력 · 나의 한 줄 기록">
          <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.45] relative shrink-0 text-[#202d25] text-[16px] w-[306px]" data-node-id="I469:1849;394:2645">
            나의 한 줄 기록
          </p>
          <div className="bg-white border border-[#b8cdbd] border-solid content-stretch flex flex-col font-['Noto_Sans_KR:Regular'] font-normal gap-[10px] h-[120px] items-start overflow-clip p-[14px] relative rounded-[12px] shrink-0 w-[342px]" data-node-id="I469:1849;394:2646" data-name="Input / Textarea">
            <div className="leading-[0] relative shrink-0 text-[#202d25] text-[14px] w-[314px]" data-node-id="I469:1849;394:2647">
              <p className="leading-[1.45] mb-0">처음으로 키운 상추를 수확했다.</p>
              <p className="leading-[1.45]">샐러드로 먹으니 더 뿌듯하다.</p>
            </div>
            <p className="leading-[1.5] relative shrink-0 text-[#59665d] text-[11px] text-right w-[314px]" data-node-id="I469:1849;394:2648">
              39 / 200
            </p>
          </div>
        </div>
        <a className="absolute bg-[#14452b] content-stretch cursor-pointer flex h-[45px] items-center justify-center left-[24px] rounded-[24px] top-[726px] w-[342px]" data-node-id="469:1850" data-name="Frame">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.45] relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" data-node-id="I469:1850;519:2120">
            목록으로 돌아가기
          </p>
        </a>
        <a className="absolute bg-[#e7f6eb] content-stretch cursor-pointer flex h-[45px] items-center justify-center left-[24px] rounded-[24px] top-[791px] w-[342px]" data-node-id="469:1851" data-name="Frame">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.45] relative shrink-0 text-[#117539] text-[12px] text-center whitespace-nowrap" data-node-id="I469:1851;519:2124">
            기록 공유하기
          </p>
        </a>
        <div className="absolute content-stretch flex gap-[10px] h-[224px] items-center left-[24px] px-[62px] py-[3px] top-[208px] w-[342px]" data-node-id="470:5050">
          <div className="absolute bg-white border border-[#c7dccb] border-solid h-[224px] left-0 overflow-clip rounded-[20px] top-0 w-[342px]" data-node-id="469:1847" data-name="사진 미리보기 · 첨부 완료" />
          <Wells218X className="relative shrink-0 size-[218px]" />
        </div>
      </div>
    </div>
  );
}

return Component;
})();
// 나의 재배 기록 상세 (11) 청경채 [모바일] · Figma 476:1964
const S476_1964 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const img4Kg48D86366Df3B4E698F14B0E44D22A0B91 = `${assetPathPrefix}/a2327768d3126558.png`;

type WellsNavigationFullWidthHeaderProps = {
  className?: string;
  layout?: "Full width";
  title?: string;
};

function WellsNavigationFullWidthHeader({ className, layout = "Full width", title = "성장 일지" }: WellsNavigationFullWidthHeaderProps) {
  return (
    <div className={className || '[word-break:break-word] font-["Noto_Sans_KR:Bold"] font-bold h-[100px] leading-[1.5] overflow-clip relative text-[#202d25] w-[390px]'} data-node-id="485:2024">
      <p className="absolute left-[32px] text-[22px] top-[31px] whitespace-nowrap" data-node-id="485:2022">
        ‹
      </p>
      <p className="-translate-x-1/2 absolute left-[195px] text-[18px] text-center top-[35px] w-[342px]" data-node-id="485:2023">
        {title}
      </p>
    </div>
  );
}

function Component() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-node-id="476:1964" data-name="나의 재배 기록 상세 (11) 청경채 [모바일]">
      <WellsNavigationFullWidthHeader className="[word-break:break-word] block cursor-pointer font-['Noto_Sans_KR:Bold'] font-bold h-[100px] leading-[1.5] overflow-clip relative shrink-0 text-[#202d25] w-[390px]" title="재배 기록 상세" />
      <div className="content-stretch flex flex-col gap-[20px] items-start overflow-clip p-[24px] relative shrink-0 w-[390px]" data-node-id="476:1968" data-name="Frame">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Bold'] font-bold leading-[1.45] relative shrink-0 text-[#202d25] text-[25px] w-[342px]" data-node-id="476:1969">
          온전히 돌본 시간의 기록
        </p>
        <div className="[word-break:break-word] bg-[#e7f6eb] content-stretch flex flex-col gap-[8px] items-start overflow-clip p-[18px] relative rounded-[20px] shrink-0 w-[342px]" data-node-id="476:1970" data-name="Frame">
          <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.45] relative shrink-0 text-[#117539] text-[18px] w-[306px]" data-node-id="I476:1970;394:2596">
            가상 재배 체험 완료
          </p>
          <div className="font-['Noto_Sans_KR:Regular'] font-normal leading-[0] relative shrink-0 text-[#59665d] text-[13px] w-[306px]" data-node-id="I476:1970;394:2597">
            <p className="leading-[1.45] mb-0">모종 장착부터 수확까지의 과정을 살펴봤어요.</p>
            <p className="leading-[1.45]">이제 직접 키운 채소도 기록해 보세요.</p>
          </div>
        </div>
        <div className="content-stretch flex gap-[10px] h-[224px] items-center px-[62px] py-[3px] relative shrink-0 w-[342px]" data-node-id="470:5051">
          <div className="absolute bg-white border border-[#c7dccb] border-solid h-[224px] left-0 overflow-clip rounded-[20px] top-0 w-[342px]" data-node-id="470:5052" data-name="사진 미리보기 · 첨부 완료" />
          <div className="relative shrink-0 size-[218px]" data-node-id="470:5064" data-name="국내산-청경채-특-4kg_48d86366-df3b-4e69-8f14-b0e44d22a0b9 1">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img4Kg48D86366Df3B4E698F14B0E44D22A0B91} />
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[10px] items-start relative rounded-[20px] shrink-0 w-[342px]" data-node-id="476:1972" data-name="입력 필드 · 채소 이름">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Bold'] font-bold leading-[1.45] relative shrink-0 text-[#202d25] text-[16px] w-[306px]" data-node-id="I476:1972;394:2603">
            채소 이름
          </p>
          <div className="bg-[#f3f5f4] border border-[#b8cdbd] border-solid content-stretch flex flex-col h-[48px] items-start overflow-clip p-[14px] relative rounded-[12px] shrink-0 w-[342px]" data-node-id="I476:1972;394:2604" data-name="Input / 입력됨">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.45] relative shrink-0 text-[#202d25] text-[14px] w-[314px]" data-node-id="I476:1972;394:2605">
              청경채
            </p>
          </div>
        </div>
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[10px] items-start relative rounded-[20px] shrink-0 w-[342px]" data-node-id="476:1973" data-name="텍스트 입력 · 나의 한 줄 기록">
          <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.45] relative shrink-0 text-[#202d25] text-[16px] w-[306px]" data-node-id="I476:1973;394:2645">
            나의 한 줄 기록
          </p>
          <div className="bg-white border border-[#b8cdbd] border-solid content-stretch flex flex-col font-['Noto_Sans_KR:Regular'] font-normal gap-[10px] h-[120px] items-start overflow-clip p-[14px] relative rounded-[12px] shrink-0 w-[342px]" data-node-id="I476:1973;394:2646" data-name="Input / Textarea">
            <p className="leading-[1.45] relative shrink-0 text-[#202d25] text-[14px] w-[314px]" data-node-id="I476:1973;394:2647">
              직접 키운 청경채를 수확했어요.
            </p>
            <p className="leading-[1.5] relative shrink-0 text-[#59665d] text-[11px] text-right w-[314px]" data-node-id="I476:1973;394:2648">
              39 / 200
            </p>
          </div>
        </div>
        <a className="bg-[#14452b] content-stretch cursor-pointer flex h-[45px] items-center justify-center relative rounded-[24px] shrink-0 w-[342px]" data-node-id="476:1974" data-name="Frame">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.45] relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" data-node-id="I476:1974;519:2120">
            목록으로 돌아가기
          </p>
        </a>
        <a className="bg-[#e7f6eb] content-stretch cursor-pointer flex h-[45px] items-center justify-center relative rounded-[24px] shrink-0 w-[342px]" data-node-id="476:1975" data-name="Frame">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.45] relative shrink-0 text-[#117539] text-[12px] text-center whitespace-nowrap" data-node-id="I476:1975;519:2124">
            기록 공유하기
          </p>
        </a>
      </div>
    </div>
  );
}

return Component;
})();

export const screens = {"389:12315":S389_12315,"389:12232":S389_12232,"389:12265":S389_12265,"389:12291":S389_12291,"468:1816":S468_1816,"468:1827":S468_1827,"481:1940":S481_1940,"389:11768":S389_11768,"389:11961":S389_11961,"469:1840":S469_1840,"476:1964":S476_1964};
