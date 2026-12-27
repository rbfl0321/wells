import React from "react";
// Wells design components: native editable JSX from the corresponding Figma screens.
// 스마트 제어 · 전원 꺼짐 [모바일] · Figma 389:13313
const S389_13313 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const imgVector14 = `${assetPathPrefix}/9c8cea738006ca19.svg`;
const imgVector15 = `${assetPathPrefix}/9ba4405b254598b3.svg`;
const img = `${assetPathPrefix}/c4978c8baecad3aa.svg`;
const imgFrame = `${assetPathPrefix}/0bad125dfab07e6f.svg`;
const imgAmbientRing = `${assetPathPrefix}/1e2d82bf4521d943.svg`;

type WellsControlMetricLabelProps = {
  className?: string;
  type?: "Temperature base" | "Lighting base" | "Water base";
};

function WellsControlMetricLabel({ className, type = "Temperature base" }: WellsControlMetricLabelProps) {
  const isLightingBase = type === "Lighting base";
  const isWaterBase = type === "Water base";
  return (
    <div className={className || `content-stretch flex flex-col items-center relative w-[36px] ${isWaterBase ? "" : "gap-[8px]"}`} id={isWaterBase ? "node-394_959" : isLightingBase ? "node-394_953" : "node-394_946"}>
      <p className={`[word-break:break-word] font-["Pretendard:Medium"] leading-[1.5] not-italic relative shrink-0 text-[#202d25] text-[12px] text-center ${isWaterBase ? "w-full" : "min-w-full w-[min-content]"}`} id={isWaterBase ? "node-394_958" : isLightingBase ? "node-394_951" : "node-394_944"}>
        {isWaterBase ? "급수" : isLightingBase ? "조명" : "온도"}
      </p>
      {["Temperature base", "Lighting base"].includes(type) && (
        <div className="h-0 relative shrink-0 w-[36px]" id={isLightingBase ? "node-394_952" : "node-394_945"}>
          <div className="absolute inset-[-0.25px_0]">
            <img alt="" className="block max-w-none size-full" src={isLightingBase ? imgVector15 : imgVector14} />
          </div>
        </div>
      )}
    </div>
  );
}

type WellsDevicePowerRowProps = {
  className?: string;
  state?: "Off";
};

function WellsDevicePowerRow({ className, state = "Off" }: WellsDevicePowerRowProps) {
  return (
    <div className={className || "content-stretch flex gap-[32px] items-center overflow-clip p-[20px] relative rounded-[14px] w-[342px]"} data-node-id="394:936">
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[3px] items-start overflow-clip relative shrink-0 w-[210px] whitespace-nowrap" data-node-id="394:931" data-name="Control label">
        <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] relative shrink-0 text-[#202d25] text-[16px]" data-node-id="394:932">
          기기 전원
        </p>
        <p className="font-['Noto_Sans_KR:Regular'] font-normal leading-[14px] relative shrink-0 text-[#59665d] text-[11px] tracking-[-1%]" data-node-id="394:933">
          꺼짐 · 작동 정지
        </p>
      </div>
      <div className="h-[34px] relative shrink-0 w-[60px]" data-node-id="394:934" data-name="전원 스위치">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={img} />
      </div>
    </div>
  );
}

type WellsControlHelperCaptionProps = {
  className?: string;
  type?: "Caption";
};

function WellsControlHelperCaption({ className, type = "Caption" }: WellsControlHelperCaptionProps) {
  return (
    <div className={className || "content-stretch flex flex-col items-center overflow-clip relative w-[342px]"} data-node-id="394:927">
      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#59665d] text-[13px] whitespace-nowrap" data-node-id="394:926">
        원하는 순간, 간편하게 ON / OFF
      </p>
    </div>
  );
}

type WellsControlCircularIndicatorProps = {
  className?: string;
  mode?: "Power off";
};

function WellsControlCircularIndicator({ className, mode = "Power off" }: WellsControlCircularIndicatorProps) {
  return (
    <div className={className || "bg-[var(--color-white,white)] overflow-clip relative rounded-[109px] shadow-[0px_10px_24px_0px_#1a4d331a] size-[218px]"} data-node-id="394:918">
      <div className="absolute content-stretch flex flex-col gap-[4px] items-center left-0 overflow-clip top-[40px] w-[218px]" data-node-id="394:913" data-name="Power status">
        <div className="relative shrink-0 size-[44px]" data-node-id="394:914" data-name="Frame">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} />
        </div>
        <p className="[word-break:break-word] font-['Pretendard:Bold'] leading-[1.5] not-italic relative shrink-0 text-[#59665d] text-[36px] whitespace-nowrap" data-node-id="394:916">
          OFF
        </p>
        <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[18px] not-italic relative shrink-0 text-[#59665d] text-[12px] tracking-[-1%] whitespace-nowrap" data-node-id="394:917">
          미니팜이 꺼져 있어요
        </p>
      </div>
    </div>
  );
}

function WellsControlWiFiStatus({ className }: { className?: string }) {
  return (
    <div className={className || "[word-break:break-word] content-stretch flex gap-[6px] items-start justify-center overflow-clip relative w-[79px] whitespace-nowrap"} data-node-id="394:908" data-name="Wells / Control / Wi-Fi Status">
      <p className="font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#117539] text-[10px]" data-node-id="394:906">
        ●
      </p>
      <p className="font-['Pretendard:Regular'] leading-[18px] not-italic relative shrink-0 text-[#59665d] text-[12px] tracking-[-1%]" data-node-id="394:907">
        Wi-Fi 연결됨
      </p>
    </div>
  );
}

function WellsControlDeviceHeading({ className }: { className?: string }) {
  return (
    <div className={className || "[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start leading-[1.5] not-italic overflow-clip relative w-[342px] whitespace-nowrap"} data-node-id="394:901" data-name="Wells / Control / Device Heading">
      <p className="font-['Pretendard:Bold'] relative shrink-0 text-[#202d25] text-[26px]" data-node-id="394:899">
        우리 집 미니팜
      </p>
      <p className="font-['Pretendard:Regular'] relative shrink-0 text-[#59665d] text-[13px]" data-node-id="394:900">
        작은 텃밭을 손끝으로 돌보세요.
      </p>
    </div>
  );
}

type WellsNavigationBackControlProps = {
  className?: string;
  type?: "Compact 24";
};

function WellsNavigationBackControl({ className, type = "Compact 24" }: WellsNavigationBackControlProps) {
  return (
    <div className={className || "content-stretch flex items-center overflow-clip p-[8px] relative w-[24px]"} data-node-id="394:894">
      <p className="[word-break:break-word] font-['Noto_Sans_KR:Bold'] font-bold leading-[28px] relative shrink-0 text-[#202d25] text-[22px] tracking-[-1%] whitespace-nowrap" data-node-id="394:893">
        ‹
      </p>
    </div>
  );
}

function Component() {
  return (
    <div className="bg-[var(--color-white,white)] relative size-full" data-node-id="389:13313" data-name="스마트 제어 · 전원 꺼짐 [모바일]">
      <WellsNavigationBackControl className="absolute content-stretch cursor-pointer flex items-center left-[24px] overflow-clip p-[8px] top-[24px] w-[24px]" />
      <p className="[word-break:break-word] absolute font-['Pretendard:Bold'] leading-[1.5] left-[154px] not-italic text-[#202d25] text-[18px] top-[35px] whitespace-nowrap" data-node-id="389:13316">
        스마트 제어
      </p>
      <WellsControlDeviceHeading className="[word-break:break-word] absolute content-stretch flex flex-col gap-[4px] items-start leading-[1.5] left-[24px] not-italic overflow-clip top-[102px] w-[342px] whitespace-nowrap" />
      <WellsControlWiFiStatus className="[word-break:break-word] absolute content-stretch flex gap-[6px] items-start justify-center left-[24px] overflow-clip top-[179px] w-[79px] whitespace-nowrap" />
      <div className="absolute left-[68px] size-[254px] top-[226px]" data-node-id="389:13323" data-name="Ambient ring">
        <div className="absolute inset-[-5.51%_-11.81%_-18.11%_-11.81%]">
          <img alt="" className="block max-w-none size-full" src={imgAmbientRing} />
        </div>
      </div>
      <WellsControlCircularIndicator className="absolute bg-[var(--color-white,white)] block cursor-pointer left-[86px] overflow-clip rounded-[109px] shadow-[0px_10px_24px_0px_#1a4d331a] size-[218px] top-[244px]" />
      <a className="[word-break:break-word] absolute block cursor-pointer font-['Pretendard:Regular'] leading-[0] left-[calc(50%-48px)] not-italic text-[#59665d] text-[13px] top-[505px] tracking-[-1%] whitespace-nowrap" data-node-id="389:13330">
        <p className="leading-[18px]">터치하여 전원 켜기</p>
      </a>
      <WellsControlHelperCaption className="absolute content-stretch flex flex-col items-center left-[24px] overflow-clip top-[683px] w-[342px]" />
      <WellsDevicePowerRow className="absolute content-stretch cursor-pointer flex gap-[32px] items-center left-[24px] overflow-clip p-[20px] rounded-[14px] top-[555px] w-[342px]" />
      <div className="absolute bg-white h-[123px] left-[344px] rounded-bl-[10px] rounded-tl-[10px] shadow-[0px_4px_4px_0px_#0000001a] top-[109px] w-[46px]" data-node-id="389:13339" />
      <WellsControlMetricLabel className="absolute content-stretch flex flex-col gap-[8px] items-center left-[349px] top-[122px] w-[36px]" />
      <WellsControlMetricLabel className="absolute content-stretch flex flex-col gap-[8px] items-center left-[349px] top-[162px] w-[36px]" type="Lighting base" />
      <WellsControlMetricLabel className="absolute content-stretch flex flex-col items-center left-[349px] top-[200px] w-[36px]" type="Water base" />
    </div>
  );
}

return Component;
})();
// 스마트 제어 · 전원 켜짐 (1) [모바일] · Figma 390:16288
const S390_16288 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const imgVector14 = `${assetPathPrefix}/9c8cea738006ca19.svg`;
const imgVector15 = `${assetPathPrefix}/9ba4405b254598b3.svg`;
const imgFrame = `${assetPathPrefix}/cda3a76e4aee4355.svg`;
const imgAmbientRing = `${assetPathPrefix}/94b771fb43294168.svg`;
const img = `${assetPathPrefix}/9378a9696b0cc681.svg`;

type WellsControlMetricLabelProps = {
  className?: string;
  type?: "Temperature base" | "Lighting base" | "Water base";
};

function WellsControlMetricLabel({ className, type = "Temperature base" }: WellsControlMetricLabelProps) {
  const isLightingBase = type === "Lighting base";
  const isWaterBase = type === "Water base";
  return (
    <div className={className || `content-stretch flex flex-col items-center relative w-[36px] ${isWaterBase ? "" : "gap-[8px]"}`} id={isWaterBase ? "node-394_959" : isLightingBase ? "node-394_953" : "node-394_946"}>
      <p className={`[word-break:break-word] font-["Pretendard:Medium"] leading-[1.5] not-italic relative shrink-0 text-[#202d25] text-[12px] text-center ${isWaterBase ? "w-full" : "min-w-full w-[min-content]"}`} id={isWaterBase ? "node-394_958" : isLightingBase ? "node-394_951" : "node-394_944"}>
        {isWaterBase ? "급수" : isLightingBase ? "조명" : "온도"}
      </p>
      {["Temperature base", "Lighting base"].includes(type) && (
        <div className="h-0 relative shrink-0 w-[36px]" id={isLightingBase ? "node-394_952" : "node-394_945"}>
          <div className="absolute inset-[-0.25px_0]">
            <img alt="" className="block max-w-none size-full" src={isLightingBase ? imgVector15 : imgVector14} />
          </div>
        </div>
      )}
    </div>
  );
}

function WellsDevicePowerStatusText({ className }: { className?: string }) {
  return (
    <div className={className || "[word-break:break-word] content-stretch flex flex-col gap-[3px] items-start overflow-clip relative w-[210px] whitespace-nowrap"} data-node-id="394:990" data-name="Wells / Device / Power Status Text">
      <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] relative shrink-0 text-[#202d25] text-[16px]" data-node-id="394:988">
        기기 전원
      </p>
      <p className="font-['Noto_Sans_KR:Regular'] font-normal leading-[14px] relative shrink-0 text-[#59665d] text-[11px] tracking-[-1%]" data-node-id="394:989">
        켜짐 · 작동 중
      </p>
    </div>
  );
}

type WellsControlCircularIndicatorProps = {
  className?: string;
  mode?: "Power on";
};

function WellsControlCircularIndicator({ className, mode = "Power on" }: WellsControlCircularIndicatorProps) {
  return (
    <div className={className || "bg-[var(--color-white,white)] overflow-clip relative rounded-[109px] shadow-[0px_10px_24px_0px_#1a4d331a] size-[218px]"} data-node-id="394:979">
      <div className="absolute content-stretch flex flex-col gap-[4px] items-center left-0 overflow-clip top-[40px] w-[218px]" data-node-id="394:974" data-name="Power status">
        <div className="relative shrink-0 size-[44px]" data-node-id="394:975" data-name="Frame">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} />
        </div>
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] relative shrink-0 text-[36px] text-[color:var(--color-leaf-900,#14452b)] whitespace-nowrap" data-node-id="394:977">
          ON
        </p>
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[14px] relative shrink-0 text-[#59665d] text-[11px] tracking-[-1%] whitespace-nowrap" data-node-id="394:978">
          미니팜이 켜져 있어요
        </p>
      </div>
    </div>
  );
}

type WellsControlHelperCaptionProps = {
  className?: string;
  type?: "Caption";
};

function WellsControlHelperCaption({ className, type = "Caption" }: WellsControlHelperCaptionProps) {
  return (
    <div className={className || "content-stretch flex flex-col items-center overflow-clip relative w-[342px]"} data-node-id="394:927">
      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#59665d] text-[13px] whitespace-nowrap" data-node-id="394:926">
        원하는 순간, 간편하게 ON / OFF
      </p>
    </div>
  );
}

function WellsControlWiFiStatus({ className }: { className?: string }) {
  return (
    <div className={className || "[word-break:break-word] content-stretch flex gap-[6px] items-start justify-center overflow-clip relative w-[79px] whitespace-nowrap"} data-node-id="394:908" data-name="Wells / Control / Wi-Fi Status">
      <p className="font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#117539] text-[10px]" data-node-id="394:906">
        ●
      </p>
      <p className="font-['Pretendard:Regular'] leading-[18px] not-italic relative shrink-0 text-[#59665d] text-[12px] tracking-[-1%]" data-node-id="394:907">
        Wi-Fi 연결됨
      </p>
    </div>
  );
}

function WellsControlDeviceHeading({ className }: { className?: string }) {
  return (
    <div className={className || "[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start leading-[1.5] not-italic overflow-clip relative w-[342px] whitespace-nowrap"} data-node-id="394:901" data-name="Wells / Control / Device Heading">
      <p className="font-['Pretendard:Bold'] relative shrink-0 text-[#202d25] text-[26px]" data-node-id="394:899">
        우리 집 미니팜
      </p>
      <p className="font-['Pretendard:Regular'] relative shrink-0 text-[#59665d] text-[13px]" data-node-id="394:900">
        작은 텃밭을 손끝으로 돌보세요.
      </p>
    </div>
  );
}

type WellsNavigationBackControlProps = {
  className?: string;
  type?: "Compact 24";
};

function WellsNavigationBackControl({ className, type = "Compact 24" }: WellsNavigationBackControlProps) {
  return (
    <div className={className || "content-stretch flex items-center overflow-clip p-[8px] relative w-[24px]"} data-node-id="394:894">
      <p className="[word-break:break-word] font-['Noto_Sans_KR:Bold'] font-bold leading-[28px] relative shrink-0 text-[#202d25] text-[22px] tracking-[-1%] whitespace-nowrap" data-node-id="394:893">
        ‹
      </p>
    </div>
  );
}

function Component() {
  return (
    <div className="bg-[var(--color-white,white)] relative size-full" data-node-id="390:16288" data-name="스마트 제어 · 전원 켜짐 (1) [모바일]">
      <WellsNavigationBackControl className="absolute content-stretch cursor-pointer flex items-center left-[24px] overflow-clip p-[8px] top-[24px] w-[24px]" />
      <p className="[word-break:break-word] absolute font-['Pretendard:Bold'] leading-[1.5] left-[154px] not-italic text-[#202d25] text-[18px] top-[35px] whitespace-nowrap" data-node-id="390:16291">
        스마트 제어
      </p>
      <WellsControlDeviceHeading className="[word-break:break-word] absolute content-stretch flex flex-col gap-[4px] items-start leading-[1.5] left-[24px] not-italic overflow-clip top-[102px] w-[342px] whitespace-nowrap" />
      <WellsControlWiFiStatus className="[word-break:break-word] absolute content-stretch flex gap-[6px] items-start justify-center left-[24px] overflow-clip top-[179px] w-[79px] whitespace-nowrap" />
      <p className="[word-break:break-word] absolute font-['Pretendard:Regular'] leading-[18px] left-[calc(50%-48px)] not-italic text-[#59665d] text-[13px] top-[505px] tracking-[-1%] whitespace-nowrap" data-node-id="390:16298">
        터치하여 전원 켜기
      </p>
      <WellsControlHelperCaption className="absolute content-stretch flex flex-col items-center left-[24px] overflow-clip top-[683px] w-[342px]" />
      <div className="absolute h-[278px] left-[24px] top-[221px] w-[342px]" data-node-id="529:2444" data-name="Power control">
        <div className="absolute left-[44px] size-[254px] top-[5px]" data-node-id="529:2445" data-name="Ambient ring">
          <div className="absolute inset-[-5.51%_-11.81%_-18.11%_-11.81%]">
            <img alt="" className="block max-w-none size-full" src={imgAmbientRing} />
          </div>
        </div>
        <WellsControlCircularIndicator className="absolute bg-[var(--color-white,white)] block cursor-pointer left-[62px] overflow-clip rounded-[109px] shadow-[0px_10px_24px_0px_#1a4d331a] size-[218px] top-[23px]" />
      </div>
      <div className="absolute content-stretch flex gap-[32px] items-center left-[24px] overflow-clip p-[20px] rounded-[14px] top-[555px] w-[342px]" data-node-id="485:2157" data-name="Device power row">
        <WellsDevicePowerStatusText className="[word-break:break-word] content-stretch flex flex-col gap-[3px] items-start overflow-clip relative shrink-0 w-[210px] whitespace-nowrap" />
        <a className="block cursor-pointer h-[34px] relative shrink-0 w-[60px]" data-node-id="I485:2157;485:2152" data-name="전원 스위치">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={img} />
        </a>
      </div>
      <div className="absolute bg-white h-[123px] left-[344px] rounded-bl-[10px] rounded-tl-[10px] shadow-[0px_4px_4px_0px_#0000001a] top-[109px] w-[46px]" data-node-id="390:16315" />
      <WellsControlMetricLabel className="absolute content-stretch cursor-pointer flex flex-col gap-[8px] items-center left-[349px] top-[122px] w-[36px]" />
      <WellsControlMetricLabel className="absolute content-stretch cursor-pointer flex flex-col gap-[8px] items-center left-[349px] top-[162px] w-[36px]" type="Lighting base" />
      <WellsControlMetricLabel className="absolute content-stretch cursor-pointer flex flex-col items-center left-[349px] top-[200px] w-[36px]" type="Water base" />
    </div>
  );
}

return Component;
})();
// 스마트 제어 · 온도 설정 [모바일] · Figma 389:13384
const S389_13384 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const imgVector14 = `${assetPathPrefix}/9ba4405b254598b3.svg`;
const imgAmbientRing = `${assetPathPrefix}/6758a438ab242d4f.svg`;
const imgSlider = `${assetPathPrefix}/3582c73345d3b41c.svg`;
const img = `${assetPathPrefix}/9378a9696b0cc681.svg`;
const imgVector15 = `${assetPathPrefix}/9c8cea738006ca19.svg`;
const imgEllipse1 = `${assetPathPrefix}/36ecad67d20de21c.svg`;

type WellsControlMetricLabelProps = {
  className?: string;
  type?: "Lighting base" | "Water base";
};

function WellsControlMetricLabel({ className, type = "Lighting base" }: WellsControlMetricLabelProps) {
  const isWaterBase = type === "Water base";
  return (
    <div className={className || `content-stretch flex flex-col items-center relative w-[36px] ${isWaterBase ? "" : "gap-[8px]"}`} id={isWaterBase ? "node-394_959" : "node-394_953"}>
      <p className={`[word-break:break-word] font-["Pretendard:Medium"] leading-[1.5] not-italic relative shrink-0 text-[#202d25] text-[12px] text-center ${isWaterBase ? "w-full" : "min-w-full w-[min-content]"}`} id={isWaterBase ? "node-394_958" : "node-394_951"}>
        {isWaterBase ? "급수" : "조명"}
      </p>
      {type === "Lighting base" && (
        <div className="h-0 relative shrink-0 w-[36px]" data-node-id="394:952">
          <div className="absolute inset-[-0.25px_0]">
            <img alt="" className="block max-w-none size-full" src={imgVector14} />
          </div>
        </div>
      )}
    </div>
  );
}

function WellsDevicePowerStatusText({ className }: { className?: string }) {
  return (
    <div className={className || "[word-break:break-word] content-stretch flex flex-col gap-[3px] items-start overflow-clip relative w-[210px] whitespace-nowrap"} data-node-id="394:990" data-name="Wells / Device / Power Status Text">
      <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] relative shrink-0 text-[#202d25] text-[16px]" data-node-id="394:988">
        기기 전원
      </p>
      <p className="font-['Noto_Sans_KR:Regular'] font-normal leading-[14px] relative shrink-0 text-[#59665d] text-[11px] tracking-[-1%]" data-node-id="394:989">
        켜짐 · 작동 중
      </p>
    </div>
  );
}

type WellsControlCircularIndicatorProps = {
  className?: string;
  mode?: "Temperature";
};

function WellsControlCircularIndicator({ className, mode = "Temperature" }: WellsControlCircularIndicatorProps) {
  return (
    <div className={className || "bg-white overflow-clip relative rounded-[109px] shadow-[0px_10px_24px_0px_#1a4d331a] size-[218px]"} data-node-id="394:1044">
      <div className="absolute content-stretch flex flex-col items-center left-0 overflow-clip top-[10px] w-[218px]" data-node-id="394:1037" data-name="Power status">
        <div className="[word-break:break-word] content-stretch drop-shadow-[0px_12px_14px_#1a4d331f] flex flex-col items-center justify-center leading-[1.5] overflow-clip relative rounded-[99px] shrink-0 size-[198px]" data-node-id="394:1038" data-name="Setting value">
          <p className="font-['Pretendard:Regular'] not-italic relative shrink-0 text-[#59665d] text-[14px] whitespace-nowrap" data-node-id="394:1039">
            설정 온도
          </p>
          <div className="content-stretch flex gap-[5px] items-center justify-center overflow-clip relative shrink-0 text-[color:var(--color-leaf-900,#14452b)] w-[170px] whitespace-nowrap" data-node-id="394:1040" data-name="Value and unit">
            <p className="font-['Noto_Sans_KR:Bold'] font-bold relative shrink-0 text-[48px]" data-node-id="394:1041">
              22
            </p>
            <p className="font-['Noto_Sans_KR:Medium'] font-medium relative shrink-0 text-[25px]" data-node-id="394:1042">
              °C
            </p>
          </div>
          <p className="font-['Pretendard:Regular'] not-italic relative shrink-0 text-[#59665d] text-[12px] whitespace-pre" data-node-id="394:1043">{`현재 온도  23°C`}</p>
        </div>
      </div>
    </div>
  );
}

type WellsControlHelperCaptionProps = {
  className?: string;
  type?: "Caption";
};

function WellsControlHelperCaption({ className, type = "Caption" }: WellsControlHelperCaptionProps) {
  return (
    <div className={className || "content-stretch flex flex-col items-center overflow-clip relative w-[342px]"} data-node-id="394:927">
      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#59665d] text-[13px] whitespace-nowrap" data-node-id="394:926">
        원하는 순간, 간편하게 ON / OFF
      </p>
    </div>
  );
}

function WellsControlWiFiStatus({ className }: { className?: string }) {
  return (
    <div className={className || "[word-break:break-word] content-stretch flex gap-[6px] items-start justify-center overflow-clip relative w-[79px] whitespace-nowrap"} data-node-id="394:908" data-name="Wells / Control / Wi-Fi Status">
      <p className="font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#117539] text-[10px]" data-node-id="394:906">
        ●
      </p>
      <p className="font-['Pretendard:Regular'] leading-[18px] not-italic relative shrink-0 text-[#59665d] text-[12px] tracking-[-1%]" data-node-id="394:907">
        Wi-Fi 연결됨
      </p>
    </div>
  );
}

function WellsControlDeviceHeading({ className }: { className?: string }) {
  return (
    <div className={className || "[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start leading-[1.5] not-italic overflow-clip relative w-[342px] whitespace-nowrap"} data-node-id="394:901" data-name="Wells / Control / Device Heading">
      <p className="font-['Pretendard:Bold'] relative shrink-0 text-[#202d25] text-[26px]" data-node-id="394:899">
        우리 집 미니팜
      </p>
      <p className="font-['Pretendard:Regular'] relative shrink-0 text-[#59665d] text-[13px]" data-node-id="394:900">
        작은 텃밭을 손끝으로 돌보세요.
      </p>
    </div>
  );
}

type WellsNavigationBackControlProps = {
  className?: string;
  type?: "Compact 24";
};

function WellsNavigationBackControl({ className, type = "Compact 24" }: WellsNavigationBackControlProps) {
  return (
    <div className={className || "content-stretch flex items-center overflow-clip p-[8px] relative w-[24px]"} data-node-id="394:894">
      <p className="[word-break:break-word] font-['Noto_Sans_KR:Bold'] font-bold leading-[28px] relative shrink-0 text-[#202d25] text-[22px] tracking-[-1%] whitespace-nowrap" data-node-id="394:893">
        ‹
      </p>
    </div>
  );
}

function Component() {
  return (
    <div className="bg-[var(--color-white,white)] relative size-full" data-node-id="389:13384" data-name="스마트 제어 · 온도 설정 [모바일]">
      <WellsNavigationBackControl className="absolute content-stretch cursor-pointer flex items-center left-[24px] overflow-clip p-[8px] top-[24px] w-[24px]" />
      <p className="[word-break:break-word] absolute font-['Pretendard:Bold'] leading-[1.5] left-[154px] not-italic text-[#202d25] text-[18px] top-[35px] whitespace-nowrap" data-node-id="389:13387">
        스마트 제어
      </p>
      <WellsControlDeviceHeading className="[word-break:break-word] absolute content-stretch flex flex-col gap-[4px] items-start leading-[1.5] left-[24px] not-italic overflow-clip top-[102px] w-[342px] whitespace-nowrap" />
      <WellsControlWiFiStatus className="[word-break:break-word] absolute content-stretch flex gap-[6px] items-start justify-center left-[24px] overflow-clip top-[179px] w-[79px] whitespace-nowrap" />
      <WellsControlHelperCaption className="absolute content-stretch flex flex-col items-center left-[24px] overflow-clip top-[683px] w-[342px]" />
      <div className="absolute h-[278px] left-[24px] top-[221px] w-[342px]" data-node-id="389:13396" data-name="Power control">
        <div className="absolute left-[44px] size-[254px] top-[5px]" data-node-id="389:13397" data-name="Ambient ring">
          <div className="absolute inset-[-5.51%_-11.81%_-18.11%_-11.81%]">
            <img alt="" className="block max-w-none size-full" src={imgAmbientRing} />
          </div>
        </div>
        <WellsControlCircularIndicator className="absolute bg-white block cursor-pointer left-[62px] overflow-clip rounded-[109px] shadow-[0px_10px_24px_0px_#1a4d331a] size-[218px] top-[23px]" />
      </div>
      <div className="absolute flex h-[203px] items-center justify-center left-[344px] top-[314px] w-[21.368px]" data-node-id="389:13406">
        <div className="flex-none rotate-90">
          <a className="content-stretch cursor-pointer flex gap-[7.698px] items-center overflow-clip relative w-[203px]" data-name="Adjustment">
            <div className="flex items-center justify-center relative shrink-0 size-[21.368px]" data-node-id="389:13407">
              <div className="-rotate-90 flex-none">
                <div className="bg-[#f0f0f0] content-stretch flex items-center justify-center overflow-clip p-[6.415px] relative rounded-[4.274px] size-[21.368px]" data-name="−">
                  <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[10.684px] text-left whitespace-nowrap" data-node-id="389:13408">
                    −
                  </p>
                </div>
              </div>
            </div>
            <div className="h-[20.527px] relative shrink-0 w-[144.972px]" data-node-id="389:13409" data-name="Slider">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSlider} />
            </div>
            <div className="flex items-center justify-center relative shrink-0 size-[21.368px]" data-node-id="389:13413">
              <div className="-rotate-90 flex-none">
                <div className="bg-[#f0f0f0] content-stretch flex items-center justify-center overflow-clip p-[6.415px] relative rounded-[4.274px] size-[21.368px]" data-name="+">
                  <div className="[word-break:break-word] cursor-pointer font-['Noto_Sans_KR:Regular'] font-normal leading-[0] relative shrink-0 text-[#59665d] text-[10.684px] text-left w-[5.698px]" data-node-id="389:13414">
                    <p className="leading-[1.5]">+</p>
                  </div>
                </div>
              </div>
            </div>
          </a>
        </div>
      </div>
      <div className="absolute content-stretch flex gap-[32px] items-center left-[24px] overflow-clip p-[20px] rounded-[14px] top-[555px] w-[342px]" data-node-id="485:2164" data-name="Device power row">
        <WellsDevicePowerStatusText className="[word-break:break-word] content-stretch flex flex-col gap-[3px] items-start overflow-clip relative shrink-0 w-[210px] whitespace-nowrap" />
        <a className="block cursor-pointer h-[34px] relative shrink-0 w-[60px]" data-node-id="I485:2164;485:2152" data-name="전원 스위치">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={img} />
        </a>
      </div>
      <div className="absolute bg-white h-[123px] left-[344px] rounded-bl-[10px] rounded-tl-[10px] shadow-[0px_4px_4px_0px_#0000001a] top-[109px] w-[46px]" data-node-id="389:13421" />
      <a className="absolute content-stretch cursor-pointer flex flex-col gap-[8px] items-center left-[349px] top-[122px] w-[36px]" data-node-id="389:13422">
        <p className="[word-break:break-word] font-['Pretendard:SemiBold'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[#117539] text-[12px] text-center w-[min-content]" data-node-id="389:13423">
          온도
        </p>
        <div className="h-0 relative shrink-0 w-[36px]" data-node-id="389:13424">
          <div className="absolute inset-[-0.25px_0]">
            <img alt="" className="block max-w-none size-full" src={imgVector15} />
          </div>
        </div>
      </a>
      <WellsControlMetricLabel className="absolute content-stretch cursor-pointer flex flex-col gap-[8px] items-center left-[349px] top-[162px] w-[36px]" />
      <WellsControlMetricLabel className="absolute content-stretch cursor-pointer flex flex-col items-center left-[349px] top-[200px] w-[36px]" type="Water base" />
      <div className="absolute left-[352px] size-[4px] top-[121px]" data-node-id="389:13430">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
      </div>
      <p className="[word-break:break-word] absolute font-['Pretendard:Regular'] leading-[18px] left-[calc(50%-95px)] not-italic text-[#59665d] text-[14px] top-[505px] tracking-[-1%] whitespace-nowrap" data-node-id="389:13431">
        ＋ / − 버튼으로 온도를 조절하세요.
      </p>
    </div>
  );
}

return Component;
})();
// 온도 설정 (1) 21°C [모바일] · Figma 468:1838
const S468_1838 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const imgVector14 = `${assetPathPrefix}/9ba4405b254598b3.svg`;
const imgTypePower60 = `${assetPathPrefix}/cbc63a0846659d24.svg`;
const imgAmbientRing = `${assetPathPrefix}/6758a438ab242d4f.svg`;
const imgSlider = `${assetPathPrefix}/3582c73345d3b41c.svg`;
const imgVector15 = `${assetPathPrefix}/9c8cea738006ca19.svg`;
const imgEllipse1 = `${assetPathPrefix}/36ecad67d20de21c.svg`;

type WellsControlMetricLabelProps = {
  className?: string;
  type?: "Lighting base" | "Water base";
};

function WellsControlMetricLabel({ className, type = "Lighting base" }: WellsControlMetricLabelProps) {
  const isWaterBase = type === "Water base";
  return (
    <div className={className || `content-stretch flex flex-col items-center relative w-[36px] ${isWaterBase ? "" : "gap-[8px]"}`} id={isWaterBase ? "node-394_959" : "node-394_953"}>
      <p className={`[word-break:break-word] font-["Pretendard:Medium"] leading-[1.5] not-italic relative shrink-0 text-[#202d25] text-[12px] text-center ${isWaterBase ? "w-full" : "min-w-full w-[min-content]"}`} id={isWaterBase ? "node-394_958" : "node-394_951"}>
        {isWaterBase ? "급수" : "조명"}
      </p>
      {type === "Lighting base" && (
        <div className="h-0 relative shrink-0 w-[36px]" data-node-id="394:952">
          <div className="absolute inset-[-0.25px_0]">
            <img alt="" className="block max-w-none size-full" src={imgVector14} />
          </div>
        </div>
      )}
    </div>
  );
}

type WellsControlToggleProps = {
  className?: string;
  type?: "Power 60";
};

function WellsControlToggle({ className, type = "Power 60" }: WellsControlToggleProps) {
  return (
    <div className={className || "h-[34px] relative w-[60px]"} data-node-id="394:996">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTypePower60} />
    </div>
  );
}

type WellsControlHelperCaptionProps = {
  className?: string;
  type?: "Caption";
};

function WellsControlHelperCaption({ className, type = "Caption" }: WellsControlHelperCaptionProps) {
  return (
    <div className={className || "content-stretch flex flex-col items-center overflow-clip relative w-[342px]"} data-node-id="394:927">
      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#59665d] text-[13px] whitespace-nowrap" data-node-id="394:926">
        원하는 순간, 간편하게 ON / OFF
      </p>
    </div>
  );
}

function WellsControlWiFiStatus({ className }: { className?: string }) {
  return (
    <div className={className || "[word-break:break-word] content-stretch flex gap-[6px] items-start justify-center overflow-clip relative w-[79px] whitespace-nowrap"} data-node-id="394:908" data-name="Wells / Control / Wi-Fi Status">
      <p className="font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#117539] text-[10px]" data-node-id="394:906">
        ●
      </p>
      <p className="font-['Pretendard:Regular'] leading-[18px] not-italic relative shrink-0 text-[#59665d] text-[12px] tracking-[-1%]" data-node-id="394:907">
        Wi-Fi 연결됨
      </p>
    </div>
  );
}

function WellsControlDeviceHeading({ className }: { className?: string }) {
  return (
    <div className={className || "[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start leading-[1.5] not-italic overflow-clip relative w-[342px] whitespace-nowrap"} data-node-id="394:901" data-name="Wells / Control / Device Heading">
      <p className="font-['Pretendard:Bold'] relative shrink-0 text-[#202d25] text-[26px]" data-node-id="394:899">
        우리 집 미니팜
      </p>
      <p className="font-['Pretendard:Regular'] relative shrink-0 text-[#59665d] text-[13px]" data-node-id="394:900">
        작은 텃밭을 손끝으로 돌보세요.
      </p>
    </div>
  );
}

type WellsNavigationBackControlProps = {
  className?: string;
  type?: "Compact 24";
};

function WellsNavigationBackControl({ className, type = "Compact 24" }: WellsNavigationBackControlProps) {
  return (
    <div className={className || "content-stretch flex items-center overflow-clip p-[8px] relative w-[24px]"} data-node-id="394:894">
      <p className="[word-break:break-word] font-['Noto_Sans_KR:Bold'] font-bold leading-[28px] relative shrink-0 text-[#202d25] text-[22px] tracking-[-1%] whitespace-nowrap" data-node-id="394:893">
        ‹
      </p>
    </div>
  );
}

function Component121C() {
  return (
    <div className="bg-[var(--color-white,white)] relative size-full" data-node-id="468:1838" data-name="온도 설정 (1) 21°C [모바일]">
      <WellsNavigationBackControl className="absolute content-stretch cursor-pointer flex items-center left-[24px] overflow-clip p-[8px] top-[24px] w-[24px]" />
      <p className="[word-break:break-word] absolute font-['Pretendard:Bold'] leading-[1.5] left-[154px] not-italic text-[#202d25] text-[18px] top-[35px] whitespace-nowrap" data-node-id="468:1840">
        스마트 제어
      </p>
      <WellsControlDeviceHeading className="[word-break:break-word] absolute content-stretch flex flex-col gap-[4px] items-start leading-[1.5] left-[24px] not-italic overflow-clip top-[102px] w-[342px] whitespace-nowrap" />
      <WellsControlWiFiStatus className="[word-break:break-word] absolute content-stretch flex gap-[6px] items-start justify-center left-[24px] overflow-clip top-[179px] w-[79px] whitespace-nowrap" />
      <WellsControlHelperCaption className="absolute content-stretch flex flex-col items-center left-[24px] overflow-clip top-[683px] w-[342px]" />
      <div className="absolute h-[278px] left-[24px] top-[221px] w-[342px]" data-node-id="468:1844" data-name="Power control">
        <div className="absolute left-[44px] size-[254px] top-[5px]" data-node-id="468:1845" data-name="Ambient ring">
          <div className="absolute inset-[-5.51%_-11.81%_-18.11%_-11.81%]">
            <img alt="" className="block max-w-none size-full" src={imgAmbientRing} />
          </div>
        </div>
        <div className="absolute bg-white left-[62px] overflow-clip rounded-[109px] shadow-[0px_10px_24px_0px_#1a4d331a] size-[218px] top-[23px]" data-node-id="468:1846" data-name="전원 버튼">
          <div className="absolute content-stretch flex flex-col items-center left-0 overflow-clip top-[10px] w-[218px]" data-node-id="I468:1846;394:1037" data-name="Power status">
            <div className="[word-break:break-word] content-stretch drop-shadow-[0px_12px_14px_#1a4d331f] flex flex-col items-center justify-center leading-[1.5] overflow-clip relative rounded-[99px] shrink-0 size-[198px]" data-node-id="I468:1846;394:1038" data-name="Setting value">
              <p className="font-['Pretendard:Regular'] not-italic relative shrink-0 text-[#59665d] text-[14px] whitespace-nowrap" data-node-id="I468:1846;394:1039">
                설정 온도
              </p>
              <div className="content-stretch flex gap-[5px] items-center justify-center overflow-clip relative shrink-0 text-[color:var(--color-leaf-900,#14452b)] w-[170px] whitespace-nowrap" data-node-id="I468:1846;394:1040" data-name="Value and unit">
                <p className="font-['Noto_Sans_KR:Bold'] font-bold relative shrink-0 text-[48px]" data-node-id="I468:1846;394:1041">
                  21
                </p>
                <p className="font-['Noto_Sans_KR:Medium'] font-medium relative shrink-0 text-[25px]" data-node-id="I468:1846;394:1042">
                  °C
                </p>
              </div>
              <p className="font-['Pretendard:Regular'] not-italic relative shrink-0 text-[#59665d] text-[12px] whitespace-pre" data-node-id="I468:1846;394:1043">{`현재 온도  23°C`}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[203px] items-center justify-center left-[344px] top-[314px] w-[21.368px]" data-node-id="468:1847">
        <div className="flex-none rotate-90">
          <a className="content-stretch cursor-pointer flex gap-[7.698px] items-center overflow-clip relative w-[203px]" data-name="Adjustment">
            <div className="flex items-center justify-center relative shrink-0 size-[21.368px]" data-node-id="468:1848">
              <div className="-rotate-90 flex-none">
                <div className="bg-[#f0f0f0] content-stretch flex items-center justify-center overflow-clip p-[6.415px] relative rounded-[4.274px] size-[21.368px]" data-name="−">
                  <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[10.684px] text-left whitespace-nowrap" data-node-id="468:1849">
                    −
                  </p>
                </div>
              </div>
            </div>
            <div className="h-[20.527px] relative shrink-0 w-[144.972px]" data-node-id="468:1850" data-name="Slider">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSlider} />
            </div>
            <div className="flex items-center justify-center relative shrink-0 size-[21.368px]" data-node-id="468:1854">
              <div className="-rotate-90 flex-none">
                <div className="bg-[#f0f0f0] content-stretch flex items-center justify-center overflow-clip p-[6.415px] relative rounded-[4.274px] size-[21.368px]" data-name="+">
                  <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[10.684px] text-left w-[5.698px]" data-node-id="468:1855">
                    +
                  </p>
                </div>
              </div>
            </div>
          </a>
        </div>
      </div>
      <div className="absolute content-stretch flex gap-[32px] items-center left-[24px] overflow-clip p-[20px] rounded-[14px] top-[555px] w-[342px]" data-node-id="485:2171" data-name="Device power row">
        <a className="[word-break:break-word] content-stretch cursor-pointer flex flex-col gap-[3px] items-start overflow-clip relative shrink-0 text-left w-[210px] whitespace-nowrap" data-node-id="I485:2171;485:2151" data-name="Control label">
          <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] relative shrink-0 text-[#202d25] text-[16px]" data-node-id="I485:2171;485:2151;394:988">
            기기 전원
          </p>
          <p className="font-['Noto_Sans_KR:Regular'] font-normal leading-[14px] relative shrink-0 text-[#59665d] text-[11px] tracking-[-1%]" data-node-id="I485:2171;485:2151;394:989">
            켜짐 · 작동 중
          </p>
        </a>
        <WellsControlToggle className="h-[34px] relative shrink-0 w-[60px]" />
      </div>
      <div className="absolute bg-white h-[123px] left-[344px] rounded-bl-[10px] rounded-tl-[10px] shadow-[0px_4px_4px_0px_#0000001a] top-[109px] w-[46px]" data-node-id="468:1859" />
      <a className="absolute content-stretch cursor-pointer flex flex-col gap-[8px] items-center left-[349px] top-[122px] w-[36px]" data-node-id="468:1860">
        <p className="[word-break:break-word] font-['Pretendard:SemiBold'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[#117539] text-[12px] text-center w-[min-content]" data-node-id="468:1861">
          온도
        </p>
        <div className="h-0 relative shrink-0 w-[36px]" data-node-id="468:1862">
          <div className="absolute inset-[-0.25px_0]">
            <img alt="" className="block max-w-none size-full" src={imgVector15} />
          </div>
        </div>
      </a>
      <WellsControlMetricLabel className="absolute content-stretch cursor-pointer flex flex-col gap-[8px] items-center left-[349px] top-[162px] w-[36px]" />
      <WellsControlMetricLabel className="absolute content-stretch cursor-pointer flex flex-col items-center left-[349px] top-[200px] w-[36px]" type="Water base" />
      <div className="absolute left-[352px] size-[4px] top-[121px]" data-node-id="468:1865">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
      </div>
      <p className="[word-break:break-word] absolute font-['Pretendard:Regular'] leading-[18px] left-[calc(50%-95px)] not-italic text-[#59665d] text-[14px] top-[505px] tracking-[-1%] whitespace-nowrap" data-node-id="468:1866">
        ＋ / − 버튼으로 온도를 조절하세요.
      </p>
    </div>
  );
}

return Component121C;
})();
// 온도 설정 (2) 23°C [모바일] · Figma 468:1887
const S468_1887 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const imgVector14 = `${assetPathPrefix}/9ba4405b254598b3.svg`;
const imgTypePower60 = `${assetPathPrefix}/cbc63a0846659d24.svg`;
const imgAmbientRing = `${assetPathPrefix}/6758a438ab242d4f.svg`;
const imgSlider = `${assetPathPrefix}/3582c73345d3b41c.svg`;
const imgVector15 = `${assetPathPrefix}/9c8cea738006ca19.svg`;
const imgEllipse1 = `${assetPathPrefix}/36ecad67d20de21c.svg`;

type WellsControlMetricLabelProps = {
  className?: string;
  type?: "Lighting base" | "Water base";
};

function WellsControlMetricLabel({ className, type = "Lighting base" }: WellsControlMetricLabelProps) {
  const isWaterBase = type === "Water base";
  return (
    <div className={className || `content-stretch flex flex-col items-center relative w-[36px] ${isWaterBase ? "" : "gap-[8px]"}`} id={isWaterBase ? "node-394_959" : "node-394_953"}>
      <p className={`[word-break:break-word] font-["Pretendard:Medium"] leading-[1.5] not-italic relative shrink-0 text-[#202d25] text-[12px] text-center ${isWaterBase ? "w-full" : "min-w-full w-[min-content]"}`} id={isWaterBase ? "node-394_958" : "node-394_951"}>
        {isWaterBase ? "급수" : "조명"}
      </p>
      {type === "Lighting base" && (
        <div className="h-0 relative shrink-0 w-[36px]" data-node-id="394:952">
          <div className="absolute inset-[-0.25px_0]">
            <img alt="" className="block max-w-none size-full" src={imgVector14} />
          </div>
        </div>
      )}
    </div>
  );
}

type WellsControlToggleProps = {
  className?: string;
  type?: "Power 60";
};

function WellsControlToggle({ className, type = "Power 60" }: WellsControlToggleProps) {
  return (
    <div className={className || "h-[34px] relative w-[60px]"} data-node-id="394:996">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTypePower60} />
    </div>
  );
}

type WellsControlHelperCaptionProps = {
  className?: string;
  type?: "Caption";
};

function WellsControlHelperCaption({ className, type = "Caption" }: WellsControlHelperCaptionProps) {
  return (
    <div className={className || "content-stretch flex flex-col items-center overflow-clip relative w-[342px]"} data-node-id="394:927">
      <p className="[word-break:break-word] font-['Pretendard:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#59665d] text-[13px] whitespace-nowrap" data-node-id="394:926">
        원하는 순간, 간편하게 ON / OFF
      </p>
    </div>
  );
}

function WellsControlWiFiStatus({ className }: { className?: string }) {
  return (
    <div className={className || "[word-break:break-word] content-stretch flex gap-[6px] items-start justify-center overflow-clip relative w-[79px] whitespace-nowrap"} data-node-id="394:908" data-name="Wells / Control / Wi-Fi Status">
      <p className="font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#117539] text-[10px]" data-node-id="394:906">
        ●
      </p>
      <p className="font-['Pretendard:Regular'] leading-[18px] not-italic relative shrink-0 text-[#59665d] text-[12px] tracking-[-1%]" data-node-id="394:907">
        Wi-Fi 연결됨
      </p>
    </div>
  );
}

function WellsControlDeviceHeading({ className }: { className?: string }) {
  return (
    <div className={className || "[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start leading-[1.5] not-italic overflow-clip relative w-[342px] whitespace-nowrap"} data-node-id="394:901" data-name="Wells / Control / Device Heading">
      <p className="font-['Pretendard:Bold'] relative shrink-0 text-[#202d25] text-[26px]" data-node-id="394:899">
        우리 집 미니팜
      </p>
      <p className="font-['Pretendard:Regular'] relative shrink-0 text-[#59665d] text-[13px]" data-node-id="394:900">
        작은 텃밭을 손끝으로 돌보세요.
      </p>
    </div>
  );
}

type WellsNavigationBackControlProps = {
  className?: string;
  type?: "Compact 24";
};

function WellsNavigationBackControl({ className, type = "Compact 24" }: WellsNavigationBackControlProps) {
  return (
    <div className={className || "content-stretch flex items-center overflow-clip p-[8px] relative w-[24px]"} data-node-id="394:894">
      <p className="[word-break:break-word] font-['Noto_Sans_KR:Bold'] font-bold leading-[28px] relative shrink-0 text-[#202d25] text-[22px] tracking-[-1%] whitespace-nowrap" data-node-id="394:893">
        ‹
      </p>
    </div>
  );
}

function Component223C() {
  return (
    <div className="bg-[var(--color-white,white)] relative size-full" data-node-id="468:1887" data-name="온도 설정 (2) 23°C [모바일]">
      <WellsNavigationBackControl className="absolute content-stretch cursor-pointer flex items-center left-[24px] overflow-clip p-[8px] top-[24px] w-[24px]" />
      <p className="[word-break:break-word] absolute font-['Pretendard:Bold'] leading-[1.5] left-[154px] not-italic text-[#202d25] text-[18px] top-[35px] whitespace-nowrap" data-node-id="468:1889">
        스마트 제어
      </p>
      <WellsControlDeviceHeading className="[word-break:break-word] absolute content-stretch flex flex-col gap-[4px] items-start leading-[1.5] left-[24px] not-italic overflow-clip top-[102px] w-[342px] whitespace-nowrap" />
      <WellsControlWiFiStatus className="[word-break:break-word] absolute content-stretch flex gap-[6px] items-start justify-center left-[24px] overflow-clip top-[179px] w-[79px] whitespace-nowrap" />
      <WellsControlHelperCaption className="absolute content-stretch flex flex-col items-center left-[24px] overflow-clip top-[683px] w-[342px]" />
      <div className="absolute h-[278px] left-[24px] top-[221px] w-[342px]" data-node-id="468:1893" data-name="Power control">
        <div className="absolute left-[44px] size-[254px] top-[5px]" data-node-id="468:1894" data-name="Ambient ring">
          <div className="absolute inset-[-5.51%_-11.81%_-18.11%_-11.81%]">
            <img alt="" className="block max-w-none size-full" src={imgAmbientRing} />
          </div>
        </div>
        <div className="absolute bg-white left-[62px] overflow-clip rounded-[109px] shadow-[0px_10px_24px_0px_#1a4d331a] size-[218px] top-[23px]" data-node-id="468:1895" data-name="전원 버튼">
          <div className="absolute content-stretch flex flex-col items-center left-0 overflow-clip top-[10px] w-[218px]" data-node-id="I468:1895;394:1037" data-name="Power status">
            <div className="[word-break:break-word] content-stretch drop-shadow-[0px_12px_14px_#1a4d331f] flex flex-col items-center justify-center leading-[1.5] overflow-clip relative rounded-[99px] shrink-0 size-[198px]" data-node-id="I468:1895;394:1038" data-name="Setting value">
              <p className="font-['Pretendard:Regular'] not-italic relative shrink-0 text-[#59665d] text-[14px] whitespace-nowrap" data-node-id="I468:1895;394:1039">
                설정 온도
              </p>
              <div className="content-stretch flex gap-[5px] items-center justify-center overflow-clip relative shrink-0 text-[color:var(--color-leaf-900,#14452b)] w-[170px] whitespace-nowrap" data-node-id="I468:1895;394:1040" data-name="Value and unit">
                <p className="font-['Noto_Sans_KR:Bold'] font-bold relative shrink-0 text-[48px]" data-node-id="I468:1895;394:1041">
                  23
                </p>
                <p className="font-['Noto_Sans_KR:Medium'] font-medium relative shrink-0 text-[25px]" data-node-id="I468:1895;394:1042">
                  °C
                </p>
              </div>
              <p className="font-['Pretendard:Regular'] not-italic relative shrink-0 text-[#59665d] text-[12px] whitespace-pre" data-node-id="I468:1895;394:1043">{`현재 온도  23°C`}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[203px] items-center justify-center left-[344px] top-[314px] w-[21.368px]" data-node-id="468:1896">
        <div className="flex-none rotate-90">
          <a className="content-stretch cursor-pointer flex gap-[7.698px] items-center overflow-clip relative w-[203px]" data-name="Adjustment">
            <div className="flex items-center justify-center relative shrink-0 size-[21.368px]" data-node-id="468:1897">
              <div className="-rotate-90 flex-none">
                <div className="bg-[#f0f0f0] content-stretch flex items-center justify-center overflow-clip p-[6.415px] relative rounded-[4.274px] size-[21.368px]" data-name="−">
                  <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[10.684px] text-left whitespace-nowrap" data-node-id="468:1898">
                    −
                  </p>
                </div>
              </div>
            </div>
            <div className="h-[20.527px] relative shrink-0 w-[144.972px]" data-node-id="468:1899" data-name="Slider">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSlider} />
            </div>
            <div className="flex items-center justify-center relative shrink-0 size-[21.368px]" data-node-id="468:1903">
              <div className="-rotate-90 flex-none">
                <div className="bg-[#f0f0f0] content-stretch flex items-center justify-center overflow-clip p-[6.415px] relative rounded-[4.274px] size-[21.368px]" data-name="+">
                  <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[10.684px] text-left w-[5.698px]" data-node-id="468:1904">
                    +
                  </p>
                </div>
              </div>
            </div>
          </a>
        </div>
      </div>
      <div className="absolute content-stretch flex gap-[32px] items-center left-[24px] overflow-clip p-[20px] rounded-[14px] top-[555px] w-[342px]" data-node-id="485:2178" data-name="Device power row">
        <a className="[word-break:break-word] content-stretch cursor-pointer flex flex-col gap-[3px] items-start overflow-clip relative shrink-0 text-left w-[210px] whitespace-nowrap" data-node-id="I485:2178;485:2151" data-name="Control label">
          <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] relative shrink-0 text-[#202d25] text-[16px]" data-node-id="I485:2178;485:2151;394:988">
            기기 전원
          </p>
          <p className="font-['Noto_Sans_KR:Regular'] font-normal leading-[14px] relative shrink-0 text-[#59665d] text-[11px] tracking-[-1%]" data-node-id="I485:2178;485:2151;394:989">
            켜짐 · 작동 중
          </p>
        </a>
        <WellsControlToggle className="h-[34px] relative shrink-0 w-[60px]" />
      </div>
      <div className="absolute bg-white h-[123px] left-[344px] rounded-bl-[10px] rounded-tl-[10px] shadow-[0px_4px_4px_0px_#0000001a] top-[109px] w-[46px]" data-node-id="468:1908" />
      <a className="absolute content-stretch cursor-pointer flex flex-col gap-[8px] items-center left-[349px] top-[122px] w-[36px]" data-node-id="468:1909">
        <p className="[word-break:break-word] font-['Pretendard:SemiBold'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[#117539] text-[12px] text-center w-[min-content]" data-node-id="468:1910">
          온도
        </p>
        <div className="h-0 relative shrink-0 w-[36px]" data-node-id="468:1911">
          <div className="absolute inset-[-0.25px_0]">
            <img alt="" className="block max-w-none size-full" src={imgVector15} />
          </div>
        </div>
      </a>
      <WellsControlMetricLabel className="absolute content-stretch cursor-pointer flex flex-col gap-[8px] items-center left-[349px] top-[162px] w-[36px]" />
      <WellsControlMetricLabel className="absolute content-stretch cursor-pointer flex flex-col items-center left-[349px] top-[200px] w-[36px]" type="Water base" />
      <div className="absolute left-[352px] size-[4px] top-[121px]" data-node-id="468:1914">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
      </div>
      <p className="[word-break:break-word] absolute font-['Pretendard:Regular'] leading-[18px] left-[calc(50%-95px)] not-italic text-[#59665d] text-[14px] top-[505px] tracking-[-1%] whitespace-nowrap" data-node-id="468:1915">
        ＋ / − 버튼으로 온도를 조절하세요.
      </p>
    </div>
  );
}

return Component223C;
})();
// 스마트 제어 · 조명 설정 [모바일] · Figma 389:13432
const S389_13432 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const imgVector14 = `${assetPathPrefix}/9c8cea738006ca19.svg`;
const img = `${assetPathPrefix}/9378a9696b0cc681.svg`;
const imgVector15 = `${assetPathPrefix}/9ba4405b254598b3.svg`;
const imgEllipse1 = `${assetPathPrefix}/36ecad67d20de21c.svg`;
const imgAmbientRing = `${assetPathPrefix}/5967a83aee23a229.svg`;
const img0 = `${assetPathPrefix}/90655b47ba63012b.svg`;
const img1 = `${assetPathPrefix}/e612b9fee008fa62.svg`;
const img2 = `${assetPathPrefix}/706fc25a16313022.svg`;
const img3 = `${assetPathPrefix}/cf9e772e163f5312.svg`;
const img4 = `${assetPathPrefix}/5503809b99c006b3.svg`;
const img5 = `${assetPathPrefix}/661a6891128f1ce4.svg`;
const img6 = `${assetPathPrefix}/fbf44d7b60ff68c9.svg`;
const img7 = `${assetPathPrefix}/7f4bb032f4ac8f72.svg`;
const img8 = `${assetPathPrefix}/c9bbb81dc8f50e5d.svg`;
const img9 = `${assetPathPrefix}/2873c0a393c1eb07.svg`;
const img10 = `${assetPathPrefix}/09e350742a247186.svg`;
const img11 = `${assetPathPrefix}/5fb08c9276a2c37f.svg`;
const img12 = `${assetPathPrefix}/eebd95790100ff63.svg`;
const img13 = `${assetPathPrefix}/f1f2c63ff7ff2550.svg`;
const img14 = `${assetPathPrefix}/39bd68a05759e540.svg`;
const img15 = `${assetPathPrefix}/41527b74c897f7c8.svg`;
const img16 = `${assetPathPrefix}/0c4cdeab3e3242f8.svg`;
const img17 = `${assetPathPrefix}/4fff3745286e40fd.svg`;
const img18 = `${assetPathPrefix}/6813e959eb5801fd.svg`;
const img19 = `${assetPathPrefix}/9194cbb6e68150ac.svg`;
const img20 = `${assetPathPrefix}/a55d8fe10f76906e.svg`;
const img21 = `${assetPathPrefix}/b7175881c2a7d250.svg`;
const img22 = `${assetPathPrefix}/e31e415c70fc06d3.svg`;
const img23 = `${assetPathPrefix}/eaa8239561c3c320.svg`;
const img24 = `${assetPathPrefix}/6dfd8584b0e6172a.svg`;
const img25 = `${assetPathPrefix}/5697cc07ee93a118.svg`;
const img26 = `${assetPathPrefix}/0a7abe9cf02d87d0.svg`;
const img27 = `${assetPathPrefix}/60e2a47b26448b61.svg`;
const img28 = `${assetPathPrefix}/9e471fba7d7839c7.svg`;
const img29 = `${assetPathPrefix}/39bd1ccd9b851787.svg`;
const img30 = `${assetPathPrefix}/fa33ab77f6141997.svg`;
const img70 = `${assetPathPrefix}/f5abe1037ba00c41.svg`;
const img71 = `${assetPathPrefix}/ba3309928c7f6331.svg`;

type WellsControlCircularIndicatorProps = {
  className?: string;
  mode?: "Lighting";
};

function WellsControlCircularIndicator({ className, mode = "Lighting" }: WellsControlCircularIndicatorProps) {
  return (
    <div className={className || "bg-white overflow-clip relative rounded-[109px] shadow-[0px_10px_24px_0px_#1a4d331a] size-[210px]"} data-node-id="394:1099">
      <div className="[word-break:break-word] absolute content-stretch drop-shadow-[0px_12px_14px_#1a4d331f] flex flex-col items-center justify-center leading-[1.5] left-[10px] overflow-clip rounded-[99px] size-[198px] top-[10px] whitespace-nowrap" data-node-id="394:1093" data-name="Setting value">
        <p className="font-['Pretendard:Regular'] not-italic relative shrink-0 text-[#59665d] text-[14px]" data-node-id="394:1094">
          조명 밝기
        </p>
        <div className="content-stretch flex gap-[5px] items-center justify-center overflow-clip relative shrink-0 text-[color:var(--color-leaf-900,#14452b)] w-[170px]" data-node-id="394:1095" data-name="Value and unit">
          <p className="font-['Noto_Sans_KR:Bold'] font-bold relative shrink-0 text-[48px]" data-node-id="394:1096">
            70
          </p>
          <p className="font-['Noto_Sans_KR:Medium'] font-medium relative shrink-0 text-[25px]" data-node-id="394:1097">
            %
          </p>
        </div>
        <p className="font-['Pretendard:Regular'] not-italic relative shrink-0 text-[#59665d] text-[12px]" data-node-id="394:1098">
          식물 성장 LED · 켜짐
        </p>
      </div>
    </div>
  );
}

type WellsControlMetricLabelProps = {
  className?: string;
  type?: "Temperature base" | "Water base";
};

function WellsControlMetricLabel({ className, type = "Temperature base" }: WellsControlMetricLabelProps) {
  const isWaterBase = type === "Water base";
  return (
    <div className={className || `content-stretch flex flex-col items-center relative w-[36px] ${isWaterBase ? "" : "gap-[8px]"}`} id={isWaterBase ? "node-394_959" : "node-394_946"}>
      <p className={`[word-break:break-word] font-["Pretendard:Medium"] leading-[1.5] not-italic relative shrink-0 text-[#202d25] text-[12px] text-center ${isWaterBase ? "w-full" : "min-w-full w-[min-content]"}`} id={isWaterBase ? "node-394_958" : "node-394_944"}>
        {isWaterBase ? "급수" : "온도"}
      </p>
      {type === "Temperature base" && (
        <div className="h-0 relative shrink-0 w-[36px]" data-node-id="394:945">
          <div className="absolute inset-[-0.25px_0]">
            <img alt="" className="block max-w-none size-full" src={imgVector14} />
          </div>
        </div>
      )}
    </div>
  );
}

function WellsDevicePowerStatusText({ className }: { className?: string }) {
  return (
    <div className={className || "[word-break:break-word] content-stretch flex flex-col gap-[3px] items-start overflow-clip relative w-[210px] whitespace-nowrap"} data-node-id="394:990" data-name="Wells / Device / Power Status Text">
      <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] relative shrink-0 text-[#202d25] text-[16px]" data-node-id="394:988">
        기기 전원
      </p>
      <p className="font-['Noto_Sans_KR:Regular'] font-normal leading-[14px] relative shrink-0 text-[#59665d] text-[11px] tracking-[-1%]" data-node-id="394:989">
        켜짐 · 작동 중
      </p>
    </div>
  );
}

type WellsControlHelperCaptionProps = {
  className?: string;
  propValue?: string;
  propValue1?: string;
  type?: "Two lines";
};

function WellsControlHelperCaption({ className, propValue = "원하는 순간, 간편하게 ON / OFF", propValue1 = "~", type = "Two lines" }: WellsControlHelperCaptionProps) {
  return (
    <div className={className || '[word-break:break-word] content-stretch flex flex-col font-["Pretendard:Regular"] gap-[4px] items-center leading-[1.5] not-italic overflow-clip relative w-[342px] whitespace-nowrap'} data-node-id="394:1077">
      <p className="relative shrink-0 text-[#59665d] text-[13px]" data-node-id="394:1075">
        {propValue}
      </p>
      <p className="relative shrink-0 text-[#117539] text-[10px]" data-node-id="394:1076">
        {propValue1}
      </p>
    </div>
  );
}

function WellsControlWiFiStatus({ className }: { className?: string }) {
  return (
    <div className={className || "[word-break:break-word] content-stretch flex gap-[6px] items-start justify-center overflow-clip relative w-[79px] whitespace-nowrap"} data-node-id="394:908" data-name="Wells / Control / Wi-Fi Status">
      <p className="font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#117539] text-[10px]" data-node-id="394:906">
        ●
      </p>
      <p className="font-['Pretendard:Regular'] leading-[18px] not-italic relative shrink-0 text-[#59665d] text-[12px] tracking-[-1%]" data-node-id="394:907">
        Wi-Fi 연결됨
      </p>
    </div>
  );
}

function WellsControlDeviceHeading({ className }: { className?: string }) {
  return (
    <div className={className || "[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start leading-[1.5] not-italic overflow-clip relative w-[342px] whitespace-nowrap"} data-node-id="394:901" data-name="Wells / Control / Device Heading">
      <p className="font-['Pretendard:Bold'] relative shrink-0 text-[#202d25] text-[26px]" data-node-id="394:899">
        우리 집 미니팜
      </p>
      <p className="font-['Pretendard:Regular'] relative shrink-0 text-[#59665d] text-[13px]" data-node-id="394:900">
        작은 텃밭을 손끝으로 돌보세요.
      </p>
    </div>
  );
}

type WellsNavigationBackControlProps = {
  className?: string;
  type?: "Compact 24";
};

function WellsNavigationBackControl({ className, type = "Compact 24" }: WellsNavigationBackControlProps) {
  return (
    <div className={className || "content-stretch flex items-center overflow-clip p-[8px] relative w-[24px]"} data-node-id="394:894">
      <p className="[word-break:break-word] font-['Noto_Sans_KR:Bold'] font-bold leading-[28px] relative shrink-0 text-[#202d25] text-[22px] tracking-[-1%] whitespace-nowrap" data-node-id="394:893">
        ‹
      </p>
    </div>
  );
}

function Component() {
  return (
    <div className="bg-[var(--color-white,white)] relative size-full" data-node-id="389:13432" data-name="스마트 제어 · 조명 설정 [모바일]">
      <WellsNavigationBackControl className="absolute content-stretch cursor-pointer flex items-center left-[24px] overflow-clip p-[8px] top-[24px] w-[24px]" />
      <p className="[word-break:break-word] absolute font-['Pretendard:Bold'] leading-[1.5] left-[calc(50%-41px)] not-italic text-[#202d25] text-[18px] top-[35px] whitespace-nowrap" data-node-id="389:13435">
        스마트 제어
      </p>
      <WellsControlDeviceHeading className="[word-break:break-word] absolute content-stretch flex flex-col gap-[4px] items-start leading-[1.5] left-[24px] not-italic overflow-clip top-[102px] w-[342px] whitespace-nowrap" />
      <WellsControlWiFiStatus className="[word-break:break-word] absolute content-stretch flex gap-[6px] items-start justify-center left-[24px] overflow-clip top-[179px] w-[79px] whitespace-nowrap" />
      <WellsControlHelperCaption className="[word-break:break-word] absolute content-stretch flex flex-col font-['Pretendard:Regular'] gap-[4px] items-center leading-[1.5] left-[24px] not-italic overflow-clip top-[683px] w-[342px] whitespace-nowrap" />
      <div className="absolute content-stretch flex gap-[32px] items-center left-[24px] overflow-clip p-[20px] rounded-[14px] top-[555px] w-[342px]" data-node-id="485:2185" data-name="Device power row">
        <WellsDevicePowerStatusText className="[word-break:break-word] content-stretch flex flex-col gap-[3px] items-start overflow-clip relative shrink-0 w-[210px] whitespace-nowrap" />
        <a className="block cursor-pointer h-[34px] relative shrink-0 w-[60px]" data-node-id="I485:2185;485:2152" data-name="전원 스위치">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={img} />
        </a>
      </div>
      <div className="absolute bg-white h-[123px] left-[344px] rounded-bl-[10px] rounded-tl-[10px] shadow-[0px_4px_4px_0px_#0000001a] top-[109px] w-[46px]" data-node-id="389:13451" />
      <WellsControlMetricLabel className="absolute content-stretch cursor-pointer flex flex-col gap-[8px] items-center left-[349px] top-[122px] w-[36px]" />
      <a className="absolute content-stretch cursor-pointer flex flex-col gap-[8px] items-center left-[349px] top-[162px] w-[36px]" data-node-id="389:13455">
        <p className="[word-break:break-word] font-['Pretendard:SemiBold'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[#117539] text-[12px] text-center w-[min-content]" data-node-id="389:13456">
          조명
        </p>
        <div className="h-0 relative shrink-0 w-[36px]" data-node-id="389:13457">
          <div className="absolute inset-[-0.25px_0]">
            <img alt="" className="block max-w-none size-full" src={imgVector15} />
          </div>
        </div>
      </a>
      <WellsControlMetricLabel className="absolute content-stretch cursor-pointer flex flex-col items-center left-[349px] top-[200px] w-[36px]" type="Water base" />
      <div className="absolute left-[352px] size-[4px] top-[161px]" data-node-id="389:13460">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
      </div>
      <div className="absolute h-[310px] left-[24px] top-[214px] w-[342px]" data-node-id="389:13461" data-name="Power control">
        <div className="absolute left-[48px] size-[246px] top-[16px]" data-node-id="389:13462" data-name="Ambient ring">
          <div className="absolute inset-[-6.1%_-12.2%_-18.29%_-12.2%]">
            <img alt="" className="block max-w-none size-full" src={imgAmbientRing} />
          </div>
        </div>
        <WellsControlCircularIndicator className="absolute bg-white block cursor-pointer left-[66px] overflow-clip rounded-[109px] shadow-[0px_10px_24px_0px_#1a4d331a] size-[210px] top-[34px]" />
        <div className="absolute left-[66.35px] size-[5.657px] top-[237.99px]" data-node-id="389:13470" data-name="회전 눈금 0">
          <div className="absolute inset-[-11.25%]">
            <img alt="" className="block max-w-none size-full" src={img0} />
          </div>
        </div>
        <div className="absolute h-[2.351px] left-[54.5px] top-[221.29px] w-[3.236px]" data-node-id="389:13471" data-name="회전 눈금 1">
          <div className="absolute inset-[-17.2%_-9.08%]">
            <img alt="" className="block max-w-none size-full" src={img1} />
          </div>
        </div>
        <div className="absolute h-[1.816px] left-[42.7px] top-[202.56px] w-[3.564px]" data-node-id="389:13472" data-name="회전 눈금 2">
          <div className="absolute inset-[-24.53%_-6.37%]">
            <img alt="" className="block max-w-none size-full" src={img2} />
          </div>
        </div>
        <div className="absolute h-[1.236px] left-[34.05px] top-[182.26px] w-[3.804px]" data-node-id="389:13473" data-name="회전 눈금 3">
          <div className="absolute inset-[-38.47%_-4.06%]">
            <img alt="" className="block max-w-none size-full" src={img3} />
          </div>
        </div>
        <div className="absolute h-[0.626px] left-[28.77px] top-[160.9px] w-[3.951px]" data-node-id="389:13474" data-name="회전 눈금 4">
          <div className="absolute inset-[-78.92%_-1.98%]">
            <img alt="" className="block max-w-none size-full" src={img4} />
          </div>
        </div>
        <div className="absolute h-0 left-[23px] top-[139px] w-[8px]" data-node-id="389:13475" data-name="회전 눈금 5">
          <div className="absolute inset-[-0.9px_0]">
            <img alt="" className="block max-w-none size-full" src={img5} />
          </div>
        </div>
        <div className="absolute h-[0.626px] left-[28.77px] top-[116.47px] w-[3.951px]" data-node-id="389:13476" data-name="회전 눈금 6">
          <div className="absolute inset-[-78.92%_-1.98%]">
            <img alt="" className="block max-w-none size-full" src={img6} />
          </div>
        </div>
        <div className="absolute h-[1.236px] left-[34.05px] top-[94.5px] w-[3.804px]" data-node-id="389:13477" data-name="회전 눈금 7">
          <div className="absolute inset-[-38.47%_-4.06%]">
            <img alt="" className="block max-w-none size-full" src={img7} />
          </div>
        </div>
        <div className="absolute h-[1.816px] left-[42.7px] top-[73.63px] w-[3.564px]" data-node-id="389:13478" data-name="회전 눈금 8">
          <div className="absolute inset-[-24.53%_-6.37%]">
            <img alt="" className="block max-w-none size-full" src={img8} />
          </div>
        </div>
        <div className="absolute h-[2.351px] left-[54.5px] top-[54.36px] w-[3.236px]" data-node-id="389:13479" data-name="회전 눈금 9">
          <div className="absolute inset-[-17.2%_-9.08%]">
            <img alt="" className="block max-w-none size-full" src={img9} />
          </div>
        </div>
        <div className="absolute left-[66.35px] size-[5.657px] top-[34.35px]" data-node-id="389:13480" data-name="회전 눈금 10">
          <div className="absolute inset-[-11.25%]">
            <img alt="" className="block max-w-none size-full" src={img10} />
          </div>
        </div>
        <div className="absolute h-[3.236px] left-[86.36px] top-[22.5px] w-[2.351px]" data-node-id="389:13481" data-name="회전 눈금 11">
          <div className="absolute inset-[-9.08%_-17.2%]">
            <img alt="" className="block max-w-none size-full" src={img11} />
          </div>
        </div>
        <div className="absolute h-[3.564px] left-[105.63px] top-[10.7px] w-[1.816px]" data-node-id="389:13482" data-name="회전 눈금 12">
          <div className="absolute inset-[-6.37%_-24.53%]">
            <img alt="" className="block max-w-none size-full" src={img12} />
          </div>
        </div>
        <div className="absolute h-[3.804px] left-[126.5px] top-[2.05px] w-[1.236px]" data-node-id="389:13483" data-name="회전 눈금 13">
          <div className="absolute inset-[-4.06%_-38.47%]">
            <img alt="" className="block max-w-none size-full" src={img13} />
          </div>
        </div>
        <div className="absolute h-[3.951px] left-[148.47px] top-[-3.23px] w-[0.626px]" data-node-id="389:13484" data-name="회전 눈금 14">
          <div className="absolute inset-[-1.98%_-78.92%]">
            <img alt="" className="block max-w-none size-full" src={img14} />
          </div>
        </div>
        <div className="absolute h-[8px] left-[171px] top-[-9px] w-0" data-node-id="389:13485" data-name="회전 눈금 15">
          <div className="absolute inset-[0_-0.9px]">
            <img alt="" className="block max-w-none size-full" src={img15} />
          </div>
        </div>
        <div className="absolute h-[3.951px] left-[192.9px] top-[-3.23px] w-[0.626px]" data-node-id="389:13486" data-name="회전 눈금 16">
          <div className="absolute inset-[-1.98%_-78.92%]">
            <img alt="" className="block max-w-none size-full" src={img16} />
          </div>
        </div>
        <div className="absolute h-[3.804px] left-[214.26px] top-[2.05px] w-[1.236px]" data-node-id="389:13487" data-name="회전 눈금 17">
          <div className="absolute inset-[-4.06%_-38.47%]">
            <img alt="" className="block max-w-none size-full" src={img17} />
          </div>
        </div>
        <div className="absolute h-[3.564px] left-[234.56px] top-[10.7px] w-[1.816px]" data-node-id="389:13488" data-name="회전 눈금 18">
          <div className="absolute inset-[-6.37%_-24.53%]">
            <img alt="" className="block max-w-none size-full" src={img18} />
          </div>
        </div>
        <div className="absolute h-[3.236px] left-[253.29px] top-[22.5px] w-[2.351px]" data-node-id="389:13489" data-name="회전 눈금 19">
          <div className="absolute inset-[-9.08%_-17.2%]">
            <img alt="" className="block max-w-none size-full" src={img19} />
          </div>
        </div>
        <div className="absolute left-[269.99px] size-[5.657px] top-[34.35px]" data-node-id="389:13490" data-name="회전 눈금 20">
          <div className="absolute inset-[-11.25%]">
            <img alt="" className="block max-w-none size-full" src={img20} />
          </div>
        </div>
        <div className="absolute h-[2.351px] left-[284.26px] top-[54.36px] w-[3.236px]" data-node-id="389:13491" data-name="회전 눈금 21">
          <div className="absolute inset-[-17.2%_-9.08%]">
            <img alt="" className="block max-w-none size-full" src={img21} />
          </div>
        </div>
        <div className="absolute h-[1.816px] left-[295.74px] top-[73.63px] w-[3.564px]" data-node-id="389:13492" data-name="회전 눈금 22">
          <div className="absolute inset-[-24.53%_-6.37%]">
            <img alt="" className="block max-w-none size-full" src={img22} />
          </div>
        </div>
        <div className="absolute h-[1.236px] left-[304.15px] top-[94.5px] w-[3.804px]" data-node-id="389:13493" data-name="회전 눈금 23">
          <div className="absolute inset-[-38.47%_-4.06%]">
            <img alt="" className="block max-w-none size-full" src={img23} />
          </div>
        </div>
        <div className="absolute h-[0.626px] left-[309.28px] top-[116.47px] w-[3.951px]" data-node-id="389:13494" data-name="회전 눈금 24">
          <div className="absolute inset-[-78.92%_-1.98%]">
            <img alt="" className="block max-w-none size-full" src={img24} />
          </div>
        </div>
        <div className="absolute h-0 left-[311px] top-[139px] w-[8px]" data-node-id="389:13495" data-name="회전 눈금 25">
          <div className="absolute inset-[-0.9px_0]">
            <img alt="" className="block max-w-none size-full" src={img25} />
          </div>
        </div>
        <div className="absolute h-[0.626px] left-[309.28px] top-[160.9px] w-[3.951px]" data-node-id="389:13496" data-name="회전 눈금 26">
          <div className="absolute inset-[-78.92%_-1.98%]">
            <img alt="" className="block max-w-none size-full" src={img26} />
          </div>
        </div>
        <div className="absolute h-[1.236px] left-[304.15px] top-[182.26px] w-[3.804px]" data-node-id="389:13497" data-name="회전 눈금 27">
          <div className="absolute inset-[-38.47%_-4.06%]">
            <img alt="" className="block max-w-none size-full" src={img27} />
          </div>
        </div>
        <div className="absolute h-[1.816px] left-[295.74px] top-[202.56px] w-[3.564px]" data-node-id="389:13498" data-name="회전 눈금 28">
          <div className="absolute inset-[-24.53%_-6.37%]">
            <img alt="" className="block max-w-none size-full" src={img28} />
          </div>
        </div>
        <div className="absolute h-[2.351px] left-[284.26px] top-[221.29px] w-[3.236px]" data-node-id="389:13499" data-name="회전 눈금 29">
          <div className="absolute inset-[-17.2%_-9.08%]">
            <img alt="" className="block max-w-none size-full" src={img29} />
          </div>
        </div>
        <div className="absolute left-[269.99px] size-[5.657px] top-[237.99px]" data-node-id="389:13500" data-name="회전 눈금 30">
          <div className="absolute inset-[-11.25%]">
            <img alt="" className="block max-w-none size-full" src={img30} />
          </div>
        </div>
        <div className="absolute left-[40px] size-[262px] top-[8px]" data-node-id="389:13501" data-name="밝기 70% · 회전 트랙">
          <div className="absolute inset-[0_9.55%_14.64%_0]">
            <img alt="" className="block max-w-none size-full" src={img70} />
          </div>
        </div>
        <div className="absolute left-[267.67px] size-[17px] top-[54.09px]" data-node-id="389:13502" data-name="회전 핸들 · 70% 위치">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={img71} />
        </div>
        <a className="-translate-x-1/2 [word-break:break-word] absolute block cursor-pointer font-['Noto_Sans_KR:Regular'] font-normal h-[18px] leading-[0] left-[67px] text-[#596b61] text-[11px] text-center top-[245px] w-[40px]" data-node-id="389:13503">
          <p className="leading-[normal]">0%</p>
        </a>
        <a className="-translate-x-1/2 [word-break:break-word] absolute block cursor-pointer font-['Noto_Sans_KR:Regular'] font-normal h-[18px] leading-[0] left-[275px] text-[#596b61] text-[11px] text-center top-[245px] w-[40px]" data-node-id="389:13504">
          <p className="leading-[normal]">100%</p>
        </a>
        <p className="[word-break:break-word] absolute font-['Pretendard:Regular'] leading-[18px] left-[calc(50%-91px)] not-italic text-[#59665d] text-[14px] top-[291px] tracking-[-1%] whitespace-nowrap" data-node-id="389:13505">
          다이얼을 돌려 밝기를 조절하세요.
        </p>
      </div>
    </div>
  );
}

return Component;
})();
// 조명 밝기 (1)  0% [모바일] · Figma 469:1632
const S469_1632 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const imgVector14 = `${assetPathPrefix}/9c8cea738006ca19.svg`;
const imgTypePower60 = `${assetPathPrefix}/cbc63a0846659d24.svg`;
const imgVector15 = `${assetPathPrefix}/9ba4405b254598b3.svg`;
const imgEllipse1 = `${assetPathPrefix}/36ecad67d20de21c.svg`;
const imgAmbientRing = `${assetPathPrefix}/5967a83aee23a229.svg`;
const img0 = `${assetPathPrefix}/90655b47ba63012b.svg`;
const img1 = `${assetPathPrefix}/e612b9fee008fa62.svg`;
const img2 = `${assetPathPrefix}/706fc25a16313022.svg`;
const img3 = `${assetPathPrefix}/cf9e772e163f5312.svg`;
const img4 = `${assetPathPrefix}/5503809b99c006b3.svg`;
const img5 = `${assetPathPrefix}/661a6891128f1ce4.svg`;
const img6 = `${assetPathPrefix}/fbf44d7b60ff68c9.svg`;
const img7 = `${assetPathPrefix}/7f4bb032f4ac8f72.svg`;
const img8 = `${assetPathPrefix}/c9bbb81dc8f50e5d.svg`;
const img9 = `${assetPathPrefix}/2873c0a393c1eb07.svg`;
const img10 = `${assetPathPrefix}/09e350742a247186.svg`;
const img11 = `${assetPathPrefix}/5fb08c9276a2c37f.svg`;
const img12 = `${assetPathPrefix}/eebd95790100ff63.svg`;
const img13 = `${assetPathPrefix}/f1f2c63ff7ff2550.svg`;
const img14 = `${assetPathPrefix}/39bd68a05759e540.svg`;
const img15 = `${assetPathPrefix}/41527b74c897f7c8.svg`;
const img16 = `${assetPathPrefix}/0c4cdeab3e3242f8.svg`;
const img17 = `${assetPathPrefix}/4fff3745286e40fd.svg`;
const img18 = `${assetPathPrefix}/6813e959eb5801fd.svg`;
const img19 = `${assetPathPrefix}/9194cbb6e68150ac.svg`;
const img20 = `${assetPathPrefix}/a55d8fe10f76906e.svg`;
const img21 = `${assetPathPrefix}/b7175881c2a7d250.svg`;
const img22 = `${assetPathPrefix}/e31e415c70fc06d3.svg`;
const img23 = `${assetPathPrefix}/eaa8239561c3c320.svg`;
const img24 = `${assetPathPrefix}/6dfd8584b0e6172a.svg`;
const img25 = `${assetPathPrefix}/5697cc07ee93a118.svg`;
const img26 = `${assetPathPrefix}/0a7abe9cf02d87d0.svg`;
const img27 = `${assetPathPrefix}/60e2a47b26448b61.svg`;
const img28 = `${assetPathPrefix}/9e471fba7d7839c7.svg`;
const img29 = `${assetPathPrefix}/39bd1ccd9b851787.svg`;
const img30 = `${assetPathPrefix}/fa33ab77f6141997.svg`;
const img31 = `${assetPathPrefix}/527324ab3696e367.svg`;
const img32 = `${assetPathPrefix}/450303ffb12f6997.svg`;

type WellsControlMetricLabelProps = {
  className?: string;
  type?: "Temperature base" | "Water base";
};

function WellsControlMetricLabel({ className, type = "Temperature base" }: WellsControlMetricLabelProps) {
  const isWaterBase = type === "Water base";
  return (
    <div className={className || `content-stretch flex flex-col items-center relative w-[36px] ${isWaterBase ? "" : "gap-[8px]"}`} id={isWaterBase ? "node-394_959" : "node-394_946"}>
      <p className={`[word-break:break-word] font-["Pretendard:Medium"] leading-[1.5] not-italic relative shrink-0 text-[#202d25] text-[12px] text-center ${isWaterBase ? "w-full" : "min-w-full w-[min-content]"}`} id={isWaterBase ? "node-394_958" : "node-394_944"}>
        {isWaterBase ? "급수" : "온도"}
      </p>
      {type === "Temperature base" && (
        <div className="h-0 relative shrink-0 w-[36px]" data-node-id="394:945">
          <div className="absolute inset-[-0.25px_0]">
            <img alt="" className="block max-w-none size-full" src={imgVector14} />
          </div>
        </div>
      )}
    </div>
  );
}

type WellsControlToggleProps = {
  className?: string;
  type?: "Power 60";
};

function WellsControlToggle({ className, type = "Power 60" }: WellsControlToggleProps) {
  return (
    <div className={className || "h-[34px] relative w-[60px]"} data-node-id="394:996">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTypePower60} />
    </div>
  );
}

type WellsControlHelperCaptionProps = {
  className?: string;
  propValue?: string;
  propValue1?: string;
  type?: "Two lines";
};

function WellsControlHelperCaption({ className, propValue = "원하는 순간, 간편하게 ON / OFF", propValue1 = "~", type = "Two lines" }: WellsControlHelperCaptionProps) {
  return (
    <div className={className || '[word-break:break-word] content-stretch flex flex-col font-["Pretendard:Regular"] gap-[4px] items-center leading-[1.5] not-italic overflow-clip relative w-[342px] whitespace-nowrap'} data-node-id="394:1077">
      <p className="relative shrink-0 text-[#59665d] text-[13px]" data-node-id="394:1075">
        {propValue}
      </p>
      <p className="relative shrink-0 text-[#117539] text-[10px]" data-node-id="394:1076">
        {propValue1}
      </p>
    </div>
  );
}

function WellsControlWiFiStatus({ className }: { className?: string }) {
  return (
    <div className={className || "[word-break:break-word] content-stretch flex gap-[6px] items-start justify-center overflow-clip relative w-[79px] whitespace-nowrap"} data-node-id="394:908" data-name="Wells / Control / Wi-Fi Status">
      <p className="font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#117539] text-[10px]" data-node-id="394:906">
        ●
      </p>
      <p className="font-['Pretendard:Regular'] leading-[18px] not-italic relative shrink-0 text-[#59665d] text-[12px] tracking-[-1%]" data-node-id="394:907">
        Wi-Fi 연결됨
      </p>
    </div>
  );
}

function WellsControlDeviceHeading({ className }: { className?: string }) {
  return (
    <div className={className || "[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start leading-[1.5] not-italic overflow-clip relative w-[342px] whitespace-nowrap"} data-node-id="394:901" data-name="Wells / Control / Device Heading">
      <p className="font-['Pretendard:Bold'] relative shrink-0 text-[#202d25] text-[26px]" data-node-id="394:899">
        우리 집 미니팜
      </p>
      <p className="font-['Pretendard:Regular'] relative shrink-0 text-[#59665d] text-[13px]" data-node-id="394:900">
        작은 텃밭을 손끝으로 돌보세요.
      </p>
    </div>
  );
}

type WellsNavigationBackControlProps = {
  className?: string;
  type?: "Compact 24";
};

function WellsNavigationBackControl({ className, type = "Compact 24" }: WellsNavigationBackControlProps) {
  return (
    <div className={className || "content-stretch flex items-center overflow-clip p-[8px] relative w-[24px]"} data-node-id="394:894">
      <p className="[word-break:break-word] font-['Noto_Sans_KR:Bold'] font-bold leading-[28px] relative shrink-0 text-[#202d25] text-[22px] tracking-[-1%] whitespace-nowrap" data-node-id="394:893">
        ‹
      </p>
    </div>
  );
}

function Component() {
  return (
    <div className="bg-[var(--color-white,white)] relative size-full" data-node-id="469:1632" data-name="조명 밝기 (1)  0% [모바일]">
      <WellsNavigationBackControl className="absolute content-stretch cursor-pointer flex items-center left-[24px] overflow-clip p-[8px] top-[24px] w-[24px]" />
      <p className="[word-break:break-word] absolute font-['Pretendard:Bold'] leading-[1.5] left-[calc(50%-41px)] not-italic text-[#202d25] text-[18px] top-[35px] whitespace-nowrap" data-node-id="469:1634">
        스마트 제어
      </p>
      <WellsControlDeviceHeading className="[word-break:break-word] absolute content-stretch flex flex-col gap-[4px] items-start leading-[1.5] left-[24px] not-italic overflow-clip top-[102px] w-[342px] whitespace-nowrap" />
      <WellsControlWiFiStatus className="[word-break:break-word] absolute content-stretch flex gap-[6px] items-start justify-center left-[24px] overflow-clip top-[179px] w-[79px] whitespace-nowrap" />
      <WellsControlHelperCaption className="[word-break:break-word] absolute content-stretch flex flex-col font-['Pretendard:Regular'] gap-[4px] items-center leading-[1.5] left-[24px] not-italic overflow-clip top-[683px] w-[342px] whitespace-nowrap" />
      <div className="absolute content-stretch flex gap-[32px] items-center left-[24px] overflow-clip p-[20px] rounded-[14px] top-[555px] w-[342px]" data-node-id="485:2192" data-name="Device power row">
        <a className="[word-break:break-word] content-stretch cursor-pointer flex flex-col gap-[3px] items-start overflow-clip relative shrink-0 text-left w-[210px] whitespace-nowrap" data-node-id="I485:2192;485:2151" data-name="Control label">
          <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] relative shrink-0 text-[#202d25] text-[16px]" data-node-id="I485:2192;485:2151;394:988">
            기기 전원
          </p>
          <p className="font-['Noto_Sans_KR:Regular'] font-normal leading-[14px] relative shrink-0 text-[#59665d] text-[11px] tracking-[-1%]" data-node-id="I485:2192;485:2151;394:989">
            켜짐 · 작동 중
          </p>
        </a>
        <WellsControlToggle className="h-[34px] relative shrink-0 w-[60px]" />
      </div>
      <div className="absolute bg-white h-[123px] left-[344px] rounded-bl-[10px] rounded-tl-[10px] shadow-[0px_4px_4px_0px_#0000001a] top-[109px] w-[46px]" data-node-id="469:1641" />
      <WellsControlMetricLabel className="absolute content-stretch cursor-pointer flex flex-col gap-[8px] items-center left-[349px] top-[122px] w-[36px]" />
      <a className="absolute content-stretch cursor-pointer flex flex-col gap-[8px] items-center left-[349px] top-[162px] w-[36px]" data-node-id="469:1643">
        <p className="[word-break:break-word] font-['Pretendard:SemiBold'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[#117539] text-[12px] text-center w-[min-content]" data-node-id="469:1644">
          조명
        </p>
        <div className="h-0 relative shrink-0 w-[36px]" data-node-id="469:1645">
          <div className="absolute inset-[-0.25px_0]">
            <img alt="" className="block max-w-none size-full" src={imgVector15} />
          </div>
        </div>
      </a>
      <WellsControlMetricLabel className="absolute content-stretch cursor-pointer flex flex-col items-center left-[349px] top-[200px] w-[36px]" type="Water base" />
      <div className="absolute left-[352px] size-[4px] top-[161px]" data-node-id="469:1647">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
      </div>
      <div className="absolute h-[310px] left-[24px] top-[214px] w-[342px]" data-node-id="469:1648" data-name="Power control">
        <div className="absolute left-[48px] size-[246px] top-[16px]" data-node-id="469:1649" data-name="Ambient ring">
          <div className="absolute inset-[-6.1%_-12.2%_-18.29%_-12.2%]">
            <img alt="" className="block max-w-none size-full" src={imgAmbientRing} />
          </div>
        </div>
        <div className="absolute bg-white left-[66px] overflow-clip rounded-[109px] shadow-[0px_10px_24px_0px_#1a4d331a] size-[210px] top-[34px]" data-node-id="469:1650" data-name="전원 버튼">
          <div className="[word-break:break-word] absolute content-stretch drop-shadow-[0px_12px_14px_#1a4d331f] flex flex-col items-center justify-center leading-[1.5] left-[10px] overflow-clip rounded-[99px] size-[198px] top-[10px] whitespace-nowrap" data-node-id="I469:1650;394:1093" data-name="Setting value">
            <p className="font-['Pretendard:Regular'] not-italic relative shrink-0 text-[#59665d] text-[14px]" data-node-id="I469:1650;394:1094">
              조명 밝기
            </p>
            <div className="content-stretch flex gap-[5px] items-center justify-center overflow-clip relative shrink-0 text-[color:var(--color-leaf-900,#14452b)] w-[170px]" data-node-id="I469:1650;394:1095" data-name="Value and unit">
              <p className="font-['Noto_Sans_KR:Bold'] font-bold relative shrink-0 text-[48px]" data-node-id="I469:1650;394:1096">
                0
              </p>
              <p className="font-['Noto_Sans_KR:Medium'] font-medium relative shrink-0 text-[25px]" data-node-id="I469:1650;394:1097">
                %
              </p>
            </div>
            <p className="font-['Noto_Sans_KR:Regular'] font-normal relative shrink-0 text-[#59665d] text-[12px]" data-node-id="I469:1650;394:1098">
              식물 성장 LED · 꺼짐
            </p>
          </div>
        </div>
        <div className="absolute left-[66.35px] size-[5.657px] top-[237.99px]" data-node-id="469:1651" data-name="회전 눈금 0">
          <div className="absolute inset-[-11.25%]">
            <img alt="" className="block max-w-none size-full" src={img0} />
          </div>
        </div>
        <div className="absolute h-[2.351px] left-[54.5px] top-[221.29px] w-[3.236px]" data-node-id="469:1652" data-name="회전 눈금 1">
          <div className="absolute inset-[-17.2%_-9.08%]">
            <img alt="" className="block max-w-none size-full" src={img1} />
          </div>
        </div>
        <div className="absolute h-[1.816px] left-[42.7px] top-[202.56px] w-[3.564px]" data-node-id="469:1653" data-name="회전 눈금 2">
          <div className="absolute inset-[-24.53%_-6.37%]">
            <img alt="" className="block max-w-none size-full" src={img2} />
          </div>
        </div>
        <div className="absolute h-[1.236px] left-[34.05px] top-[182.26px] w-[3.804px]" data-node-id="469:1654" data-name="회전 눈금 3">
          <div className="absolute inset-[-38.47%_-4.06%]">
            <img alt="" className="block max-w-none size-full" src={img3} />
          </div>
        </div>
        <div className="absolute h-[0.626px] left-[28.77px] top-[160.9px] w-[3.951px]" data-node-id="469:1655" data-name="회전 눈금 4">
          <div className="absolute inset-[-78.92%_-1.98%]">
            <img alt="" className="block max-w-none size-full" src={img4} />
          </div>
        </div>
        <div className="absolute h-0 left-[23px] top-[139px] w-[8px]" data-node-id="469:1656" data-name="회전 눈금 5">
          <div className="absolute inset-[-0.9px_0]">
            <img alt="" className="block max-w-none size-full" src={img5} />
          </div>
        </div>
        <div className="absolute h-[0.626px] left-[28.77px] top-[116.47px] w-[3.951px]" data-node-id="469:1657" data-name="회전 눈금 6">
          <div className="absolute inset-[-78.92%_-1.98%]">
            <img alt="" className="block max-w-none size-full" src={img6} />
          </div>
        </div>
        <div className="absolute h-[1.236px] left-[34.05px] top-[94.5px] w-[3.804px]" data-node-id="469:1658" data-name="회전 눈금 7">
          <div className="absolute inset-[-38.47%_-4.06%]">
            <img alt="" className="block max-w-none size-full" src={img7} />
          </div>
        </div>
        <div className="absolute h-[1.816px] left-[42.7px] top-[73.63px] w-[3.564px]" data-node-id="469:1659" data-name="회전 눈금 8">
          <div className="absolute inset-[-24.53%_-6.37%]">
            <img alt="" className="block max-w-none size-full" src={img8} />
          </div>
        </div>
        <div className="absolute h-[2.351px] left-[54.5px] top-[54.36px] w-[3.236px]" data-node-id="469:1660" data-name="회전 눈금 9">
          <div className="absolute inset-[-17.2%_-9.08%]">
            <img alt="" className="block max-w-none size-full" src={img9} />
          </div>
        </div>
        <div className="absolute left-[66.35px] size-[5.657px] top-[34.35px]" data-node-id="469:1661" data-name="회전 눈금 10">
          <div className="absolute inset-[-11.25%]">
            <img alt="" className="block max-w-none size-full" src={img10} />
          </div>
        </div>
        <div className="absolute h-[3.236px] left-[86.36px] top-[22.5px] w-[2.351px]" data-node-id="469:1662" data-name="회전 눈금 11">
          <div className="absolute inset-[-9.08%_-17.2%]">
            <img alt="" className="block max-w-none size-full" src={img11} />
          </div>
        </div>
        <div className="absolute h-[3.564px] left-[105.63px] top-[10.7px] w-[1.816px]" data-node-id="469:1663" data-name="회전 눈금 12">
          <div className="absolute inset-[-6.37%_-24.53%]">
            <img alt="" className="block max-w-none size-full" src={img12} />
          </div>
        </div>
        <div className="absolute h-[3.804px] left-[126.5px] top-[2.05px] w-[1.236px]" data-node-id="469:1664" data-name="회전 눈금 13">
          <div className="absolute inset-[-4.06%_-38.47%]">
            <img alt="" className="block max-w-none size-full" src={img13} />
          </div>
        </div>
        <div className="absolute h-[3.951px] left-[148.47px] top-[-3.23px] w-[0.626px]" data-node-id="469:1665" data-name="회전 눈금 14">
          <div className="absolute inset-[-1.98%_-78.92%]">
            <img alt="" className="block max-w-none size-full" src={img14} />
          </div>
        </div>
        <div className="absolute h-[8px] left-[171px] top-[-9px] w-0" data-node-id="469:1666" data-name="회전 눈금 15">
          <div className="absolute inset-[0_-0.9px]">
            <img alt="" className="block max-w-none size-full" src={img15} />
          </div>
        </div>
        <div className="absolute h-[3.951px] left-[192.9px] top-[-3.23px] w-[0.626px]" data-node-id="469:1667" data-name="회전 눈금 16">
          <div className="absolute inset-[-1.98%_-78.92%]">
            <img alt="" className="block max-w-none size-full" src={img16} />
          </div>
        </div>
        <div className="absolute h-[3.804px] left-[214.26px] top-[2.05px] w-[1.236px]" data-node-id="469:1668" data-name="회전 눈금 17">
          <div className="absolute inset-[-4.06%_-38.47%]">
            <img alt="" className="block max-w-none size-full" src={img17} />
          </div>
        </div>
        <div className="absolute h-[3.564px] left-[234.56px] top-[10.7px] w-[1.816px]" data-node-id="469:1669" data-name="회전 눈금 18">
          <div className="absolute inset-[-6.37%_-24.53%]">
            <img alt="" className="block max-w-none size-full" src={img18} />
          </div>
        </div>
        <div className="absolute h-[3.236px] left-[253.29px] top-[22.5px] w-[2.351px]" data-node-id="469:1670" data-name="회전 눈금 19">
          <div className="absolute inset-[-9.08%_-17.2%]">
            <img alt="" className="block max-w-none size-full" src={img19} />
          </div>
        </div>
        <div className="absolute left-[269.99px] size-[5.657px] top-[34.35px]" data-node-id="469:1671" data-name="회전 눈금 20">
          <div className="absolute inset-[-11.25%]">
            <img alt="" className="block max-w-none size-full" src={img20} />
          </div>
        </div>
        <div className="absolute h-[2.351px] left-[284.26px] top-[54.36px] w-[3.236px]" data-node-id="469:1672" data-name="회전 눈금 21">
          <div className="absolute inset-[-17.2%_-9.08%]">
            <img alt="" className="block max-w-none size-full" src={img21} />
          </div>
        </div>
        <div className="absolute h-[1.816px] left-[295.74px] top-[73.63px] w-[3.564px]" data-node-id="469:1673" data-name="회전 눈금 22">
          <div className="absolute inset-[-24.53%_-6.37%]">
            <img alt="" className="block max-w-none size-full" src={img22} />
          </div>
        </div>
        <div className="absolute h-[1.236px] left-[304.15px] top-[94.5px] w-[3.804px]" data-node-id="469:1674" data-name="회전 눈금 23">
          <div className="absolute inset-[-38.47%_-4.06%]">
            <img alt="" className="block max-w-none size-full" src={img23} />
          </div>
        </div>
        <div className="absolute h-[0.626px] left-[309.28px] top-[116.47px] w-[3.951px]" data-node-id="469:1675" data-name="회전 눈금 24">
          <div className="absolute inset-[-78.92%_-1.98%]">
            <img alt="" className="block max-w-none size-full" src={img24} />
          </div>
        </div>
        <div className="absolute h-0 left-[311px] top-[139px] w-[8px]" data-node-id="469:1676" data-name="회전 눈금 25">
          <div className="absolute inset-[-0.9px_0]">
            <img alt="" className="block max-w-none size-full" src={img25} />
          </div>
        </div>
        <div className="absolute h-[0.626px] left-[309.28px] top-[160.9px] w-[3.951px]" data-node-id="469:1677" data-name="회전 눈금 26">
          <div className="absolute inset-[-78.92%_-1.98%]">
            <img alt="" className="block max-w-none size-full" src={img26} />
          </div>
        </div>
        <div className="absolute h-[1.236px] left-[304.15px] top-[182.26px] w-[3.804px]" data-node-id="469:1678" data-name="회전 눈금 27">
          <div className="absolute inset-[-38.47%_-4.06%]">
            <img alt="" className="block max-w-none size-full" src={img27} />
          </div>
        </div>
        <div className="absolute h-[1.816px] left-[295.74px] top-[202.56px] w-[3.564px]" data-node-id="469:1679" data-name="회전 눈금 28">
          <div className="absolute inset-[-24.53%_-6.37%]">
            <img alt="" className="block max-w-none size-full" src={img28} />
          </div>
        </div>
        <div className="absolute h-[2.351px] left-[284.26px] top-[221.29px] w-[3.236px]" data-node-id="469:1680" data-name="회전 눈금 29">
          <div className="absolute inset-[-17.2%_-9.08%]">
            <img alt="" className="block max-w-none size-full" src={img29} />
          </div>
        </div>
        <div className="absolute left-[269.99px] size-[5.657px] top-[237.99px]" data-node-id="469:1681" data-name="회전 눈금 30">
          <div className="absolute inset-[-11.25%]">
            <img alt="" className="block max-w-none size-full" src={img30} />
          </div>
        </div>
        <div className="absolute left-[40px] size-[262px] top-[8px]" data-node-id="469:1682" data-name="밝기 0% · 회전 트랙">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={img31} />
        </div>
        <div className="absolute left-[69.87px] size-[17px] top-[223.13px]" data-node-id="469:1683" data-name="회전 핸들 · 0% 위치">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={img32} />
        </div>
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal h-[18px] leading-[normal] left-[67px] text-[#596b61] text-[11px] text-center top-[245px] w-[40px]" data-node-id="469:1684">
          0%
        </p>
        <a className="-translate-x-1/2 [word-break:break-word] absolute block cursor-pointer font-['Noto_Sans_KR:Regular'] font-normal h-[18px] leading-[0] left-[275px] text-[#596b61] text-[11px] text-center top-[245px] w-[40px]" data-node-id="469:1685">
          <p className="leading-[normal]">100%</p>
        </a>
        <p className="[word-break:break-word] absolute font-['Pretendard:Regular'] leading-[18px] left-[calc(50%-91px)] not-italic text-[#59665d] text-[14px] top-[291px] tracking-[-1%] whitespace-nowrap" data-node-id="469:1686">
          다이얼을 돌려 밝기를 조절하세요.
        </p>
      </div>
    </div>
  );
}

return Component;
})();
// 조명 밝기 (2) 100% [모바일] · Figma 469:1707
const S469_1707 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const imgVector14 = `${assetPathPrefix}/9c8cea738006ca19.svg`;
const imgTypePower60 = `${assetPathPrefix}/cbc63a0846659d24.svg`;
const imgVector15 = `${assetPathPrefix}/9ba4405b254598b3.svg`;
const imgEllipse1 = `${assetPathPrefix}/36ecad67d20de21c.svg`;
const imgAmbientRing = `${assetPathPrefix}/5967a83aee23a229.svg`;
const img0 = `${assetPathPrefix}/90655b47ba63012b.svg`;
const img1 = `${assetPathPrefix}/e612b9fee008fa62.svg`;
const img2 = `${assetPathPrefix}/706fc25a16313022.svg`;
const img3 = `${assetPathPrefix}/cf9e772e163f5312.svg`;
const img4 = `${assetPathPrefix}/5503809b99c006b3.svg`;
const img5 = `${assetPathPrefix}/661a6891128f1ce4.svg`;
const img6 = `${assetPathPrefix}/fbf44d7b60ff68c9.svg`;
const img7 = `${assetPathPrefix}/7f4bb032f4ac8f72.svg`;
const img8 = `${assetPathPrefix}/c9bbb81dc8f50e5d.svg`;
const img9 = `${assetPathPrefix}/2873c0a393c1eb07.svg`;
const img10 = `${assetPathPrefix}/09e350742a247186.svg`;
const img11 = `${assetPathPrefix}/5fb08c9276a2c37f.svg`;
const img12 = `${assetPathPrefix}/eebd95790100ff63.svg`;
const img13 = `${assetPathPrefix}/f1f2c63ff7ff2550.svg`;
const img14 = `${assetPathPrefix}/39bd68a05759e540.svg`;
const img15 = `${assetPathPrefix}/41527b74c897f7c8.svg`;
const img16 = `${assetPathPrefix}/0c4cdeab3e3242f8.svg`;
const img17 = `${assetPathPrefix}/4fff3745286e40fd.svg`;
const img18 = `${assetPathPrefix}/6813e959eb5801fd.svg`;
const img19 = `${assetPathPrefix}/9194cbb6e68150ac.svg`;
const img20 = `${assetPathPrefix}/a55d8fe10f76906e.svg`;
const img21 = `${assetPathPrefix}/b7175881c2a7d250.svg`;
const img22 = `${assetPathPrefix}/e31e415c70fc06d3.svg`;
const img23 = `${assetPathPrefix}/eaa8239561c3c320.svg`;
const img24 = `${assetPathPrefix}/6dfd8584b0e6172a.svg`;
const img25 = `${assetPathPrefix}/5697cc07ee93a118.svg`;
const img26 = `${assetPathPrefix}/0a7abe9cf02d87d0.svg`;
const img27 = `${assetPathPrefix}/60e2a47b26448b61.svg`;
const img28 = `${assetPathPrefix}/9e471fba7d7839c7.svg`;
const img29 = `${assetPathPrefix}/39bd1ccd9b851787.svg`;
const img30 = `${assetPathPrefix}/fa33ab77f6141997.svg`;
const img100 = `${assetPathPrefix}/05dd6c6354a3a28a.svg`;
const img101 = `${assetPathPrefix}/450303ffb12f6997.svg`;

type WellsControlMetricLabelProps = {
  className?: string;
  type?: "Temperature base" | "Water base";
};

function WellsControlMetricLabel({ className, type = "Temperature base" }: WellsControlMetricLabelProps) {
  const isWaterBase = type === "Water base";
  return (
    <div className={className || `content-stretch flex flex-col items-center relative w-[36px] ${isWaterBase ? "" : "gap-[8px]"}`} id={isWaterBase ? "node-394_959" : "node-394_946"}>
      <p className={`[word-break:break-word] font-["Pretendard:Medium"] leading-[1.5] not-italic relative shrink-0 text-[#202d25] text-[12px] text-center ${isWaterBase ? "w-full" : "min-w-full w-[min-content]"}`} id={isWaterBase ? "node-394_958" : "node-394_944"}>
        {isWaterBase ? "급수" : "온도"}
      </p>
      {type === "Temperature base" && (
        <div className="h-0 relative shrink-0 w-[36px]" data-node-id="394:945">
          <div className="absolute inset-[-0.25px_0]">
            <img alt="" className="block max-w-none size-full" src={imgVector14} />
          </div>
        </div>
      )}
    </div>
  );
}

type WellsControlToggleProps = {
  className?: string;
  type?: "Power 60";
};

function WellsControlToggle({ className, type = "Power 60" }: WellsControlToggleProps) {
  return (
    <div className={className || "h-[34px] relative w-[60px]"} data-node-id="394:996">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTypePower60} />
    </div>
  );
}

type WellsControlHelperCaptionProps = {
  className?: string;
  propValue?: string;
  propValue1?: string;
  type?: "Two lines";
};

function WellsControlHelperCaption({ className, propValue = "원하는 순간, 간편하게 ON / OFF", propValue1 = "~", type = "Two lines" }: WellsControlHelperCaptionProps) {
  return (
    <div className={className || '[word-break:break-word] content-stretch flex flex-col font-["Pretendard:Regular"] gap-[4px] items-center leading-[1.5] not-italic overflow-clip relative w-[342px] whitespace-nowrap'} data-node-id="394:1077">
      <p className="relative shrink-0 text-[#59665d] text-[13px]" data-node-id="394:1075">
        {propValue}
      </p>
      <p className="relative shrink-0 text-[#117539] text-[10px]" data-node-id="394:1076">
        {propValue1}
      </p>
    </div>
  );
}

function WellsControlWiFiStatus({ className }: { className?: string }) {
  return (
    <div className={className || "[word-break:break-word] content-stretch flex gap-[6px] items-start justify-center overflow-clip relative w-[79px] whitespace-nowrap"} data-node-id="394:908" data-name="Wells / Control / Wi-Fi Status">
      <p className="font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#117539] text-[10px]" data-node-id="394:906">
        ●
      </p>
      <p className="font-['Pretendard:Regular'] leading-[18px] not-italic relative shrink-0 text-[#59665d] text-[12px] tracking-[-1%]" data-node-id="394:907">
        Wi-Fi 연결됨
      </p>
    </div>
  );
}

function WellsControlDeviceHeading({ className }: { className?: string }) {
  return (
    <div className={className || "[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start leading-[1.5] not-italic overflow-clip relative w-[342px] whitespace-nowrap"} data-node-id="394:901" data-name="Wells / Control / Device Heading">
      <p className="font-['Pretendard:Bold'] relative shrink-0 text-[#202d25] text-[26px]" data-node-id="394:899">
        우리 집 미니팜
      </p>
      <p className="font-['Pretendard:Regular'] relative shrink-0 text-[#59665d] text-[13px]" data-node-id="394:900">
        작은 텃밭을 손끝으로 돌보세요.
      </p>
    </div>
  );
}

type WellsNavigationBackControlProps = {
  className?: string;
  type?: "Compact 24";
};

function WellsNavigationBackControl({ className, type = "Compact 24" }: WellsNavigationBackControlProps) {
  return (
    <div className={className || "content-stretch flex items-center overflow-clip p-[8px] relative w-[24px]"} data-node-id="394:894">
      <p className="[word-break:break-word] font-['Noto_Sans_KR:Bold'] font-bold leading-[28px] relative shrink-0 text-[#202d25] text-[22px] tracking-[-1%] whitespace-nowrap" data-node-id="394:893">
        ‹
      </p>
    </div>
  );
}

function Component() {
  return (
    <div className="bg-[var(--color-white,white)] relative size-full" data-node-id="469:1707" data-name="조명 밝기 (2) 100% [모바일]">
      <WellsNavigationBackControl className="absolute content-stretch cursor-pointer flex items-center left-[24px] overflow-clip p-[8px] top-[24px] w-[24px]" />
      <p className="[word-break:break-word] absolute font-['Pretendard:Bold'] leading-[1.5] left-[calc(50%-41px)] not-italic text-[#202d25] text-[18px] top-[35px] whitespace-nowrap" data-node-id="469:1709">
        스마트 제어
      </p>
      <WellsControlDeviceHeading className="[word-break:break-word] absolute content-stretch flex flex-col gap-[4px] items-start leading-[1.5] left-[24px] not-italic overflow-clip top-[102px] w-[342px] whitespace-nowrap" />
      <WellsControlWiFiStatus className="[word-break:break-word] absolute content-stretch flex gap-[6px] items-start justify-center left-[24px] overflow-clip top-[179px] w-[79px] whitespace-nowrap" />
      <WellsControlHelperCaption className="[word-break:break-word] absolute content-stretch flex flex-col font-['Pretendard:Regular'] gap-[4px] items-center leading-[1.5] left-[24px] not-italic overflow-clip top-[683px] w-[342px] whitespace-nowrap" />
      <div className="absolute content-stretch flex gap-[32px] items-center left-[24px] overflow-clip p-[20px] rounded-[14px] top-[555px] w-[342px]" data-node-id="485:2199" data-name="Device power row">
        <a className="[word-break:break-word] content-stretch cursor-pointer flex flex-col gap-[3px] items-start overflow-clip relative shrink-0 text-left w-[210px] whitespace-nowrap" data-node-id="I485:2199;485:2151" data-name="Control label">
          <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] relative shrink-0 text-[#202d25] text-[16px]" data-node-id="I485:2199;485:2151;394:988">
            기기 전원
          </p>
          <p className="font-['Noto_Sans_KR:Regular'] font-normal leading-[14px] relative shrink-0 text-[#59665d] text-[11px] tracking-[-1%]" data-node-id="I485:2199;485:2151;394:989">
            켜짐 · 작동 중
          </p>
        </a>
        <WellsControlToggle className="h-[34px] relative shrink-0 w-[60px]" />
      </div>
      <div className="absolute bg-white h-[123px] left-[344px] rounded-bl-[10px] rounded-tl-[10px] shadow-[0px_4px_4px_0px_#0000001a] top-[109px] w-[46px]" data-node-id="469:1716" />
      <WellsControlMetricLabel className="absolute content-stretch cursor-pointer flex flex-col gap-[8px] items-center left-[349px] top-[122px] w-[36px]" />
      <a className="absolute content-stretch cursor-pointer flex flex-col gap-[8px] items-center left-[349px] top-[162px] w-[36px]" data-node-id="469:1718">
        <p className="[word-break:break-word] font-['Pretendard:SemiBold'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[#117539] text-[12px] text-center w-[min-content]" data-node-id="469:1719">
          조명
        </p>
        <div className="h-0 relative shrink-0 w-[36px]" data-node-id="469:1720">
          <div className="absolute inset-[-0.25px_0]">
            <img alt="" className="block max-w-none size-full" src={imgVector15} />
          </div>
        </div>
      </a>
      <WellsControlMetricLabel className="absolute content-stretch cursor-pointer flex flex-col items-center left-[349px] top-[200px] w-[36px]" type="Water base" />
      <div className="absolute left-[352px] size-[4px] top-[161px]" data-node-id="469:1722">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
      </div>
      <div className="absolute h-[310px] left-[24px] top-[214px] w-[342px]" data-node-id="469:1723" data-name="Power control">
        <div className="absolute left-[48px] size-[246px] top-[16px]" data-node-id="469:1724" data-name="Ambient ring">
          <div className="absolute inset-[-6.1%_-12.2%_-18.29%_-12.2%]">
            <img alt="" className="block max-w-none size-full" src={imgAmbientRing} />
          </div>
        </div>
        <div className="absolute bg-white left-[66px] overflow-clip rounded-[109px] shadow-[0px_10px_24px_0px_#1a4d331a] size-[210px] top-[34px]" data-node-id="469:1725" data-name="전원 버튼">
          <div className="[word-break:break-word] absolute content-stretch drop-shadow-[0px_12px_14px_#1a4d331f] flex flex-col items-center justify-center leading-[1.5] left-[10px] overflow-clip rounded-[99px] size-[198px] top-[10px] whitespace-nowrap" data-node-id="I469:1725;394:1093" data-name="Setting value">
            <p className="font-['Pretendard:Regular'] not-italic relative shrink-0 text-[#59665d] text-[14px]" data-node-id="I469:1725;394:1094">
              조명 밝기
            </p>
            <div className="content-stretch flex gap-[5px] items-center justify-center overflow-clip relative shrink-0 text-[color:var(--color-leaf-900,#14452b)] w-[170px]" data-node-id="I469:1725;394:1095" data-name="Value and unit">
              <p className="font-['Noto_Sans_KR:Bold'] font-bold relative shrink-0 text-[48px]" data-node-id="I469:1725;394:1096">
                100
              </p>
              <p className="font-['Noto_Sans_KR:Medium'] font-medium relative shrink-0 text-[25px]" data-node-id="I469:1725;394:1097">
                %
              </p>
            </div>
            <p className="font-['Noto_Sans_KR:Regular'] font-normal relative shrink-0 text-[#59665d] text-[12px]" data-node-id="I469:1725;394:1098">
              식물 성장 LED · 켜짐
            </p>
          </div>
        </div>
        <div className="absolute left-[66.35px] size-[5.657px] top-[237.99px]" data-node-id="469:1726" data-name="회전 눈금 0">
          <div className="absolute inset-[-11.25%]">
            <img alt="" className="block max-w-none size-full" src={img0} />
          </div>
        </div>
        <div className="absolute h-[2.351px] left-[54.5px] top-[221.29px] w-[3.236px]" data-node-id="469:1727" data-name="회전 눈금 1">
          <div className="absolute inset-[-17.2%_-9.08%]">
            <img alt="" className="block max-w-none size-full" src={img1} />
          </div>
        </div>
        <div className="absolute h-[1.816px] left-[42.7px] top-[202.56px] w-[3.564px]" data-node-id="469:1728" data-name="회전 눈금 2">
          <div className="absolute inset-[-24.53%_-6.37%]">
            <img alt="" className="block max-w-none size-full" src={img2} />
          </div>
        </div>
        <div className="absolute h-[1.236px] left-[34.05px] top-[182.26px] w-[3.804px]" data-node-id="469:1729" data-name="회전 눈금 3">
          <div className="absolute inset-[-38.47%_-4.06%]">
            <img alt="" className="block max-w-none size-full" src={img3} />
          </div>
        </div>
        <div className="absolute h-[0.626px] left-[28.77px] top-[160.9px] w-[3.951px]" data-node-id="469:1730" data-name="회전 눈금 4">
          <div className="absolute inset-[-78.92%_-1.98%]">
            <img alt="" className="block max-w-none size-full" src={img4} />
          </div>
        </div>
        <div className="absolute h-0 left-[23px] top-[139px] w-[8px]" data-node-id="469:1731" data-name="회전 눈금 5">
          <div className="absolute inset-[-0.9px_0]">
            <img alt="" className="block max-w-none size-full" src={img5} />
          </div>
        </div>
        <div className="absolute h-[0.626px] left-[28.77px] top-[116.47px] w-[3.951px]" data-node-id="469:1732" data-name="회전 눈금 6">
          <div className="absolute inset-[-78.92%_-1.98%]">
            <img alt="" className="block max-w-none size-full" src={img6} />
          </div>
        </div>
        <div className="absolute h-[1.236px] left-[34.05px] top-[94.5px] w-[3.804px]" data-node-id="469:1733" data-name="회전 눈금 7">
          <div className="absolute inset-[-38.47%_-4.06%]">
            <img alt="" className="block max-w-none size-full" src={img7} />
          </div>
        </div>
        <div className="absolute h-[1.816px] left-[42.7px] top-[73.63px] w-[3.564px]" data-node-id="469:1734" data-name="회전 눈금 8">
          <div className="absolute inset-[-24.53%_-6.37%]">
            <img alt="" className="block max-w-none size-full" src={img8} />
          </div>
        </div>
        <div className="absolute h-[2.351px] left-[54.5px] top-[54.36px] w-[3.236px]" data-node-id="469:1735" data-name="회전 눈금 9">
          <div className="absolute inset-[-17.2%_-9.08%]">
            <img alt="" className="block max-w-none size-full" src={img9} />
          </div>
        </div>
        <div className="absolute left-[66.35px] size-[5.657px] top-[34.35px]" data-node-id="469:1736" data-name="회전 눈금 10">
          <div className="absolute inset-[-11.25%]">
            <img alt="" className="block max-w-none size-full" src={img10} />
          </div>
        </div>
        <div className="absolute h-[3.236px] left-[86.36px] top-[22.5px] w-[2.351px]" data-node-id="469:1737" data-name="회전 눈금 11">
          <div className="absolute inset-[-9.08%_-17.2%]">
            <img alt="" className="block max-w-none size-full" src={img11} />
          </div>
        </div>
        <div className="absolute h-[3.564px] left-[105.63px] top-[10.7px] w-[1.816px]" data-node-id="469:1738" data-name="회전 눈금 12">
          <div className="absolute inset-[-6.37%_-24.53%]">
            <img alt="" className="block max-w-none size-full" src={img12} />
          </div>
        </div>
        <div className="absolute h-[3.804px] left-[126.5px] top-[2.05px] w-[1.236px]" data-node-id="469:1739" data-name="회전 눈금 13">
          <div className="absolute inset-[-4.06%_-38.47%]">
            <img alt="" className="block max-w-none size-full" src={img13} />
          </div>
        </div>
        <div className="absolute h-[3.951px] left-[148.47px] top-[-3.23px] w-[0.626px]" data-node-id="469:1740" data-name="회전 눈금 14">
          <div className="absolute inset-[-1.98%_-78.92%]">
            <img alt="" className="block max-w-none size-full" src={img14} />
          </div>
        </div>
        <div className="absolute h-[8px] left-[171px] top-[-9px] w-0" data-node-id="469:1741" data-name="회전 눈금 15">
          <div className="absolute inset-[0_-0.9px]">
            <img alt="" className="block max-w-none size-full" src={img15} />
          </div>
        </div>
        <div className="absolute h-[3.951px] left-[192.9px] top-[-3.23px] w-[0.626px]" data-node-id="469:1742" data-name="회전 눈금 16">
          <div className="absolute inset-[-1.98%_-78.92%]">
            <img alt="" className="block max-w-none size-full" src={img16} />
          </div>
        </div>
        <div className="absolute h-[3.804px] left-[214.26px] top-[2.05px] w-[1.236px]" data-node-id="469:1743" data-name="회전 눈금 17">
          <div className="absolute inset-[-4.06%_-38.47%]">
            <img alt="" className="block max-w-none size-full" src={img17} />
          </div>
        </div>
        <div className="absolute h-[3.564px] left-[234.56px] top-[10.7px] w-[1.816px]" data-node-id="469:1744" data-name="회전 눈금 18">
          <div className="absolute inset-[-6.37%_-24.53%]">
            <img alt="" className="block max-w-none size-full" src={img18} />
          </div>
        </div>
        <div className="absolute h-[3.236px] left-[253.29px] top-[22.5px] w-[2.351px]" data-node-id="469:1745" data-name="회전 눈금 19">
          <div className="absolute inset-[-9.08%_-17.2%]">
            <img alt="" className="block max-w-none size-full" src={img19} />
          </div>
        </div>
        <div className="absolute left-[269.99px] size-[5.657px] top-[34.35px]" data-node-id="469:1746" data-name="회전 눈금 20">
          <div className="absolute inset-[-11.25%]">
            <img alt="" className="block max-w-none size-full" src={img20} />
          </div>
        </div>
        <div className="absolute h-[2.351px] left-[284.26px] top-[54.36px] w-[3.236px]" data-node-id="469:1747" data-name="회전 눈금 21">
          <div className="absolute inset-[-17.2%_-9.08%]">
            <img alt="" className="block max-w-none size-full" src={img21} />
          </div>
        </div>
        <div className="absolute h-[1.816px] left-[295.74px] top-[73.63px] w-[3.564px]" data-node-id="469:1748" data-name="회전 눈금 22">
          <div className="absolute inset-[-24.53%_-6.37%]">
            <img alt="" className="block max-w-none size-full" src={img22} />
          </div>
        </div>
        <div className="absolute h-[1.236px] left-[304.15px] top-[94.5px] w-[3.804px]" data-node-id="469:1749" data-name="회전 눈금 23">
          <div className="absolute inset-[-38.47%_-4.06%]">
            <img alt="" className="block max-w-none size-full" src={img23} />
          </div>
        </div>
        <div className="absolute h-[0.626px] left-[309.28px] top-[116.47px] w-[3.951px]" data-node-id="469:1750" data-name="회전 눈금 24">
          <div className="absolute inset-[-78.92%_-1.98%]">
            <img alt="" className="block max-w-none size-full" src={img24} />
          </div>
        </div>
        <div className="absolute h-0 left-[311px] top-[139px] w-[8px]" data-node-id="469:1751" data-name="회전 눈금 25">
          <div className="absolute inset-[-0.9px_0]">
            <img alt="" className="block max-w-none size-full" src={img25} />
          </div>
        </div>
        <div className="absolute h-[0.626px] left-[309.28px] top-[160.9px] w-[3.951px]" data-node-id="469:1752" data-name="회전 눈금 26">
          <div className="absolute inset-[-78.92%_-1.98%]">
            <img alt="" className="block max-w-none size-full" src={img26} />
          </div>
        </div>
        <div className="absolute h-[1.236px] left-[304.15px] top-[182.26px] w-[3.804px]" data-node-id="469:1753" data-name="회전 눈금 27">
          <div className="absolute inset-[-38.47%_-4.06%]">
            <img alt="" className="block max-w-none size-full" src={img27} />
          </div>
        </div>
        <div className="absolute h-[1.816px] left-[295.74px] top-[202.56px] w-[3.564px]" data-node-id="469:1754" data-name="회전 눈금 28">
          <div className="absolute inset-[-24.53%_-6.37%]">
            <img alt="" className="block max-w-none size-full" src={img28} />
          </div>
        </div>
        <div className="absolute h-[2.351px] left-[284.26px] top-[221.29px] w-[3.236px]" data-node-id="469:1755" data-name="회전 눈금 29">
          <div className="absolute inset-[-17.2%_-9.08%]">
            <img alt="" className="block max-w-none size-full" src={img29} />
          </div>
        </div>
        <div className="absolute left-[269.99px] size-[5.657px] top-[237.99px]" data-node-id="469:1756" data-name="회전 눈금 30">
          <div className="absolute inset-[-11.25%]">
            <img alt="" className="block max-w-none size-full" src={img30} />
          </div>
        </div>
        <div className="absolute left-[40px] size-[262px] top-[8px]" data-node-id="469:1757" data-name="밝기 100% · 회전 트랙">
          <div className="absolute inset-[0_0_14.64%_0]">
            <img alt="" className="block max-w-none size-full" src={img100} />
          </div>
        </div>
        <div className="absolute left-[255.13px] size-[17px] top-[223.13px]" data-node-id="469:1758" data-name="회전 핸들 · 100% 위치">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={img101} />
        </div>
        <a className="-translate-x-1/2 [word-break:break-word] absolute block cursor-pointer font-['Noto_Sans_KR:Regular'] font-normal h-[18px] leading-[0] left-[67px] text-[#596b61] text-[11px] text-center top-[245px] w-[40px]" data-node-id="469:1759">
          <p className="leading-[normal]">0%</p>
        </a>
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal h-[18px] leading-[normal] left-[275px] text-[#596b61] text-[11px] text-center top-[245px] w-[40px]" data-node-id="469:1760">
          100%
        </p>
        <p className="[word-break:break-word] absolute font-['Pretendard:Regular'] leading-[18px] left-[calc(50%-91px)] not-italic text-[#59665d] text-[14px] top-[291px] tracking-[-1%] whitespace-nowrap" data-node-id="469:1761">
          다이얼을 돌려 밝기를 조절하세요.
        </p>
      </div>
    </div>
  );
}

return Component;
})();
// 스마트 제어 · 급수 설정 [모바일] · Figma 389:13506
const S389_13506 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const imgWellsControlWaterLevelWave = `${assetPathPrefix}/06b458b8b053f677.svg`;
const imgVector14 = `${assetPathPrefix}/9c8cea738006ca19.svg`;
const imgVector15 = `${assetPathPrefix}/9ba4405b254598b3.svg`;
const img = `${assetPathPrefix}/9378a9696b0cc681.svg`;
const imgEllipse1 = `${assetPathPrefix}/36ecad67d20de21c.svg`;
const imgFrame = `${assetPathPrefix}/f3b602c3c2f490af.svg`;
const imgOn = `${assetPathPrefix}/769a25b1d1345b4c.svg`;

type WellsControlCircularIndicatorProps = {
  className?: string;
  mode?: "Water sufficient";
};

function WellsControlCircularIndicator({ className, mode = "Water sufficient" }: WellsControlCircularIndicatorProps) {
  return (
    <div className={className || "content-stretch flex flex-col items-center overflow-clip relative w-[218px]"} data-node-id="394:1143">
      <div className="[word-break:break-word] content-stretch drop-shadow-[0px_12px_14px_#1a4d331f] flex flex-col items-center justify-center leading-[1.5] overflow-clip relative rounded-[99px] shrink-0 size-[198px] whitespace-nowrap" data-node-id="394:1137" data-name="Setting value">
        <p className="font-['Pretendard:Regular'] not-italic relative shrink-0 text-[#59665d] text-[14px]" data-node-id="394:1138">
          물통잔량
        </p>
        <div className="content-stretch flex gap-[5px] items-center justify-center overflow-clip relative shrink-0 text-[color:var(--color-leaf-900,#14452b)] w-[170px]" data-node-id="394:1139" data-name="Value and unit">
          <p className="font-['Noto_Sans_KR:Bold'] font-bold relative shrink-0 text-[48px]" data-node-id="394:1140">
            75
          </p>
          <p className="font-['Noto_Sans_KR:Medium'] font-medium relative shrink-0 text-[25px]" data-node-id="394:1141">
            %
          </p>
        </div>
        <p className="font-['Pretendard:Regular'] not-italic relative shrink-0 text-[#59665d] text-[12px]" data-node-id="394:1142">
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
  type?: "Temperature base" | "Lighting base";
};

function WellsControlMetricLabel({ className, type = "Temperature base" }: WellsControlMetricLabelProps) {
  const isLightingBase = type === "Lighting base";
  return (
    <div className={className || "content-stretch flex flex-col gap-[8px] items-center relative w-[36px]"} id={isLightingBase ? "node-394_953" : "node-394_946"}>
      <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[#202d25] text-[12px] text-center w-[min-content]" id={isLightingBase ? "node-394_951" : "node-394_944"}>
        {isLightingBase ? "조명" : "온도"}
      </p>
      <div className="h-0 relative shrink-0 w-[36px]" id={isLightingBase ? "node-394_952" : "node-394_945"}>
        <div className="absolute inset-[-0.25px_0]">
          <img alt="" className="block max-w-none size-full" src={isLightingBase ? imgVector15 : imgVector14} />
        </div>
      </div>
    </div>
  );
}

function WellsDevicePowerStatusText({ className }: { className?: string }) {
  return (
    <div className={className || "[word-break:break-word] content-stretch flex flex-col gap-[3px] items-start overflow-clip relative w-[210px] whitespace-nowrap"} data-node-id="394:990" data-name="Wells / Device / Power Status Text">
      <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] relative shrink-0 text-[#202d25] text-[16px]" data-node-id="394:988">
        기기 전원
      </p>
      <p className="font-['Noto_Sans_KR:Regular'] font-normal leading-[14px] relative shrink-0 text-[#59665d] text-[11px] tracking-[-1%]" data-node-id="394:989">
        켜짐 · 작동 중
      </p>
    </div>
  );
}

function WellsControlWiFiStatus({ className }: { className?: string }) {
  return (
    <div className={className || "[word-break:break-word] content-stretch flex gap-[6px] items-start justify-center overflow-clip relative w-[79px] whitespace-nowrap"} data-node-id="394:908" data-name="Wells / Control / Wi-Fi Status">
      <p className="font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#117539] text-[10px]" data-node-id="394:906">
        ●
      </p>
      <p className="font-['Pretendard:Regular'] leading-[18px] not-italic relative shrink-0 text-[#59665d] text-[12px] tracking-[-1%]" data-node-id="394:907">
        Wi-Fi 연결됨
      </p>
    </div>
  );
}

function WellsControlDeviceHeading({ className }: { className?: string }) {
  return (
    <div className={className || "[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start leading-[1.5] not-italic overflow-clip relative w-[342px] whitespace-nowrap"} data-node-id="394:901" data-name="Wells / Control / Device Heading">
      <p className="font-['Pretendard:Bold'] relative shrink-0 text-[#202d25] text-[26px]" data-node-id="394:899">
        우리 집 미니팜
      </p>
      <p className="font-['Pretendard:Regular'] relative shrink-0 text-[#59665d] text-[13px]" data-node-id="394:900">
        작은 텃밭을 손끝으로 돌보세요.
      </p>
    </div>
  );
}

type WellsNavigationBackControlProps = {
  className?: string;
  type?: "Compact 24";
};

function WellsNavigationBackControl({ className, type = "Compact 24" }: WellsNavigationBackControlProps) {
  return (
    <div className={className || "content-stretch flex items-center overflow-clip p-[8px] relative w-[24px]"} data-node-id="394:894">
      <p className="[word-break:break-word] font-['Noto_Sans_KR:Bold'] font-bold leading-[28px] relative shrink-0 text-[#202d25] text-[22px] tracking-[-1%] whitespace-nowrap" data-node-id="394:893">
        ‹
      </p>
    </div>
  );
}

function Component() {
  return (
    <div className="bg-[var(--color-white,white)] relative size-full" data-node-id="389:13506" data-name="스마트 제어 · 급수 설정 [모바일]">
      <WellsNavigationBackControl className="absolute content-stretch cursor-pointer flex items-center left-[24px] overflow-clip p-[8px] top-[24px] w-[24px]" />
      <p className="[word-break:break-word] absolute font-['Pretendard:Bold'] leading-[1.5] left-[155px] not-italic text-[#202d25] text-[18px] top-[35px] whitespace-nowrap" data-node-id="389:13509">
        스마트 제어
      </p>
      <WellsControlDeviceHeading className="[word-break:break-word] absolute content-stretch flex flex-col gap-[4px] items-start leading-[1.5] left-[24px] not-italic overflow-clip top-[102px] w-[342px] whitespace-nowrap" />
      <WellsControlWiFiStatus className="[word-break:break-word] absolute content-stretch flex gap-[6px] items-start justify-center left-[24px] overflow-clip top-[179px] w-[79px] whitespace-nowrap" />
      <div className="[word-break:break-word] absolute content-stretch flex flex-col font-['Pretendard:Regular'] gap-[4px] items-center leading-[1.5] left-[24px] not-italic overflow-clip top-[683px] w-[342px] whitespace-nowrap" data-node-id="531:1952" data-name="Help">
        <p className="relative shrink-0 text-[#59665d] text-[13px]" data-node-id="531:1953">
          원하는 순간, 간편하게 ON / OFF
        </p>
        <p className="relative shrink-0 text-[#117539] text-[10px]" data-node-id="531:1954">
          YOUR LITTLE GREEN WORLD
        </p>
      </div>
      <div className="absolute content-stretch flex gap-[32px] items-center left-[24px] overflow-clip p-[20px] rounded-[14px] top-[555px] w-[342px]" data-node-id="485:2206" data-name="Device power row">
        <WellsDevicePowerStatusText className="[word-break:break-word] content-stretch flex flex-col gap-[3px] items-start overflow-clip relative shrink-0 w-[210px] whitespace-nowrap" />
        <a className="block cursor-pointer h-[34px] relative shrink-0 w-[60px]" data-node-id="I485:2206;485:2152" data-name="전원 스위치">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={img} />
        </a>
      </div>
      <div className="absolute bg-white h-[123px] left-[344px] rounded-bl-[10px] rounded-tl-[10px] shadow-[0px_4px_4px_0px_#0000001a] top-[109px] w-[46px]" data-node-id="389:13525" />
      <WellsControlMetricLabel className="absolute content-stretch cursor-pointer flex flex-col gap-[8px] items-center left-[349px] top-[122px] w-[36px]" />
      <WellsControlMetricLabel className="absolute content-stretch cursor-pointer flex flex-col gap-[8px] items-center left-[349px] top-[162px] w-[36px]" type="Lighting base" />
      <a className="absolute content-stretch cursor-pointer flex flex-col items-center left-[349px] top-[200px] w-[36px]" data-node-id="389:13532">
        <p className="[word-break:break-word] font-['Pretendard:SemiBold'] leading-[1.5] not-italic relative shrink-0 text-[#117539] text-[12px] text-center w-full" data-node-id="389:13533">
          급수
        </p>
      </a>
      <div className="absolute left-[352px] size-[4px] top-[199px]" data-node-id="389:13534">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
      </div>
      <div className="absolute bg-[var(--color-white,white)] border-[8.535px] border-[var(--color-leaf-100,#e3f3e7)] border-solid left-[68px] overflow-clip rounded-[126.807px] shadow-[0px_14.632px_31.702px_0px_#2e8f4f1f] size-[253.614px] top-[230.88px]" data-node-id="389:13535" data-name="원형 물통">
        <WellsControlWaterLevelWave className="absolute left-[-8.54px] size-[253.614px] top-[-8.54px]" />
        <WellsControlCircularIndicator className="absolute content-stretch flex flex-col items-center left-[9.46px] overflow-clip top-[19.59px] w-[218px]" />
      </div>
      <p className="[word-break:break-word] absolute font-['Pretendard:Regular'] leading-[18px] left-[calc(50%-91px)] not-italic text-[#59665d] text-[13px] top-[505px] tracking-[-1%] whitespace-nowrap" data-node-id="389:13546">
        물 부족시 급수를 멈추고 알려드려요.
      </p>
      <a className="absolute content-stretch cursor-pointer flex gap-[4px] h-[21px] items-center left-[124px] overflow-clip top-[178px] w-[119px]" data-node-id="529:2466" data-name="알림 받기">
        <div className="relative shrink-0 size-[18px]" data-node-id="529:2467" data-name="Frame">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} />
        </div>
        <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[47px]" data-node-id="529:2469" data-name="알림 제목">
          <p className="[word-break:break-word] font-['Pretendard:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#202d25] text-[12px] text-left whitespace-nowrap" data-node-id="529:2470">
            알림받기
          </p>
        </div>
        <div className="h-[21px] relative shrink-0 w-[36px]" data-node-id="529:2471" data-name="알림 ON">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgOn} />
        </div>
      </a>
    </div>
  );
}

return Component;
})();

export const screens = {"389:13313":S389_13313,"390:16288":S390_16288,"389:13384":S389_13384,"468:1838":S468_1838,"468:1887":S468_1887,"389:13432":S389_13432,"469:1632":S469_1632,"469:1707":S469_1707,"389:13506":S389_13506};
