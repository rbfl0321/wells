import React from "react";
// Wells design components: native editable JSX from the corresponding Figma screens.
// AI 팜이 상담 · 시작 [모바일] · Figma 389:12662
const S389_12662 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const imgB3B7319F2C9C414B904BAc8E1C6Adb843 = `${assetPathPrefix}/1f3570dba70c77aa.png`;

function Wells154X({ className }: { className?: string }) {
  return (
    <div className={className || "h-[169px] relative w-[154px]"} data-node-id="394:1238" data-name="Wells / 이미지 · 팜이 / 팜이 캐릭터 · 154x169">
      <div className="absolute h-[169px] left-0 top-0 w-[154px]" data-node-id="394:1237" data-name="b3b7319f-2c9c-414b-904b-ac8e1c6adb84 3">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgB3B7319F2C9C414B904BAc8E1C6Adb843} />
      </div>
    </div>
  );
}

type WellsAuthSwitchPromptProps = {
  className?: string;
  type?: "Link with tagline";
};

function WellsAuthSwitchPrompt({ className, type = "Link with tagline" }: WellsAuthSwitchPromptProps) {
  return (
    <div className={className || '[word-break:break-word] content-stretch flex flex-col font-["Pretendard:Regular"] gap-[4px] items-center leading-[1.5] not-italic overflow-clip relative w-[342px]'} data-node-id="394:1233">
      <p className="relative shrink-0 text-[#59665d] text-[13px] whitespace-pre" data-node-id="394:1231">{`이미 함께하고 있나요?  로그인하기`}</p>
      <p className="relative shrink-0 text-[#117539] text-[10px] whitespace-nowrap" data-node-id="394:1232">
        YOUR LITTLE GREEN WORLD
      </p>
    </div>
  );
}

function Ai() {
  return (
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="389:12662" data-name="AI 팜이 상담 · 시작 [모바일]">
      <WellsAuthSwitchPrompt className="[word-break:break-word] absolute content-stretch cursor-pointer flex flex-col font-['Pretendard:Regular'] gap-[4px] items-center leading-[1.5] left-[24px] not-italic overflow-clip text-left top-[683px] w-[342px]" />
      <div className="absolute content-stretch flex flex-col items-center left-[24px] overflow-clip top-[218px] w-[342px]" data-node-id="389:12666" data-name="중앙 캐릭터">
        <Wells154X className="h-[169px] relative shrink-0 w-[154px]" />
      </div>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] left-[195px] text-[#202d25] text-[18px] text-center top-[435.82px] w-[342px]" data-node-id="389:12668">
        당신의 작은 정원 친구, 팜이
      </p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] left-[195px] text-[#59665d] text-[12px] text-center top-[469px] w-[342px]" data-node-id="389:12669">
        식물 이야기부터 오늘의 마음까지
      </p>
      <a className="absolute border border-[var(--color-leaf-900,#14452b)] border-solid content-stretch cursor-pointer flex flex-col items-start left-[24px] overflow-clip py-[14px] rounded-[54px] top-[555px] w-[342px]" data-node-id="529:2477" data-name="Slim · 6구">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[22px] relative shrink-0 text-[15px] text-[color:var(--color-leaf-900,#14452b)] text-center tracking-[-1%] w-[341px] whitespace-pre-wrap" data-node-id="529:2478">{`팜이와  대화 시작하기`}</p>
      </a>
      <div className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[0] left-[196px] text-[#202d25] text-[24px] text-center top-[116px] whitespace-nowrap" data-node-id="389:12672">
        <p className="leading-[1.37] mb-0">오늘은 어떤 이야기를</p>
        <p className="leading-[1.37]">나눌까요?</p>
      </div>
    </div>
  );
}

return Ai;
})();
// AI 팜이 상담 (1) 질문 입력 [모바일] · Figma 389:12673
const S389_12673 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const imgIOsIconShift = `${assetPathPrefix}/a07b3eed19b18d94.svg`;
const imgIOsIconDelete = `${assetPathPrefix}/0bf06664123bcf49.svg`;
const imgIOsIconNumber = `${assetPathPrefix}/8a86dc26981a45fb.svg`;
const imgIOsIconEmojis = `${assetPathPrefix}/efe5adc1d67110a4.svg`;
const imgIOsIconEnter = `${assetPathPrefix}/b030a55019874ccb.svg`;
const imgIOsIconGlobal = `${assetPathPrefix}/fa10ee23282e4250.svg`;
const imgIOsIconMic = `${assetPathPrefix}/a746924426655e5f.svg`;
const img = `${assetPathPrefix}/34496cc633e56cec.png`;
const imgCopy = `${assetPathPrefix}/737c3894587c715b.svg`;
const imgSound = `${assetPathPrefix}/dafe610c34737729.svg`;
const imgTypeAdd = `${assetPathPrefix}/2b8acbe21ff653fe.svg`;
const imgEllipse2 = `${assetPathPrefix}/7197b75c5337ccab.svg`;

function Wells({ className }: { className?: string }) {
  return (
    <div className={className || "h-[296px] relative rounded-tl-[19.164px] rounded-tr-[19.164px] w-[371px]"} data-node-id="396:1681" data-name="Wells / 시스템 / 한글 키보드">
      <div className="absolute content-stretch flex flex-col items-start left-0 top-[17.16px] w-[371px]" data-node-id="396:1637" data-name="iOS Keyboard - KR">
        <div className="h-[210.804px] overflow-clip relative shrink-0 w-full" data-node-id="396:1638" data-name="Keyboard / KR">
          <div className="absolute h-[143.73px] left-[2.87px] right-[2.87px] top-[7.67px]" data-node-id="396:1639" data-name="Keyboard">
            <div className="absolute h-[40.244px] left-0 right-[0.25px] top-0" data-node-id="396:1640" data-name="Top Row">
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-0 pt-[1.916px] right-[calc(90%+4.29px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1641" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1641;2:4566">
                  <p className="leading-[normal]">ㅂ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(10%+1.46px)] pt-[1.916px] right-[calc(80%+4.79px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1642" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1642;2:4566">
                  <p className="leading-[normal]">ㅈ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(20%+0.96px)] pt-[1.916px] right-[calc(70%+3.33px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1643" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1643;2:4566">
                  <p className="leading-[normal]">ㄷ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(30%+2.42px)] pt-[1.916px] right-[calc(60%+3.83px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1644" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1644;2:4566">
                  <p className="leading-[normal]">ㄱ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(40%+1.92px)] pt-[1.916px] right-[calc(50%+2.37px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1645" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1645;2:4566">
                  <p className="leading-[normal]">ㅅ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(50%+3.37px)] pt-[1.916px] right-[calc(40%+1.92px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1646" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1646;2:4566">
                  <p className="leading-[normal]">ㅛ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(60%+3.83px)] pt-[1.916px] right-[calc(30%+2.42px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1647" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1647;2:4566">
                  <p className="leading-[normal]">ㅕ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(70%+3.33px)] pt-[1.916px] right-[calc(20%+0.96px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1648" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1648;2:4566">
                  <p className="leading-[normal]">ㅑ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(80%+4.79px)] pt-[1.916px] right-[calc(10%+1.46px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1649" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1649;2:4566">
                  <p className="leading-[normal]">ㅐ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(90%+4.29px)] pt-[1.916px] right-0 rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1650" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1650;2:4566">
                  <p className="leading-[normal]">ㅔ</p>
                </div>
              </div>
            </div>
            <div className="absolute h-[40.244px] left-[18.68px] right-[18.94px] top-[51.74px]" data-node-id="396:1651" data-name="Middle Row">
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-0 pt-[1.916px] right-[calc(88.89%+5.19px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1652" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1652;2:4566">
                  <p className="leading-[normal]">ㅁ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(11.11%+0.55px)] pt-[1.916px] right-[calc(77.78%+4.6px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1653" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1653;2:4566">
                  <p className="leading-[normal]">ㄴ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(22.22%+1.15px)] pt-[1.916px] right-[calc(66.67%+4.04px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1654" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1654;2:4566">
                  <p className="leading-[normal]">ㅇ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(33.33%+1.71px)] pt-[1.916px] right-[calc(55.56%+2.49px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1655" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1655;2:4566">
                  <p className="leading-[normal]">ㄹ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(44.44%+3.26px)] pt-[1.916px] right-[calc(44.44%+2.89px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1656" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1656;2:4566">
                  <p className="leading-[normal]">ㅎ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(55.56%+2.86px)] pt-[1.916px] right-[calc(33.33%+2.34px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1657" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1657;2:4566">
                  <p className="leading-[normal]">ㅗ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(66.67%+3.41px)] pt-[1.916px] right-[calc(22.22%+0.78px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1658" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1658;2:4566">
                  <p className="leading-[normal]">ㅓ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(77.78%+4.97px)] pt-[1.916px] right-[calc(11.11%+1.19px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1659" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1659;2:4566">
                  <p className="leading-[normal]">ㅏ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(88.89%+4.56px)] pt-[1.916px] right-[-0.37px] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1660" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1660;2:4566">
                  <p className="leading-[normal]">ㅣ</p>
                </div>
              </div>
            </div>
            <div className="absolute h-[40.244px] left-0 right-[0.25px] top-[103.49px]" data-node-id="396:1661" data-name="Bottom Row">
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-0 px-[5.749px] py-[7.666px] rounded-[4.791px] top-[calc(50%-0.12px)] w-[42.161px]" data-node-id="396:1662" data-name="iOS /Key / Function">
                <div className="relative shrink-0 size-[30.662px]" data-node-id="I396:1662;3:3329" data-name="iOS / icon / Shift">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIOsIconShift} />
                </div>
              </div>
              <div className="-translate-y-1/2 absolute h-[40.244px] left-[55.58px] right-[56.53px] top-[calc(50%-0.12px)]" data-node-id="396:1663" data-name="Keys">
                <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-0 pt-[1.916px] right-[calc(85.71%+4.92px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1664" data-name="iOS /Key / Default">
                  <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1664;2:4566">
                    <p className="leading-[normal]">ㅋ</p>
                  </div>
                </div>
                <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(14.29%+0.83px)] pt-[1.916px] right-[calc(71.43%+4.09px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1665" data-name="iOS /Key / Default">
                  <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1665;2:4566">
                    <p className="leading-[normal]">ㅌ</p>
                  </div>
                </div>
                <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(28.57%+1.66px)] pt-[1.916px] right-[calc(57.14%+3.26px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1666" data-name="iOS /Key / Default">
                  <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1666;2:4566">
                    <p className="leading-[normal]">ㅊ</p>
                  </div>
                </div>
                <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(42.86%+2.49px)] pt-[1.916px] right-[calc(42.86%+2.38px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1667" data-name="iOS /Key / Default">
                  <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1667;2:4566">
                    <p className="leading-[normal]">ㅍ</p>
                  </div>
                </div>
                <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(57.14%+3.37px)] pb-[5.749px] pt-[1.916px] right-[calc(28.57%+1.55px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1668" data-name="iOS /Key / Default">
                  <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1668;2:4566">
                    <p className="leading-[normal]">ㅠ</p>
                  </div>
                </div>
                <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(71.43%+4.2px)] pb-[4.791px] right-[calc(14.29%+0.72px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1669" data-name="iOS /Key / Default">
                  <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1669;2:4566">
                    <p className="leading-[normal]">ㅜ</p>
                  </div>
                </div>
                <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(85.71%+5.03px)] pb-[5.749px] pt-[1.916px] right-[-0.11px] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1670" data-name="iOS /Key / Default">
                  <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1670;2:4566">
                    <p className="leading-[normal]">ㅡ</p>
                  </div>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center px-[5.749px] py-[7.666px] right-0 rounded-[4.791px] top-[calc(50%-0.12px)] w-[42.161px]" data-node-id="396:1671" data-name="iOS /Key / Function">
                <div className="relative shrink-0 size-[30.662px]" data-node-id="I396:1671;3:3329" data-name="iOS / icon / Delete">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIOsIconDelete} />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute content-stretch flex gap-[5.749px] items-start left-[2.87px] right-[2.87px] top-[162.89px]" data-node-id="396:1672" data-name="Function Row">
            <div className="bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col items-center justify-center px-[5.749px] py-[7.666px] relative rounded-[4.791px] shrink-0 size-[40.244px]" data-node-id="396:1673" data-name="iOS /Key / Function">
              <div className="relative shrink-0 size-[30.662px]" data-node-id="I396:1673;3:3329" data-name="iOS / icon / Number">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIOsIconNumber} />
              </div>
            </div>
            <div className="bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center px-[5.749px] py-[7.666px] relative rounded-[4.791px] shrink-0 w-[41.203px]" data-node-id="396:1674" data-name="iOS /Key / Function">
              <div className="relative shrink-0 size-[30.662px]" data-node-id="I396:1674;3:3329" data-name="iOS / icon / Emojis">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIOsIconEmojis} />
              </div>
            </div>
            <div className="bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-[1_0_0] h-[40.244px] items-center justify-center min-w-px pb-[0.958px] relative rounded-[4.791px]" data-node-id="396:1675" data-name="iOS / Key / Space">
              <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[15.331px] text-black text-center whitespace-nowrap" data-node-id="I396:1675;3:3321">
                <p className="leading-[normal]">​</p>
              </div>
            </div>
            <div className="bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center px-[5.749px] py-[7.666px] relative rounded-[4.791px] shrink-0 w-[87.196px]" data-node-id="396:1676" data-name="iOS /Key / Function">
              <div className="relative shrink-0 size-[30.662px]" data-node-id="I396:1676;3:3329" data-name="iOS / icon / Enter">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIOsIconEnter} />
              </div>
            </div>
          </div>
        </div>
        <div className="h-[68.032px] overflow-clip relative shrink-0 w-full" data-node-id="396:1677" data-name="Controller">
          <div className="absolute bottom-[0.03px] h-[32.579px] left-0 right-[0.96px]" data-node-id="396:1678" data-name="iOS / HomeIndicator" />
          <div className="-translate-y-1/2 absolute left-[21.08px] size-[38.328px] top-[calc(50%-4.81px)]" data-node-id="396:1679" data-name="iOS / icon / Global">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIOsIconGlobal} />
          </div>
          <div className="-translate-y-1/2 absolute right-[21.08px] size-[38.328px] top-[calc(50%-4.81px)]" data-node-id="396:1680" data-name="iOS / icon/Mic">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIOsIconMic} />
          </div>
        </div>
      </div>
    </div>
  );
}

type WellsAssistantResponseToolsProps = {
  className?: string;
  state?: "Default";
};

function WellsAssistantResponseTools({ className, state = "Default" }: WellsAssistantResponseToolsProps) {
  return (
    <div className={className || "h-[32.755px] relative w-[96px]"} data-node-id="3:722">
      <div className="absolute content-stretch flex gap-[var(--spacing-16,16px)] items-center left-0 p-[var(--spacing-0,0px)] top-0 w-[96px]" data-node-id="3:723" data-name="답변 도구">
        <div className="h-[32.755px] relative shrink-0 w-[30px]" data-node-id="3:724" data-name="미니팜 챗봇 캐릭터">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img} />
        </div>
        <div className="relative shrink-0 size-[16px]" data-node-id="3:725" data-name="아이콘 / copy">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCopy} />
        </div>
        <div className="relative shrink-0 size-[18px]" data-node-id="3:728" data-name="아이콘 / sound">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSound} />
        </div>
      </div>
    </div>
  );
}

type WellsIconNavigationActionProps = {
  className?: string;
  type?: "Add";
};

function WellsIconNavigationAction({ className, type = "Add" }: WellsIconNavigationActionProps) {
  return (
    <div className={className || "relative size-[18px]"} data-node-id="394:1251">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTypeAdd} />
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

function Ai() {
  return (
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="389:12673" data-name="AI 팜이 상담 (1) 질문 입력 [모바일]">
      <WellsNavigationBackControl className="absolute content-stretch cursor-pointer flex items-center left-[24px] overflow-clip p-[8px] top-[24px] w-[24px]" />
      <p className="[word-break:break-word] absolute font-['Pretendard:Bold'] leading-[1.5] left-[calc(50%-75px)] not-italic text-[#202d25] text-[18px] top-[35px] whitespace-nowrap" data-node-id="389:12676">
        AI 팜이에게 상담하기
      </p>
      <div className="absolute bg-[#d9d9d9] h-[301px] left-0 rounded-tl-[20px] rounded-tr-[20px] top-[479px] w-[390px]" data-node-id="389:12677" />
      <a className="-translate-x-1/2 absolute contents cursor-pointer left-1/2 top-[414px]" data-node-id="389:12678">
        <div className="-translate-x-1/2 absolute bg-white border border-[#117539] border-solid content-stretch flex gap-[12px] items-center left-1/2 overflow-clip pl-[18px] pr-[12px] py-[12px] rounded-[98px] top-[414px] w-[342px]" data-node-id="389:12679" data-name="대화 속 입력">
          <WellsIconNavigationAction className="relative shrink-0 size-[18px]" />
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[14px] w-[274px]" data-node-id="389:12682">
            팜이에게 묻기
          </p>
        </div>
        <div className="-translate-x-1/2 absolute contents left-[calc(50%+148.09px)] top-[417px]" data-node-id="389:12683">
          <div className="-translate-x-1/2 absolute left-[calc(50%+145px)] size-[36px] top-[420px]" data-node-id="389:12684">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
          </div>
          <div className="absolute flex h-[38.19px] items-center justify-center left-[calc(50%+131px)] top-[417px] w-[38.177px]" data-node-id="389:12685">
            <div className="flex-none rotate-[-45.09deg]">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[20px] text-white w-[30px]">↗</p>
            </div>
          </div>
        </div>
      </a>
      <a className="[word-break:break-word] absolute block cursor-pointer font-['Pretendard:Regular'] leading-[0] left-[calc(50%-104px)] not-italic text-[#59665d] text-[13px] top-[378px] whitespace-nowrap" data-node-id="389:12686">
        <p className="whitespace-pre">
          <span className="leading-[1.5]">{`미니팜이 등록되어있으신가요?  `}</span>
          <span className="[text-decoration-skip-ink:none] [text-underline-position:from-font] decoration-from-font decoration-solid leading-[1.5] underline">등록하기</span>
        </p>
      </a>
      <div className="absolute content-stretch flex flex-col gap-[18px] items-start left-[20px] top-[94px] w-[242px]" data-node-id="389:12687">
        <div className="border border-[#f0f0f0] border-solid content-stretch flex h-[48px] items-start overflow-clip relative rounded-[47px] shrink-0 w-[99px]" data-node-id="389:12688" data-name="팜이 메시지">
          <div className="bg-[var(--chat-surface,white)] content-stretch flex h-[49px] items-start pb-[14px] pl-[13px] pr-[39px] pt-[13px] relative rounded-[22px] shrink-0 w-[122px]" data-node-id="394:1257" data-name="말풍선">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#202d25] text-[14px] tracking-[-1%] whitespace-nowrap" data-node-id="I394:1257;3:516">
              안녕하세요!
            </p>
          </div>
        </div>
        <div className="border border-[#f0f0f0] border-solid content-stretch flex h-[48px] items-start overflow-clip relative rounded-[47px] shrink-0 w-[173px]" data-node-id="389:12691" data-name="팜이 메시지">
          <div className="bg-[var(--chat-surface,white)] content-stretch flex h-[49px] items-start pb-[14px] pl-[13px] pr-[17px] pt-[13px] relative rounded-[22px] shrink-0 w-[172px]" data-node-id="394:1262" data-name="말풍선">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#202d25] text-[14px] tracking-[-1%] whitespace-nowrap" data-node-id="I394:1262;3:516">
              저는 정원 친구 팜이에요.
            </p>
          </div>
        </div>
        <div className="bg-[var(--chat-surface,white)] border border-[#f0f0f0] border-solid content-stretch flex h-[48px] items-start pb-[12px] pl-[14px] pr-[20px] pt-[14px] relative rounded-[47px] shrink-0 w-[242px]" data-node-id="394:1268" data-name="팜이 메시지">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#202d25] text-[14px] tracking-[-1%] whitespace-nowrap" data-node-id="I394:1268;3:516">
            미니팜에 대해 궁금한게 있으신가요?
          </p>
        </div>
      </div>
      <WellsAssistantResponseTools className="absolute h-[32.755px] left-[20px] top-[284px] w-[96px]" />
      <Wells className="absolute h-[296px] left-[9px] rounded-tl-[19.164px] rounded-tr-[19.164px] top-[484px] w-[371px]" />
    </div>
  );
}

return Ai;
})();
// AI 팜이 상담 (2) 주제 선택 [모바일] · Figma 389:12704
const S389_12704 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const imgEllipse2 = `${assetPathPrefix}/7197b75c5337ccab.svg`;
const imgPlus = `${assetPathPrefix}/d2e413a4d1894666.svg`;
const img = `${assetPathPrefix}/34496cc633e56cec.png`;
const imgCopy = `${assetPathPrefix}/737c3894587c715b.svg`;
const imgSound = `${assetPathPrefix}/dafe610c34737729.svg`;
const imgIOsIconShift = `${assetPathPrefix}/a07b3eed19b18d94.svg`;
const imgIOsIconDelete = `${assetPathPrefix}/0bf06664123bcf49.svg`;
const imgIOsIconNumber = `${assetPathPrefix}/8a86dc26981a45fb.svg`;
const imgIOsIconEmojis = `${assetPathPrefix}/efe5adc1d67110a4.svg`;
const imgIOsIconEnter = `${assetPathPrefix}/b030a55019874ccb.svg`;
const imgIOsIconGlobal = `${assetPathPrefix}/fa10ee23282e4250.svg`;
const imgIOsIconMic = `${assetPathPrefix}/a746924426655e5f.svg`;

type WellsIconNavigationActionProps = {
  className?: string;
  type?: "Scroll top";
};

function WellsIconNavigationAction({ className, type = "Scroll top" }: WellsIconNavigationActionProps) {
  return (
    <div className={className || "h-[39px] relative w-[42.177px]"} data-node-id="394:1333">
      <div className="absolute contents left-0 top-0" data-node-id="394:1330">
        <div className="absolute left-0 size-[36px] top-[3px]" data-node-id="394:1331">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
        </div>
        <div className="absolute flex h-[38.19px] items-center justify-center left-[4px] top-0 w-[38.177px]" data-node-id="394:1332">
          <div className="flex-none rotate-[-45.09deg]">
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[20px] text-white w-[30px]">↗</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function WellsAssistantComposer({ className }: { className?: string }) {
  return (
    <div className={className || "bg-white border border-[#117539] border-solid content-stretch flex gap-[12px] items-center overflow-clip pl-[18px] pr-[12px] py-[12px] relative rounded-[98px] w-[342px]"} data-node-id="394:1325" data-name="Wells / Assistant / Composer">
      <div className="relative shrink-0 size-[18px]" data-node-id="394:1322" data-name="아이콘 / plus">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPlus} />
      </div>
      <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[14px] w-[274px]" data-node-id="394:1324">
        팜이에게 묻기
      </p>
    </div>
  );
}

type WellsAssistantResponseToolsProps = {
  className?: string;
  state?: "Default";
};

function WellsAssistantResponseTools({ className, state = "Default" }: WellsAssistantResponseToolsProps) {
  return (
    <div className={className || "h-[32.755px] relative w-[96px]"} data-node-id="3:722">
      <div className="absolute content-stretch flex gap-[var(--spacing-16,16px)] items-center left-0 p-[var(--spacing-0,0px)] top-0 w-[96px]" data-node-id="3:723" data-name="답변 도구">
        <div className="h-[32.755px] relative shrink-0 w-[30px]" data-node-id="3:724" data-name="미니팜 챗봇 캐릭터">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img} />
        </div>
        <div className="relative shrink-0 size-[16px]" data-node-id="3:725" data-name="아이콘 / copy">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCopy} />
        </div>
        <div className="relative shrink-0 size-[18px]" data-node-id="3:728" data-name="아이콘 / sound">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSound} />
        </div>
      </div>
    </div>
  );
}

function Wells({ className }: { className?: string }) {
  return (
    <div className={className || "h-[296px] relative rounded-tl-[19.164px] rounded-tr-[19.164px] w-[371px]"} data-node-id="396:1681" data-name="Wells / 시스템 / 한글 키보드">
      <div className="absolute content-stretch flex flex-col items-start left-0 top-[17.16px] w-[371px]" data-node-id="396:1637" data-name="iOS Keyboard - KR">
        <div className="h-[210.804px] overflow-clip relative shrink-0 w-full" data-node-id="396:1638" data-name="Keyboard / KR">
          <div className="absolute h-[143.73px] left-[2.87px] right-[2.87px] top-[7.67px]" data-node-id="396:1639" data-name="Keyboard">
            <div className="absolute h-[40.244px] left-0 right-[0.25px] top-0" data-node-id="396:1640" data-name="Top Row">
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-0 pt-[1.916px] right-[calc(90%+4.29px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1641" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1641;2:4566">
                  <p className="leading-[normal]">ㅂ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(10%+1.46px)] pt-[1.916px] right-[calc(80%+4.79px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1642" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1642;2:4566">
                  <p className="leading-[normal]">ㅈ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(20%+0.96px)] pt-[1.916px] right-[calc(70%+3.33px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1643" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1643;2:4566">
                  <p className="leading-[normal]">ㄷ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(30%+2.42px)] pt-[1.916px] right-[calc(60%+3.83px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1644" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1644;2:4566">
                  <p className="leading-[normal]">ㄱ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(40%+1.92px)] pt-[1.916px] right-[calc(50%+2.37px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1645" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1645;2:4566">
                  <p className="leading-[normal]">ㅅ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(50%+3.37px)] pt-[1.916px] right-[calc(40%+1.92px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1646" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1646;2:4566">
                  <p className="leading-[normal]">ㅛ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(60%+3.83px)] pt-[1.916px] right-[calc(30%+2.42px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1647" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1647;2:4566">
                  <p className="leading-[normal]">ㅕ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(70%+3.33px)] pt-[1.916px] right-[calc(20%+0.96px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1648" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1648;2:4566">
                  <p className="leading-[normal]">ㅑ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(80%+4.79px)] pt-[1.916px] right-[calc(10%+1.46px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1649" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1649;2:4566">
                  <p className="leading-[normal]">ㅐ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(90%+4.29px)] pt-[1.916px] right-0 rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1650" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1650;2:4566">
                  <p className="leading-[normal]">ㅔ</p>
                </div>
              </div>
            </div>
            <div className="absolute h-[40.244px] left-[18.68px] right-[18.94px] top-[51.74px]" data-node-id="396:1651" data-name="Middle Row">
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-0 pt-[1.916px] right-[calc(88.89%+5.19px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1652" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1652;2:4566">
                  <p className="leading-[normal]">ㅁ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(11.11%+0.55px)] pt-[1.916px] right-[calc(77.78%+4.6px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1653" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1653;2:4566">
                  <p className="leading-[normal]">ㄴ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(22.22%+1.15px)] pt-[1.916px] right-[calc(66.67%+4.04px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1654" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1654;2:4566">
                  <p className="leading-[normal]">ㅇ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(33.33%+1.71px)] pt-[1.916px] right-[calc(55.56%+2.49px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1655" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1655;2:4566">
                  <p className="leading-[normal]">ㄹ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(44.44%+3.26px)] pt-[1.916px] right-[calc(44.44%+2.89px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1656" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1656;2:4566">
                  <p className="leading-[normal]">ㅎ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(55.56%+2.86px)] pt-[1.916px] right-[calc(33.33%+2.34px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1657" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1657;2:4566">
                  <p className="leading-[normal]">ㅗ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(66.67%+3.41px)] pt-[1.916px] right-[calc(22.22%+0.78px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1658" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1658;2:4566">
                  <p className="leading-[normal]">ㅓ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(77.78%+4.97px)] pt-[1.916px] right-[calc(11.11%+1.19px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1659" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1659;2:4566">
                  <p className="leading-[normal]">ㅏ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(88.89%+4.56px)] pt-[1.916px] right-[-0.37px] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1660" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1660;2:4566">
                  <p className="leading-[normal]">ㅣ</p>
                </div>
              </div>
            </div>
            <div className="absolute h-[40.244px] left-0 right-[0.25px] top-[103.49px]" data-node-id="396:1661" data-name="Bottom Row">
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-0 px-[5.749px] py-[7.666px] rounded-[4.791px] top-[calc(50%-0.12px)] w-[42.161px]" data-node-id="396:1662" data-name="iOS /Key / Function">
                <div className="relative shrink-0 size-[30.662px]" data-node-id="I396:1662;3:3329" data-name="iOS / icon / Shift">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIOsIconShift} />
                </div>
              </div>
              <div className="-translate-y-1/2 absolute h-[40.244px] left-[55.58px] right-[56.53px] top-[calc(50%-0.12px)]" data-node-id="396:1663" data-name="Keys">
                <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-0 pt-[1.916px] right-[calc(85.71%+4.92px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1664" data-name="iOS /Key / Default">
                  <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1664;2:4566">
                    <p className="leading-[normal]">ㅋ</p>
                  </div>
                </div>
                <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(14.29%+0.83px)] pt-[1.916px] right-[calc(71.43%+4.09px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1665" data-name="iOS /Key / Default">
                  <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1665;2:4566">
                    <p className="leading-[normal]">ㅌ</p>
                  </div>
                </div>
                <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(28.57%+1.66px)] pt-[1.916px] right-[calc(57.14%+3.26px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1666" data-name="iOS /Key / Default">
                  <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1666;2:4566">
                    <p className="leading-[normal]">ㅊ</p>
                  </div>
                </div>
                <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(42.86%+2.49px)] pt-[1.916px] right-[calc(42.86%+2.38px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1667" data-name="iOS /Key / Default">
                  <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1667;2:4566">
                    <p className="leading-[normal]">ㅍ</p>
                  </div>
                </div>
                <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(57.14%+3.37px)] pb-[5.749px] pt-[1.916px] right-[calc(28.57%+1.55px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1668" data-name="iOS /Key / Default">
                  <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1668;2:4566">
                    <p className="leading-[normal]">ㅠ</p>
                  </div>
                </div>
                <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(71.43%+4.2px)] pb-[4.791px] right-[calc(14.29%+0.72px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1669" data-name="iOS /Key / Default">
                  <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1669;2:4566">
                    <p className="leading-[normal]">ㅜ</p>
                  </div>
                </div>
                <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(85.71%+5.03px)] pb-[5.749px] pt-[1.916px] right-[-0.11px] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1670" data-name="iOS /Key / Default">
                  <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1670;2:4566">
                    <p className="leading-[normal]">ㅡ</p>
                  </div>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center px-[5.749px] py-[7.666px] right-0 rounded-[4.791px] top-[calc(50%-0.12px)] w-[42.161px]" data-node-id="396:1671" data-name="iOS /Key / Function">
                <div className="relative shrink-0 size-[30.662px]" data-node-id="I396:1671;3:3329" data-name="iOS / icon / Delete">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIOsIconDelete} />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute content-stretch flex gap-[5.749px] items-start left-[2.87px] right-[2.87px] top-[162.89px]" data-node-id="396:1672" data-name="Function Row">
            <div className="bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col items-center justify-center px-[5.749px] py-[7.666px] relative rounded-[4.791px] shrink-0 size-[40.244px]" data-node-id="396:1673" data-name="iOS /Key / Function">
              <div className="relative shrink-0 size-[30.662px]" data-node-id="I396:1673;3:3329" data-name="iOS / icon / Number">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIOsIconNumber} />
              </div>
            </div>
            <div className="bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center px-[5.749px] py-[7.666px] relative rounded-[4.791px] shrink-0 w-[41.203px]" data-node-id="396:1674" data-name="iOS /Key / Function">
              <div className="relative shrink-0 size-[30.662px]" data-node-id="I396:1674;3:3329" data-name="iOS / icon / Emojis">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIOsIconEmojis} />
              </div>
            </div>
            <div className="bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-[1_0_0] h-[40.244px] items-center justify-center min-w-px pb-[0.958px] relative rounded-[4.791px]" data-node-id="396:1675" data-name="iOS / Key / Space">
              <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[15.331px] text-black text-center whitespace-nowrap" data-node-id="I396:1675;3:3321">
                <p className="leading-[normal]">​</p>
              </div>
            </div>
            <div className="bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center px-[5.749px] py-[7.666px] relative rounded-[4.791px] shrink-0 w-[87.196px]" data-node-id="396:1676" data-name="iOS /Key / Function">
              <div className="relative shrink-0 size-[30.662px]" data-node-id="I396:1676;3:3329" data-name="iOS / icon / Enter">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIOsIconEnter} />
              </div>
            </div>
          </div>
        </div>
        <div className="h-[68.032px] overflow-clip relative shrink-0 w-full" data-node-id="396:1677" data-name="Controller">
          <div className="absolute bottom-[0.03px] h-[32.579px] left-0 right-[0.96px]" data-node-id="396:1678" data-name="iOS / HomeIndicator" />
          <div className="-translate-y-1/2 absolute left-[21.08px] size-[38.328px] top-[calc(50%-4.81px)]" data-node-id="396:1679" data-name="iOS / icon / Global">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIOsIconGlobal} />
          </div>
          <div className="-translate-y-1/2 absolute right-[21.08px] size-[38.328px] top-[calc(50%-4.81px)]" data-node-id="396:1680" data-name="iOS / icon/Mic">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIOsIconMic} />
          </div>
        </div>
      </div>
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

function Ai() {
  return (
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="389:12704" data-name="AI 팜이 상담 (2) 주제 선택 [모바일]">
      <div className="absolute bg-[var(--chat-surface,white)] border border-[#f0f0f0] border-solid content-stretch flex h-[48px] items-start left-[20px] pb-[12px] pl-[14px] pr-[20px] pt-[14px] rounded-[47px] top-[96px] w-[242px]" data-node-id="394:1279" data-name="팜이 메시지">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#202d25] text-[14px] tracking-[-1%] whitespace-nowrap" data-node-id="I394:1279;3:516">
          미니팜에 대해 궁금한게 있으신가요?
        </p>
      </div>
      <div className="absolute bg-[#ddf6e3] content-stretch flex h-[48px] items-start left-[232px] pl-[13px] pr-[15px] py-[13px] rounded-[42px] top-[161px] w-[138px]" data-node-id="394:1285" data-name="말풍선">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#202d25] text-[14px] tracking-[-1%] whitespace-nowrap" data-node-id="I394:1285;3:514">
          내 미니팜이 궁금해
        </p>
      </div>
      <WellsNavigationBackControl className="absolute content-stretch cursor-pointer flex items-center left-[24px] overflow-clip p-[8px] top-[24px] w-[24px]" />
      <p className="[word-break:break-word] absolute font-['Pretendard:Bold'] leading-[1.5] left-[calc(50%-75px)] not-italic text-[#202d25] text-[18px] top-[35px] whitespace-nowrap" data-node-id="389:12712">
        AI 팜이에게 상담하기
      </p>
      <a className="[word-break:break-word] absolute block cursor-pointer font-['Pretendard:Regular'] leading-[0] left-[calc(50%-104px)] not-italic text-[#59665d] text-[13px] top-[378px] whitespace-nowrap" data-node-id="389:12713">
        <p className="whitespace-pre">
          <span className="leading-[1.5]">{`미니팜이 등록되어있으신가요?  `}</span>
          <span className="[text-decoration-skip-ink:none] [text-underline-position:from-font] decoration-from-font decoration-solid leading-[1.5] underline">등록하기</span>
        </p>
      </a>
      <div className="[word-break:break-word] absolute bg-[var(--chat-surface,white)] content-stretch flex flex-col gap-[14px] items-start leading-[1.5] left-[24px] overflow-clip p-[18px] rounded-[20px] shadow-[0px_0px_27px_0px_#0000000f] top-[227px] w-[340px] whitespace-nowrap" data-node-id="529:2501" data-name="관심 주제 선택 카드">
        <p className="font-['Noto_Sans_KR:Medium'] font-medium relative shrink-0 text-[#202d25] text-[14px]" data-node-id="529:2502">
          함께 이야기할 주제
        </p>
        <a className="content-stretch cursor-pointer flex gap-[12px] items-start overflow-clip relative shrink-0 text-[#117539] text-left w-[306px]" data-node-id="529:2503" data-name="미니팜 상태 확인">
          <p className="font-['Noto_Sans_KR:Regular'] font-normal relative shrink-0 text-[16px]" data-node-id="529:2504">
            ●
          </p>
          <p className="font-['Noto_Sans_KR:Medium'] font-medium relative shrink-0 text-[14px]" data-node-id="529:2505">
            미니팜 상태 확인
          </p>
        </a>
        <a className="content-stretch cursor-pointer flex gap-[12px] items-start overflow-clip relative shrink-0 text-left w-[306px]" data-node-id="529:2506" data-name="식물 키우기 고민">
          <p className="font-['Noto_Sans_KR:Regular'] font-normal relative shrink-0 text-[#59665d] text-[16px]" data-node-id="529:2507">
            ○
          </p>
          <p className="font-['Noto_Sans_KR:Medium'] font-medium relative shrink-0 text-[#202d25] text-[14px]" data-node-id="529:2508">
            식물 키우기 고민
          </p>
        </a>
        <a className="content-stretch cursor-pointer flex gap-[12px] items-start overflow-clip relative shrink-0 text-left w-[306px]" data-node-id="529:2509" data-name="오늘의 일상 이야기">
          <p className="font-['Noto_Sans_KR:Regular'] font-normal relative shrink-0 text-[#59665d] text-[16px]" data-node-id="529:2510">
            ○
          </p>
          <p className="font-['Noto_Sans_KR:Medium'] font-medium relative shrink-0 text-[#202d25] text-[14px]" data-node-id="529:2511">
            오늘의 일상 이야기
          </p>
        </a>
      </div>
      <div className="absolute bg-[#d9d9d9] h-[301px] left-0 rounded-tl-[20px] rounded-tr-[20px] top-[479px] w-[390px]" data-node-id="389:12725" />
      <Wells className="absolute h-[296px] left-[9px] rounded-tl-[19.164px] rounded-tr-[19.164px] top-[484px] w-[371px]" />
      <WellsAssistantResponseTools className="absolute h-[32.755px] left-[20px] top-[154px] w-[96px]" />
      <WellsAssistantComposer className="absolute bg-white border border-[#117539] border-solid content-stretch flex gap-[12px] items-center left-[21px] overflow-clip pl-[18px] pr-[12px] py-[12px] rounded-[98px] top-[415px] w-[342px]" />
      <WellsIconNavigationAction className="absolute block cursor-pointer h-[39px] left-[319px] top-[418px] w-[42.177px]" />
    </div>
  );
}

return Ai;
})();
// AI 팜이 상담 (3) 물 부족 안내 [모바일] · Figma 389:12742
const S389_12742 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const img = `${assetPathPrefix}/34496cc633e56cec.png`;
const imgCopy = `${assetPathPrefix}/737c3894587c715b.svg`;
const imgSound = `${assetPathPrefix}/dafe610c34737729.svg`;
const imgEllipse2 = `${assetPathPrefix}/7197b75c5337ccab.svg`;
const imgPlus = `${assetPathPrefix}/d2e413a4d1894666.svg`;

type WellsAssistantResponseToolsProps = {
  className?: string;
  state?: "Default";
};

function WellsAssistantResponseTools({ className, state = "Default" }: WellsAssistantResponseToolsProps) {
  return (
    <div className={className || "h-[32.755px] relative w-[96px]"} data-node-id="3:722">
      <div className="absolute content-stretch flex gap-[var(--spacing-16,16px)] items-center left-0 p-[var(--spacing-0,0px)] top-0 w-[96px]" data-node-id="3:723" data-name="답변 도구">
        <div className="h-[32.755px] relative shrink-0 w-[30px]" data-node-id="3:724" data-name="미니팜 챗봇 캐릭터">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img} />
        </div>
        <div className="relative shrink-0 size-[16px]" data-node-id="3:725" data-name="아이콘 / copy">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCopy} />
        </div>
        <div className="relative shrink-0 size-[18px]" data-node-id="3:728" data-name="아이콘 / sound">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSound} />
        </div>
      </div>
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

type WellsIconNavigationActionProps = {
  className?: string;
  type?: "Scroll top";
};

function WellsIconNavigationAction({ className, type = "Scroll top" }: WellsIconNavigationActionProps) {
  return (
    <div className={className || "h-[39px] relative w-[42.177px]"} data-node-id="394:1333">
      <div className="absolute contents left-0 top-0" data-node-id="394:1330">
        <div className="absolute left-0 size-[36px] top-[3px]" data-node-id="394:1331">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
        </div>
        <div className="absolute flex h-[38.19px] items-center justify-center left-[4px] top-0 w-[38.177px]" data-node-id="394:1332">
          <div className="flex-none rotate-[-45.09deg]">
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[20px] text-white w-[30px]">↗</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function WellsAssistantComposer({ className }: { className?: string }) {
  return (
    <div className={className || "bg-white border border-[#117539] border-solid content-stretch flex gap-[12px] items-center overflow-clip pl-[18px] pr-[12px] py-[12px] relative rounded-[98px] w-[342px]"} data-node-id="394:1325" data-name="Wells / Assistant / Composer">
      <div className="relative shrink-0 size-[18px]" data-node-id="394:1322" data-name="아이콘 / plus">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPlus} />
      </div>
      <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[14px] w-[274px]" data-node-id="394:1324">
        팜이에게 묻기
      </p>
    </div>
  );
}

function WellsAi82X({ className }: { className?: string }) {
  return (
    <div className={className || "[word-break:break-word] content-stretch flex flex-col gap-[5px] items-start leading-[1.5] relative w-[82px] whitespace-nowrap"} data-node-id="394:1341" data-name="Wells / AI 팜이 상담 / 온도 · 82x51">
      <p className="font-['Noto_Sans_KR:Regular'] font-normal relative shrink-0 text-[#59665d] text-[11px]" data-node-id="394:1339">
        온도
      </p>
      <p className="font-['Noto_Sans_KR:Bold'] font-bold relative shrink-0 text-[#202d25] text-[19px]" data-node-id="394:1340">
        22°C
      </p>
    </div>
  );
}

function Ai() {
  return (
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="389:12742" data-name="AI 팜이 상담 (3) 물 부족 안내 [모바일]">
      <div className="absolute bg-[var(--color-white,white)] content-stretch drop-shadow-[0px_0px_13.5px_#0000000f] flex flex-col gap-[13px] items-start left-[24px] p-[21px] rounded-[24px] top-[335px] w-[342px]" data-node-id="389:12743" data-name="연결된 미니팜 상태 카드">
        <div className="content-stretch flex items-start justify-between relative shrink-0 w-[300px]" data-node-id="389:12744" data-name="기기명과 예시 표시">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] relative shrink-0 text-[#202d25] text-[18px] whitespace-nowrap" data-node-id="389:12745">
            쑥쑥이🎶
          </p>
        </div>
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[15px] whitespace-nowrap" data-node-id="389:12746">
          청경채 · 키우는 중
        </p>
        <div className="bg-[#f3f5f4] content-stretch flex gap-[12px] items-start p-[14px] relative rounded-[16px] shrink-0 w-[300px]" data-node-id="389:12747" data-name="온도 조명 급수 요약">
          <WellsAi82X className="[word-break:break-word] content-stretch flex flex-col gap-[5px] items-start leading-[1.5] relative shrink-0 w-[82px] whitespace-nowrap" />
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[5px] items-start leading-[1.5] relative shrink-0 w-[82px] whitespace-nowrap" data-node-id="394:1349" data-name="조명">
            <p className="font-['Noto_Sans_KR:Regular'] font-normal relative shrink-0 text-[#59665d] text-[11px]" data-node-id="I394:1349;394:1339">
              조명
            </p>
            <p className="font-['Noto_Sans_KR:Bold'] font-bold relative shrink-0 text-[#202d25] text-[19px]" data-node-id="I394:1349;394:1340">
              켜짐
            </p>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[5px] items-start leading-[1.5] relative shrink-0 w-[82px] whitespace-nowrap" data-node-id="389:12754" data-name="물 잔량">
            <p className="font-['Noto_Sans_KR:Regular'] font-normal relative shrink-0 text-[#59665d] text-[11px]" data-node-id="389:12755">
              물 잔량
            </p>
            <p className="font-['Noto_Sans_KR:Bold'] font-bold relative shrink-0 text-[#117539] text-[19px]" data-node-id="389:12756">
              부족
            </p>
          </div>
        </div>
        <a className="bg-[var(--color-ui-deep-forest,#14452b)] content-stretch cursor-pointer flex h-[45px] items-center justify-center relative rounded-[44px] shrink-0 w-[300px]" data-node-id="394:1355" data-name="스마트 제어 열기">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[14px] text-left text-white whitespace-nowrap" data-node-id="I394:1355;519:2120">
            스마트 제어 열기
          </p>
        </a>
        <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] left-[246px] text-[13px] text-[color:var(--color-foundation-primary-green,#2f8f4e)] top-[23px] whitespace-nowrap" data-node-id="389:12759">
          기기등록 완료
        </p>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[18px] items-start left-[20px] top-[159px] w-[240px]" data-node-id="389:12760">
        <div className="bg-[var(--chat-surface,white)] border border-[#f0f0f0] border-solid content-stretch flex h-[48px] items-start pb-[12px] pl-[14px] pr-[17px] pt-[14px] relative rounded-[52px] shrink-0 w-[240px]" data-node-id="394:1361" data-name="말풍선">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#202d25] text-[14px] tracking-[-1%] whitespace-nowrap" data-node-id="I394:1361;3:516">
            청경채가 건강하게 잘 자라고 있어요!
          </p>
        </div>
        <div className="bg-[var(--chat-surface,white)] border border-[#f0f0f0] border-solid content-stretch flex h-[48px] items-start pb-[12px] pl-[14px] pr-[16px] pt-[14px] relative rounded-[52px] shrink-0 w-[213px]" data-node-id="394:1366" data-name="말풍선">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#202d25] text-[14px] tracking-[-1%] whitespace-nowrap" data-node-id="I394:1366;3:516">
            지금은 물 보충이 필요해 보여요.
          </p>
        </div>
      </div>
      <WellsAssistantComposer className="absolute bg-white border border-[#117539] border-solid content-stretch flex gap-[12px] items-center left-[24px] overflow-clip pl-[18px] pr-[12px] py-[12px] rounded-[98px] top-[707px] w-[342px]" />
      <WellsIconNavigationAction className="absolute block cursor-pointer h-[39px] left-[321px] top-[710px] w-[42.177px]" />
      <WellsNavigationBackControl className="absolute content-stretch cursor-pointer flex items-center left-[24px] overflow-clip p-[8px] top-[24px] w-[24px]" />
      <p className="[word-break:break-word] absolute font-['Pretendard:Bold'] leading-[1.5] left-[calc(50%-75px)] not-italic text-[#202d25] text-[18px] top-[35px] whitespace-nowrap" data-node-id="389:12774">
        AI 팜이에게 상담하기
      </p>
      <WellsAssistantResponseTools className="absolute h-[32.755px] left-[20px] top-[283px] w-[96px]" />
      <div className="absolute bg-[#ddf6e3] content-stretch flex h-[48px] items-start left-[232px] pl-[13px] pr-[15px] py-[13px] rounded-[42px] top-[94px] w-[138px]" data-node-id="394:1387" data-name="말풍선">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#202d25] text-[14px] tracking-[-1%] whitespace-nowrap" data-node-id="I394:1387;3:514">
          내 미니팜이 궁금해
        </p>
      </div>
      <a className="absolute bg-[#ddf6e3] content-stretch cursor-pointer flex h-[48px] items-start left-[241px] p-[13px] rounded-[42px] top-[605px] w-[129px]" data-node-id="394:1392" data-name="말풍선">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#202d25] text-[14px] text-left tracking-[-1%] whitespace-nowrap" data-node-id="I394:1392;3:514">
          물은 어떻게 채워?
        </p>
      </a>
    </div>
  );
}

return Ai;
})();
// AI 팜이 상담 (4) 물 보충 방법 [모바일] · Figma 389:12786
const S389_12786 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const img = `${assetPathPrefix}/34496cc633e56cec.png`;
const imgCopy = `${assetPathPrefix}/47b2b141512ba6ff.svg`;
const imgSound = `${assetPathPrefix}/79b5164d6d062113.svg`;
const imgEllipse2 = `${assetPathPrefix}/7197b75c5337ccab.svg`;
const imgPlus = `${assetPathPrefix}/d2e413a4d1894666.svg`;

type WellsAssistantResponseToolsProps = {
  className?: string;
  state?: "Active";
};

function WellsAssistantResponseTools({ className, state = "Active" }: WellsAssistantResponseToolsProps) {
  return (
    <div className={className || "content-stretch flex gap-[16px] items-center relative w-[96px]"} data-node-id="394:1428">
      <div className="h-[32.755px] relative shrink-0 w-[30px]" data-node-id="394:1422" data-name="미니팜 챗봇 캐릭터">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img} />
      </div>
      <div className="relative shrink-0 size-[16px]" data-node-id="394:1423" data-name="아이콘 / copy">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCopy} />
      </div>
      <div className="relative shrink-0 size-[18px]" data-node-id="394:1426" data-name="아이콘 / sound">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSound} />
      </div>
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

type WellsIconNavigationActionProps = {
  className?: string;
  type?: "Scroll top";
};

function WellsIconNavigationAction({ className, type = "Scroll top" }: WellsIconNavigationActionProps) {
  return (
    <div className={className || "h-[39px] relative w-[42.177px]"} data-node-id="394:1333">
      <div className="absolute contents left-0 top-0" data-node-id="394:1330">
        <div className="absolute left-0 size-[36px] top-[3px]" data-node-id="394:1331">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
        </div>
        <div className="absolute flex h-[38.19px] items-center justify-center left-[4px] top-0 w-[38.177px]" data-node-id="394:1332">
          <div className="flex-none rotate-[-45.09deg]">
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[20px] text-white w-[30px]">↗</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function WellsAssistantComposer({ className }: { className?: string }) {
  return (
    <div className={className || "bg-white border border-[#117539] border-solid content-stretch flex gap-[12px] items-center overflow-clip pl-[18px] pr-[12px] py-[12px] relative rounded-[98px] w-[342px]"} data-node-id="394:1325" data-name="Wells / Assistant / Composer">
      <div className="relative shrink-0 size-[18px]" data-node-id="394:1322" data-name="아이콘 / plus">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPlus} />
      </div>
      <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[14px] w-[274px]" data-node-id="394:1324">
        팜이에게 묻기
      </p>
    </div>
  );
}

function Ai() {
  return (
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="389:12786" data-name="AI 팜이 상담 (4) 물 보충 방법 [모바일]">
      <div className="absolute bg-[var(--color-white,white)] content-stretch drop-shadow-[0px_0px_13.5px_#0000000f] flex flex-col gap-[13px] items-start left-[24px] p-[21px] rounded-[24px] top-[335px] w-[342px]" data-node-id="389:12787" data-name="물 보충 안내 카드">
        <div className="content-stretch flex items-start justify-between relative shrink-0 w-[300px]" data-node-id="389:12788" data-name="기기명과 예시 표시">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] relative shrink-0 text-[#202d25] text-[16px] whitespace-nowrap" data-node-id="389:12789">
            물을 채우는 순서
          </p>
        </div>
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[13px] whitespace-nowrap" data-node-id="389:12790">
          청경체 · 물 보충 안내
        </p>
        <div className="[word-break:break-word] bg-[#f3f5f4] content-stretch flex flex-col font-['Noto_Sans_KR:Regular'] font-normal gap-[8px] items-start leading-[1.5] p-[14px] relative rounded-[16px] shrink-0 text-[12px] text-[color:var(--color-ui-deep-ink,#28352b)] w-[300px] whitespace-pre-wrap" data-node-id="389:12791" data-name="물 보충 3단계">
          <p className="h-[20px] relative shrink-0 w-[272px]" data-node-id="389:12792">{`01   제품 안내에 따라 물통을 열어요`}</p>
          <p className="h-[20px] relative shrink-0 w-[272px]" data-node-id="389:12793">{`02   최대 수위선을 넘지 않게 채워요`}</p>
          <p className="h-[20px] relative shrink-0 w-[272px]" data-node-id="389:12794">{`03   물통을 제자리에 장착해요`}</p>
        </div>
        <a className="bg-[var(--color-ui-deep-forest,#14452b)] content-stretch cursor-pointer flex h-[45px] items-center justify-center relative rounded-[44px] shrink-0 w-[300px]" data-node-id="394:1397" data-name="스마트 제어 열기">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[14px] text-left text-white whitespace-nowrap" data-node-id="I394:1397;519:2120">
            물 보충했어요
          </p>
        </a>
        <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] left-[256px] text-[#59665d] text-[13px] top-[23px] whitespace-nowrap" data-node-id="389:12797">
          관리 가이드
        </p>
      </div>
      <div className="absolute bg-[var(--chat-surface,white)] border border-[#f0f0f0] border-solid content-stretch flex h-[48px] items-start left-[18px] pt-[14px] px-[14px] rounded-[52px] top-[159px]" data-node-id="394:1403" data-name="말풍선">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#202d25] text-[14px] whitespace-nowrap" data-node-id="I394:1403;3:516">
          물통의 수위를 먼저 확인해주세요.
        </p>
      </div>
      <div className="absolute bg-[var(--chat-surface,white)] border border-[#f0f0f0] border-solid content-stretch flex h-[48px] items-start left-[18px] pt-[14px] px-[14px] rounded-[52px] top-[224px]" data-node-id="394:1408" data-name="말풍선">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#202d25] text-[14px] whitespace-nowrap" data-node-id="I394:1408;3:516">
          아래 순서대로 천천히 따라 해보세요.
        </p>
      </div>
      <WellsAssistantComposer className="absolute bg-white border border-[#117539] border-solid content-stretch flex gap-[12px] items-center left-[24px] overflow-clip pl-[18px] pr-[12px] py-[12px] rounded-[98px] top-[707px] w-[342px]" />
      <WellsIconNavigationAction className="absolute block cursor-pointer h-[39px] left-[321px] top-[710px] w-[42.177px]" />
      <WellsNavigationBackControl className="absolute content-stretch cursor-pointer flex items-center left-[24px] overflow-clip p-[8px] top-[24px] w-[24px]" />
      <p className="[word-break:break-word] absolute font-['Pretendard:Bold'] leading-[1.5] left-[calc(50%-75px)] not-italic text-[#202d25] text-[18px] top-[35px] whitespace-nowrap" data-node-id="389:12811">
        AI 팜이에게 상담하기
      </p>
      <WellsAssistantResponseTools className="absolute content-stretch flex gap-[16px] items-center left-[18px] top-[285px] w-[96px]" />
      <div className="absolute bg-[#ddf6e3] content-stretch flex h-[48px] items-start left-[244px] p-[13px] rounded-[42px] top-[94px] w-[129px]" data-node-id="394:1436" data-name="말풍선">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#202d25] text-[14px] tracking-[-1%] whitespace-nowrap" data-node-id="I394:1436;3:514">
          물은 어떻게 채워?
        </p>
      </div>
    </div>
  );
}

return Ai;
})();
// AI 팜이 상담 (5) 물 보충 완료 [모바일] · Figma 389:12821
const S389_12821 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const img = `${assetPathPrefix}/34496cc633e56cec.png`;
const imgCopy = `${assetPathPrefix}/fcb1eece08efa39b.svg`;
const imgSound = `${assetPathPrefix}/79b5164d6d062113.svg`;
const imgCopy1 = `${assetPathPrefix}/737c3894587c715b.svg`;
const imgSound1 = `${assetPathPrefix}/dafe610c34737729.svg`;
const imgEllipse2 = `${assetPathPrefix}/7197b75c5337ccab.svg`;
const imgPlus = `${assetPathPrefix}/d2e413a4d1894666.svg`;

function WellsLegacyResponseTools({ className }: { className?: string }) {
  return (
    <div className={className || "content-stretch flex gap-[16px] items-center relative w-[96px]"} data-node-id="394:1510" data-name="Wells / Legacy / Response Tools · 394:1510">
      <div className="h-[32.755px] relative shrink-0 w-[30px]" data-node-id="394:1504" data-name="미니팜 챗봇 캐릭터">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img} />
      </div>
      <div className="relative shrink-0 size-[16px]" data-node-id="394:1505" data-name="아이콘 / copy">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCopy} />
      </div>
      <div className="relative shrink-0 size-[18px]" data-node-id="394:1508" data-name="아이콘 / sound">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSound} />
      </div>
    </div>
  );
}

type WellsAssistantResponseToolsProps = {
  className?: string;
  state?: "Default";
};

function WellsAssistantResponseTools({ className, state = "Default" }: WellsAssistantResponseToolsProps) {
  return (
    <div className={className || "h-[32.755px] relative w-[96px]"} data-node-id="3:722">
      <div className="absolute content-stretch flex gap-[var(--spacing-16,16px)] items-center left-0 p-[var(--spacing-0,0px)] top-0 w-[96px]" data-node-id="3:723" data-name="답변 도구">
        <div className="h-[32.755px] relative shrink-0 w-[30px]" data-node-id="3:724" data-name="미니팜 챗봇 캐릭터">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img} />
        </div>
        <div className="relative shrink-0 size-[16px]" data-node-id="3:725" data-name="아이콘 / copy">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCopy1} />
        </div>
        <div className="relative shrink-0 size-[18px]" data-node-id="3:728" data-name="아이콘 / sound">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSound1} />
        </div>
      </div>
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

type WellsIconNavigationActionProps = {
  className?: string;
  type?: "Scroll top";
};

function WellsIconNavigationAction({ className, type = "Scroll top" }: WellsIconNavigationActionProps) {
  return (
    <div className={className || "h-[39px] relative w-[42.177px]"} data-node-id="394:1333">
      <div className="absolute contents left-0 top-0" data-node-id="394:1330">
        <div className="absolute left-0 size-[36px] top-[3px]" data-node-id="394:1331">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
        </div>
        <div className="absolute flex h-[38.19px] items-center justify-center left-[4px] top-0 w-[38.177px]" data-node-id="394:1332">
          <div className="flex-none rotate-[-45.09deg]">
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[20px] text-white w-[30px]">↗</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function WellsAssistantComposer({ className }: { className?: string }) {
  return (
    <div className={className || "bg-white border border-[#117539] border-solid content-stretch flex gap-[12px] items-center overflow-clip pl-[18px] pr-[12px] py-[12px] relative rounded-[98px] w-[342px]"} data-node-id="394:1325" data-name="Wells / Assistant / Composer">
      <div className="relative shrink-0 size-[18px]" data-node-id="394:1322" data-name="아이콘 / plus">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPlus} />
      </div>
      <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[14px] w-[274px]" data-node-id="394:1324">
        팜이에게 묻기
      </p>
    </div>
  );
}

type WellsDeviceDeviceStatusCardProps = {
  className?: string;
  view?: "Summary";
};

function WellsDeviceDeviceStatusCard({ className, view = "Summary" }: WellsDeviceDeviceStatusCardProps) {
  return (
    <div className={className || "bg-[var(--neutral-pure-white,white)] drop-shadow-[0px_0px_13.5px_#0000000f] h-[191px] relative rounded-[24px] w-[342px]"} data-node-id="3:444">
      <div className="absolute h-[24px] left-[21px] top-[21px] w-[300px]" data-node-id="3:445" data-name="기기명과 예시 표시">
        <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[24px] left-0 text-[#202d25] text-[16px] top-0 tracking-[-1%] whitespace-nowrap" data-node-id="3:446">
          쑥쑥이
        </p>
      </div>
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[18px] left-[21px] text-[#59665d] text-[13px] top-[58px] tracking-[-1%] w-[100px]" data-node-id="3:447">
        청경채 · 키우는 중
      </p>
      <div className="[word-break:break-word] absolute bg-[#f3f5f4] h-[79px] left-[21px] rounded-[16px] top-[91px] tracking-[-1%] w-[300px]" data-node-id="3:448" data-name="온도 조명 급수 요약">
        <div className="absolute h-[51px] left-[14px] top-[14px] w-[82px]" data-node-id="3:449" data-name="온도">
          <p className="absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[16px] left-0 text-[#59665d] text-[11px] top-0 whitespace-nowrap" data-node-id="3:450">
            온도
          </p>
          <p className="absolute font-['Noto_Sans_KR:Bold'] font-bold h-[29px] leading-[28px] left-0 text-[#202d25] text-[19px] top-[22px] w-[43px]" data-node-id="3:451">
            22°C
          </p>
        </div>
        <div className="absolute h-[51px] left-[108px] top-[14px] w-[82px] whitespace-nowrap" data-node-id="3:452" data-name="조명">
          <p className="absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[16px] left-0 text-[#59665d] text-[11px] top-0" data-node-id="3:453">
            조명
          </p>
          <p className="absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[28px] left-0 text-[#202d25] text-[19px] top-[22px]" data-node-id="3:454">
            켜짐
          </p>
        </div>
        <div className="absolute h-[51px] left-[202px] top-[14px] w-[82px] whitespace-nowrap" data-node-id="3:455" data-name="물 잔량">
          <p className="absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[16px] left-0 text-[#59665d] text-[11px] top-0" data-node-id="3:456">
            물 잔량
          </p>
          <p className="absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[28px] left-0 text-[#117539] text-[19px] top-[22px]" data-node-id="3:457">
            충분
          </p>
        </div>
      </div>
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal h-[20px] leading-[18px] left-[246px] text-[#59665d] text-[13px] top-[23px] tracking-[-1%] w-[75px]" data-node-id="3:458">
        방금 업데이트
      </p>
    </div>
  );
}

function Ai() {
  return (
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="389:12821" data-name="AI 팜이 상담 (5) 물 보충 완료 [모바일]">
      <WellsDeviceDeviceStatusCard className="absolute bg-[var(--neutral-pure-white,white)] drop-shadow-[0px_0px_13.5px_#0000000f] h-[191px] left-[24px] rounded-[24px] top-[335px] w-[342px]" />
      <div className="absolute bg-[var(--chat-surface,white)] border border-[#f0f0f0] border-solid content-stretch flex h-[48px] items-start left-[18px] pt-[14px] px-[14px] rounded-[52px] top-[159px]" data-node-id="394:1472" data-name="말풍선">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#202d25] text-[14px] whitespace-nowrap" data-node-id="I394:1472;3:516">
          쑥쑥이 상태를 다시 확인했어요.
        </p>
      </div>
      <div className="absolute bg-[var(--chat-surface,white)] border border-[#f0f0f0] border-solid content-stretch flex h-[48px] items-start left-[18px] pt-[14px] px-[14px] rounded-[52px] top-[224px]" data-node-id="394:1477" data-name="말풍선">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#202d25] text-[14px] whitespace-nowrap" data-node-id="I394:1477;3:516">
          물 잔량이 충분해요. 잘해주셨어요!
        </p>
      </div>
      <div className="absolute bg-[var(--chat-surface,white)] border border-[#f0f0f0] border-solid content-stretch flex h-[48px] items-start left-[18px] pb-[12px] pl-[14px] pr-[17px] pt-[14px] rounded-[52px] top-[543px] w-[217px]" data-node-id="394:1482" data-name="말풍선">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#202d25] text-[14px] whitespace-nowrap" data-node-id="I394:1482;3:516">
          또 다른 궁금한 점을 물어보세요!
        </p>
      </div>
      <WellsAssistantComposer className="absolute bg-white border border-[#117539] border-solid content-stretch cursor-pointer flex gap-[12px] items-center left-[24px] overflow-clip pl-[18px] pr-[12px] py-[12px] rounded-[98px] top-[707px] w-[342px]" />
      <WellsIconNavigationAction className="absolute block cursor-pointer h-[39px] left-[321px] top-[710px] w-[42.177px]" />
      <WellsNavigationBackControl className="absolute content-stretch cursor-pointer flex items-center left-[24px] overflow-clip p-[8px] top-[24px] w-[24px]" />
      <p className="[word-break:break-word] absolute font-['Pretendard:Bold'] leading-[1.5] left-[calc(50%-75px)] not-italic text-[#202d25] text-[18px] top-[35px] whitespace-nowrap" data-node-id="389:12852">
        AI 팜이에게 상담하기
      </p>
      <WellsAssistantResponseTools className="absolute h-[32.755px] left-[18px] top-[285px] w-[96px]" />
      <WellsLegacyResponseTools className="absolute content-stretch flex gap-[16px] items-center left-[18px] top-[604px] w-[96px]" />
      <div className="absolute bg-[#ddf6e3] content-stretch flex h-[48px] items-start left-[208px] pl-[13px] pr-[12px] py-[13px] rounded-[42px] top-[94px] w-[167px]" data-node-id="394:1521" data-name="말풍선">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#202d25] text-[14px] tracking-[-1%] whitespace-nowrap" data-node-id="I394:1521;3:514">
          물 채웠어! 다시 확인해줘
        </p>
      </div>
    </div>
  );
}

return Ai;
})();
// AI 팜이 상담 (6) 재배 고민 [모바일] · Figma 476:1726
const S476_1726 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const imgIOsIconShift = `${assetPathPrefix}/a07b3eed19b18d94.svg`;
const imgIOsIconDelete = `${assetPathPrefix}/0bf06664123bcf49.svg`;
const imgIOsIconNumber = `${assetPathPrefix}/8a86dc26981a45fb.svg`;
const imgIOsIconEmojis = `${assetPathPrefix}/efe5adc1d67110a4.svg`;
const imgIOsIconEnter = `${assetPathPrefix}/b030a55019874ccb.svg`;
const imgIOsIconGlobal = `${assetPathPrefix}/fa10ee23282e4250.svg`;
const imgIOsIconMic = `${assetPathPrefix}/a746924426655e5f.svg`;
const img = `${assetPathPrefix}/34496cc633e56cec.png`;
const imgCopy = `${assetPathPrefix}/737c3894587c715b.svg`;
const imgSound = `${assetPathPrefix}/dafe610c34737729.svg`;
const imgTypeAdd = `${assetPathPrefix}/2b8acbe21ff653fe.svg`;
const imgEllipse2 = `${assetPathPrefix}/7197b75c5337ccab.svg`;

function Wells({ className }: { className?: string }) {
  return (
    <div className={className || "h-[296px] relative rounded-tl-[19.164px] rounded-tr-[19.164px] w-[371px]"} data-node-id="396:1681" data-name="Wells / 시스템 / 한글 키보드">
      <div className="absolute content-stretch flex flex-col items-start left-0 top-[17.16px] w-[371px]" data-node-id="396:1637" data-name="iOS Keyboard - KR">
        <div className="h-[210.804px] overflow-clip relative shrink-0 w-full" data-node-id="396:1638" data-name="Keyboard / KR">
          <div className="absolute h-[143.73px] left-[2.87px] right-[2.87px] top-[7.67px]" data-node-id="396:1639" data-name="Keyboard">
            <div className="absolute h-[40.244px] left-0 right-[0.25px] top-0" data-node-id="396:1640" data-name="Top Row">
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-0 pt-[1.916px] right-[calc(90%+4.29px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1641" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1641;2:4566">
                  <p className="leading-[normal]">ㅂ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(10%+1.46px)] pt-[1.916px] right-[calc(80%+4.79px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1642" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1642;2:4566">
                  <p className="leading-[normal]">ㅈ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(20%+0.96px)] pt-[1.916px] right-[calc(70%+3.33px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1643" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1643;2:4566">
                  <p className="leading-[normal]">ㄷ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(30%+2.42px)] pt-[1.916px] right-[calc(60%+3.83px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1644" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1644;2:4566">
                  <p className="leading-[normal]">ㄱ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(40%+1.92px)] pt-[1.916px] right-[calc(50%+2.37px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1645" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1645;2:4566">
                  <p className="leading-[normal]">ㅅ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(50%+3.37px)] pt-[1.916px] right-[calc(40%+1.92px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1646" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1646;2:4566">
                  <p className="leading-[normal]">ㅛ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(60%+3.83px)] pt-[1.916px] right-[calc(30%+2.42px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1647" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1647;2:4566">
                  <p className="leading-[normal]">ㅕ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(70%+3.33px)] pt-[1.916px] right-[calc(20%+0.96px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1648" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1648;2:4566">
                  <p className="leading-[normal]">ㅑ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(80%+4.79px)] pt-[1.916px] right-[calc(10%+1.46px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1649" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1649;2:4566">
                  <p className="leading-[normal]">ㅐ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(90%+4.29px)] pt-[1.916px] right-0 rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1650" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1650;2:4566">
                  <p className="leading-[normal]">ㅔ</p>
                </div>
              </div>
            </div>
            <div className="absolute h-[40.244px] left-[18.68px] right-[18.94px] top-[51.74px]" data-node-id="396:1651" data-name="Middle Row">
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-0 pt-[1.916px] right-[calc(88.89%+5.19px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1652" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1652;2:4566">
                  <p className="leading-[normal]">ㅁ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(11.11%+0.55px)] pt-[1.916px] right-[calc(77.78%+4.6px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1653" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1653;2:4566">
                  <p className="leading-[normal]">ㄴ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(22.22%+1.15px)] pt-[1.916px] right-[calc(66.67%+4.04px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1654" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1654;2:4566">
                  <p className="leading-[normal]">ㅇ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(33.33%+1.71px)] pt-[1.916px] right-[calc(55.56%+2.49px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1655" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1655;2:4566">
                  <p className="leading-[normal]">ㄹ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(44.44%+3.26px)] pt-[1.916px] right-[calc(44.44%+2.89px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1656" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1656;2:4566">
                  <p className="leading-[normal]">ㅎ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(55.56%+2.86px)] pt-[1.916px] right-[calc(33.33%+2.34px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1657" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1657;2:4566">
                  <p className="leading-[normal]">ㅗ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(66.67%+3.41px)] pt-[1.916px] right-[calc(22.22%+0.78px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1658" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1658;2:4566">
                  <p className="leading-[normal]">ㅓ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(77.78%+4.97px)] pt-[1.916px] right-[calc(11.11%+1.19px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1659" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1659;2:4566">
                  <p className="leading-[normal]">ㅏ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(88.89%+4.56px)] pt-[1.916px] right-[-0.37px] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1660" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1660;2:4566">
                  <p className="leading-[normal]">ㅣ</p>
                </div>
              </div>
            </div>
            <div className="absolute h-[40.244px] left-0 right-[0.25px] top-[103.49px]" data-node-id="396:1661" data-name="Bottom Row">
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-0 px-[5.749px] py-[7.666px] rounded-[4.791px] top-[calc(50%-0.12px)] w-[42.161px]" data-node-id="396:1662" data-name="iOS /Key / Function">
                <div className="relative shrink-0 size-[30.662px]" data-node-id="I396:1662;3:3329" data-name="iOS / icon / Shift">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIOsIconShift} />
                </div>
              </div>
              <div className="-translate-y-1/2 absolute h-[40.244px] left-[55.58px] right-[56.53px] top-[calc(50%-0.12px)]" data-node-id="396:1663" data-name="Keys">
                <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-0 pt-[1.916px] right-[calc(85.71%+4.92px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1664" data-name="iOS /Key / Default">
                  <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1664;2:4566">
                    <p className="leading-[normal]">ㅋ</p>
                  </div>
                </div>
                <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(14.29%+0.83px)] pt-[1.916px] right-[calc(71.43%+4.09px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1665" data-name="iOS /Key / Default">
                  <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1665;2:4566">
                    <p className="leading-[normal]">ㅌ</p>
                  </div>
                </div>
                <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(28.57%+1.66px)] pt-[1.916px] right-[calc(57.14%+3.26px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1666" data-name="iOS /Key / Default">
                  <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1666;2:4566">
                    <p className="leading-[normal]">ㅊ</p>
                  </div>
                </div>
                <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(42.86%+2.49px)] pt-[1.916px] right-[calc(42.86%+2.38px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1667" data-name="iOS /Key / Default">
                  <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1667;2:4566">
                    <p className="leading-[normal]">ㅍ</p>
                  </div>
                </div>
                <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(57.14%+3.37px)] pb-[5.749px] pt-[1.916px] right-[calc(28.57%+1.55px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1668" data-name="iOS /Key / Default">
                  <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1668;2:4566">
                    <p className="leading-[normal]">ㅠ</p>
                  </div>
                </div>
                <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(71.43%+4.2px)] pb-[4.791px] right-[calc(14.29%+0.72px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1669" data-name="iOS /Key / Default">
                  <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1669;2:4566">
                    <p className="leading-[normal]">ㅜ</p>
                  </div>
                </div>
                <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(85.71%+5.03px)] pb-[5.749px] pt-[1.916px] right-[-0.11px] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1670" data-name="iOS /Key / Default">
                  <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1670;2:4566">
                    <p className="leading-[normal]">ㅡ</p>
                  </div>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center px-[5.749px] py-[7.666px] right-0 rounded-[4.791px] top-[calc(50%-0.12px)] w-[42.161px]" data-node-id="396:1671" data-name="iOS /Key / Function">
                <div className="relative shrink-0 size-[30.662px]" data-node-id="I396:1671;3:3329" data-name="iOS / icon / Delete">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIOsIconDelete} />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute content-stretch flex gap-[5.749px] items-start left-[2.87px] right-[2.87px] top-[162.89px]" data-node-id="396:1672" data-name="Function Row">
            <div className="bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col items-center justify-center px-[5.749px] py-[7.666px] relative rounded-[4.791px] shrink-0 size-[40.244px]" data-node-id="396:1673" data-name="iOS /Key / Function">
              <div className="relative shrink-0 size-[30.662px]" data-node-id="I396:1673;3:3329" data-name="iOS / icon / Number">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIOsIconNumber} />
              </div>
            </div>
            <div className="bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center px-[5.749px] py-[7.666px] relative rounded-[4.791px] shrink-0 w-[41.203px]" data-node-id="396:1674" data-name="iOS /Key / Function">
              <div className="relative shrink-0 size-[30.662px]" data-node-id="I396:1674;3:3329" data-name="iOS / icon / Emojis">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIOsIconEmojis} />
              </div>
            </div>
            <div className="bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-[1_0_0] h-[40.244px] items-center justify-center min-w-px pb-[0.958px] relative rounded-[4.791px]" data-node-id="396:1675" data-name="iOS / Key / Space">
              <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[15.331px] text-black text-center whitespace-nowrap" data-node-id="I396:1675;3:3321">
                <p className="leading-[normal]">​</p>
              </div>
            </div>
            <div className="bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center px-[5.749px] py-[7.666px] relative rounded-[4.791px] shrink-0 w-[87.196px]" data-node-id="396:1676" data-name="iOS /Key / Function">
              <div className="relative shrink-0 size-[30.662px]" data-node-id="I396:1676;3:3329" data-name="iOS / icon / Enter">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIOsIconEnter} />
              </div>
            </div>
          </div>
        </div>
        <div className="h-[68.032px] overflow-clip relative shrink-0 w-full" data-node-id="396:1677" data-name="Controller">
          <div className="absolute bottom-[0.03px] h-[32.579px] left-0 right-[0.96px]" data-node-id="396:1678" data-name="iOS / HomeIndicator" />
          <div className="-translate-y-1/2 absolute left-[21.08px] size-[38.328px] top-[calc(50%-4.81px)]" data-node-id="396:1679" data-name="iOS / icon / Global">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIOsIconGlobal} />
          </div>
          <div className="-translate-y-1/2 absolute right-[21.08px] size-[38.328px] top-[calc(50%-4.81px)]" data-node-id="396:1680" data-name="iOS / icon/Mic">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIOsIconMic} />
          </div>
        </div>
      </div>
    </div>
  );
}

type WellsAssistantResponseToolsProps = {
  className?: string;
  state?: "Default";
};

function WellsAssistantResponseTools({ className, state = "Default" }: WellsAssistantResponseToolsProps) {
  return (
    <div className={className || "h-[32.755px] relative w-[96px]"} data-node-id="3:722">
      <div className="absolute content-stretch flex gap-[var(--spacing-16,16px)] items-center left-0 p-[var(--spacing-0,0px)] top-0 w-[96px]" data-node-id="3:723" data-name="답변 도구">
        <div className="h-[32.755px] relative shrink-0 w-[30px]" data-node-id="3:724" data-name="미니팜 챗봇 캐릭터">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img} />
        </div>
        <div className="relative shrink-0 size-[16px]" data-node-id="3:725" data-name="아이콘 / copy">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCopy} />
        </div>
        <div className="relative shrink-0 size-[18px]" data-node-id="3:728" data-name="아이콘 / sound">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSound} />
        </div>
      </div>
    </div>
  );
}

type WellsIconNavigationActionProps = {
  className?: string;
  type?: "Add";
};

function WellsIconNavigationAction({ className, type = "Add" }: WellsIconNavigationActionProps) {
  return (
    <div className={className || "relative size-[18px]"} data-node-id="394:1251">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTypeAdd} />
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

function Ai() {
  return (
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="476:1726" data-name="AI 팜이 상담 (6) 재배 고민 [모바일]">
      <WellsNavigationBackControl className="absolute content-stretch cursor-pointer flex items-center left-[24px] overflow-clip p-[8px] top-[24px] w-[24px]" />
      <p className="[word-break:break-word] absolute font-['Pretendard:Bold'] leading-[1.5] left-[calc(50%-75px)] not-italic text-[#202d25] text-[18px] top-[35px] whitespace-nowrap" data-node-id="476:1728">
        AI 팜이에게 상담하기
      </p>
      <div className="absolute bg-[#d9d9d9] h-[301px] left-0 rounded-tl-[20px] rounded-tr-[20px] top-[479px] w-[390px]" data-node-id="476:1729" />
      <a className="-translate-x-1/2 absolute contents cursor-pointer left-1/2 top-[414px]" data-node-id="476:1730">
        <div className="-translate-x-1/2 absolute bg-white border border-[#117539] border-solid content-stretch flex gap-[12px] items-center left-1/2 overflow-clip pl-[18px] pr-[12px] py-[12px] rounded-[98px] top-[414px] w-[342px]" data-node-id="476:1731" data-name="대화 속 입력">
          <WellsIconNavigationAction className="relative shrink-0 size-[18px]" />
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[14px] w-[274px]" data-node-id="476:1733">
            팜이에게 묻기
          </p>
        </div>
        <div className="-translate-x-1/2 absolute contents left-[calc(50%+148.09px)] top-[417px]" data-node-id="476:1734">
          <div className="-translate-x-1/2 absolute left-[calc(50%+145px)] size-[36px] top-[420px]" data-node-id="476:1735">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
          </div>
          <div className="absolute flex h-[38.19px] items-center justify-center left-[calc(50%+131px)] top-[417px] w-[38.177px]" data-node-id="476:1736">
            <div className="flex-none rotate-[-45.09deg]">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[20px] text-white w-[30px]">↗</p>
            </div>
          </div>
        </div>
      </a>
      <p className="[word-break:break-word] absolute font-['Pretendard:Regular'] leading-[0] left-[calc(50%-104px)] not-italic text-[#59665d] text-[13px] top-[378px] whitespace-pre" data-node-id="476:1737">
        <span className="leading-[1.5]">{`미니팜이 등록되어있으신가요?  `}</span>
        <span className="[text-decoration-skip-ink:none] [text-underline-position:from-font] decoration-from-font decoration-solid leading-[1.5] underline">등록하기</span>
      </p>
      <div className="absolute content-stretch flex flex-col gap-[18px] items-start left-[20px] top-[94px] w-[242px]" data-node-id="476:1738">
        <div className="border border-[#f0f0f0] border-solid content-stretch flex h-[48px] items-start overflow-clip relative rounded-[47px] shrink-0 w-[99px]" data-node-id="476:1739" data-name="팜이 메시지">
          <div className="bg-[var(--chat-surface,white)] content-stretch flex h-[70px] items-start pb-[35px] pl-[13px] pt-[13px] relative rounded-[22px] shrink-0 w-[122px]" data-node-id="476:1740" data-name="말풍선">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#202d25] text-[14px] tracking-[-1%] whitespace-nowrap" data-node-id="I476:1740;3:516">
              식물을 키우는 게 고민이군요!
            </p>
          </div>
        </div>
        <div className="border border-[#f0f0f0] border-solid content-stretch flex h-[48px] items-start overflow-clip relative rounded-[47px] shrink-0 w-[173px]" data-node-id="476:1741" data-name="팜이 메시지">
          <div className="bg-[var(--chat-surface,white)] content-stretch flex h-[49px] items-start pb-[14px] pl-[13px] pt-[13px] relative rounded-[22px] shrink-0 w-[172px]" data-node-id="476:1742" data-name="말풍선">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#202d25] text-[14px] tracking-[-1%] whitespace-nowrap" data-node-id="I476:1742;3:516">
              먼저 미니팜의 물과 빛 상태를 확인해 보세요.
            </p>
          </div>
        </div>
        <div className="bg-[var(--chat-surface,white)] border border-[#f0f0f0] border-solid content-stretch flex h-[48px] items-start pb-[12px] pl-[14px] pr-[58px] pt-[14px] relative rounded-[47px] shrink-0 w-[242px]" data-node-id="476:1743" data-name="팜이 메시지">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#202d25] text-[14px] tracking-[-1%] whitespace-nowrap" data-node-id="I476:1743;3:516">
            어떤 부분이 가장 궁금하세요?
          </p>
        </div>
      </div>
      <WellsAssistantResponseTools className="absolute h-[32.755px] left-[20px] top-[284px] w-[96px]" />
      <Wells className="absolute h-[296px] left-[9px] rounded-tl-[19.164px] rounded-tr-[19.164px] top-[484px] w-[371px]" />
    </div>
  );
}

return Ai;
})();
// AI 팜이 상담 (7) 일상 이야기 [모바일] · Figma 476:1845
const S476_1845 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const imgIOsIconShift = `${assetPathPrefix}/a07b3eed19b18d94.svg`;
const imgIOsIconDelete = `${assetPathPrefix}/0bf06664123bcf49.svg`;
const imgIOsIconNumber = `${assetPathPrefix}/8a86dc26981a45fb.svg`;
const imgIOsIconEmojis = `${assetPathPrefix}/efe5adc1d67110a4.svg`;
const imgIOsIconEnter = `${assetPathPrefix}/b030a55019874ccb.svg`;
const imgIOsIconGlobal = `${assetPathPrefix}/fa10ee23282e4250.svg`;
const imgIOsIconMic = `${assetPathPrefix}/a746924426655e5f.svg`;
const img = `${assetPathPrefix}/34496cc633e56cec.png`;
const imgCopy = `${assetPathPrefix}/737c3894587c715b.svg`;
const imgSound = `${assetPathPrefix}/dafe610c34737729.svg`;
const imgTypeAdd = `${assetPathPrefix}/2b8acbe21ff653fe.svg`;
const imgEllipse2 = `${assetPathPrefix}/7197b75c5337ccab.svg`;

function Wells({ className }: { className?: string }) {
  return (
    <div className={className || "h-[296px] relative rounded-tl-[19.164px] rounded-tr-[19.164px] w-[371px]"} data-node-id="396:1681" data-name="Wells / 시스템 / 한글 키보드">
      <div className="absolute content-stretch flex flex-col items-start left-0 top-[17.16px] w-[371px]" data-node-id="396:1637" data-name="iOS Keyboard - KR">
        <div className="h-[210.804px] overflow-clip relative shrink-0 w-full" data-node-id="396:1638" data-name="Keyboard / KR">
          <div className="absolute h-[143.73px] left-[2.87px] right-[2.87px] top-[7.67px]" data-node-id="396:1639" data-name="Keyboard">
            <div className="absolute h-[40.244px] left-0 right-[0.25px] top-0" data-node-id="396:1640" data-name="Top Row">
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-0 pt-[1.916px] right-[calc(90%+4.29px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1641" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1641;2:4566">
                  <p className="leading-[normal]">ㅂ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(10%+1.46px)] pt-[1.916px] right-[calc(80%+4.79px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1642" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1642;2:4566">
                  <p className="leading-[normal]">ㅈ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(20%+0.96px)] pt-[1.916px] right-[calc(70%+3.33px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1643" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1643;2:4566">
                  <p className="leading-[normal]">ㄷ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(30%+2.42px)] pt-[1.916px] right-[calc(60%+3.83px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1644" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1644;2:4566">
                  <p className="leading-[normal]">ㄱ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(40%+1.92px)] pt-[1.916px] right-[calc(50%+2.37px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1645" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1645;2:4566">
                  <p className="leading-[normal]">ㅅ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(50%+3.37px)] pt-[1.916px] right-[calc(40%+1.92px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1646" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1646;2:4566">
                  <p className="leading-[normal]">ㅛ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(60%+3.83px)] pt-[1.916px] right-[calc(30%+2.42px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1647" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1647;2:4566">
                  <p className="leading-[normal]">ㅕ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(70%+3.33px)] pt-[1.916px] right-[calc(20%+0.96px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1648" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1648;2:4566">
                  <p className="leading-[normal]">ㅑ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(80%+4.79px)] pt-[1.916px] right-[calc(10%+1.46px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1649" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1649;2:4566">
                  <p className="leading-[normal]">ㅐ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(90%+4.29px)] pt-[1.916px] right-0 rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1650" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1650;2:4566">
                  <p className="leading-[normal]">ㅔ</p>
                </div>
              </div>
            </div>
            <div className="absolute h-[40.244px] left-[18.68px] right-[18.94px] top-[51.74px]" data-node-id="396:1651" data-name="Middle Row">
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-0 pt-[1.916px] right-[calc(88.89%+5.19px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1652" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1652;2:4566">
                  <p className="leading-[normal]">ㅁ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(11.11%+0.55px)] pt-[1.916px] right-[calc(77.78%+4.6px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1653" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1653;2:4566">
                  <p className="leading-[normal]">ㄴ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(22.22%+1.15px)] pt-[1.916px] right-[calc(66.67%+4.04px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1654" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1654;2:4566">
                  <p className="leading-[normal]">ㅇ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(33.33%+1.71px)] pt-[1.916px] right-[calc(55.56%+2.49px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1655" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1655;2:4566">
                  <p className="leading-[normal]">ㄹ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(44.44%+3.26px)] pt-[1.916px] right-[calc(44.44%+2.89px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1656" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1656;2:4566">
                  <p className="leading-[normal]">ㅎ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(55.56%+2.86px)] pt-[1.916px] right-[calc(33.33%+2.34px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1657" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1657;2:4566">
                  <p className="leading-[normal]">ㅗ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(66.67%+3.41px)] pt-[1.916px] right-[calc(22.22%+0.78px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1658" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1658;2:4566">
                  <p className="leading-[normal]">ㅓ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(77.78%+4.97px)] pt-[1.916px] right-[calc(11.11%+1.19px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1659" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1659;2:4566">
                  <p className="leading-[normal]">ㅏ</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(88.89%+4.56px)] pt-[1.916px] right-[-0.37px] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1660" data-name="iOS /Key / Default">
                <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1660;2:4566">
                  <p className="leading-[normal]">ㅣ</p>
                </div>
              </div>
            </div>
            <div className="absolute h-[40.244px] left-0 right-[0.25px] top-[103.49px]" data-node-id="396:1661" data-name="Bottom Row">
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-0 px-[5.749px] py-[7.666px] rounded-[4.791px] top-[calc(50%-0.12px)] w-[42.161px]" data-node-id="396:1662" data-name="iOS /Key / Function">
                <div className="relative shrink-0 size-[30.662px]" data-node-id="I396:1662;3:3329" data-name="iOS / icon / Shift">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIOsIconShift} />
                </div>
              </div>
              <div className="-translate-y-1/2 absolute h-[40.244px] left-[55.58px] right-[56.53px] top-[calc(50%-0.12px)]" data-node-id="396:1663" data-name="Keys">
                <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-0 pt-[1.916px] right-[calc(85.71%+4.92px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1664" data-name="iOS /Key / Default">
                  <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1664;2:4566">
                    <p className="leading-[normal]">ㅋ</p>
                  </div>
                </div>
                <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(14.29%+0.83px)] pt-[1.916px] right-[calc(71.43%+4.09px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1665" data-name="iOS /Key / Default">
                  <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1665;2:4566">
                    <p className="leading-[normal]">ㅌ</p>
                  </div>
                </div>
                <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(28.57%+1.66px)] pt-[1.916px] right-[calc(57.14%+3.26px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1666" data-name="iOS /Key / Default">
                  <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1666;2:4566">
                    <p className="leading-[normal]">ㅊ</p>
                  </div>
                </div>
                <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(42.86%+2.49px)] pt-[1.916px] right-[calc(42.86%+2.38px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1667" data-name="iOS /Key / Default">
                  <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1667;2:4566">
                    <p className="leading-[normal]">ㅍ</p>
                  </div>
                </div>
                <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(57.14%+3.37px)] pb-[5.749px] pt-[1.916px] right-[calc(28.57%+1.55px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1668" data-name="iOS /Key / Default">
                  <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1668;2:4566">
                    <p className="leading-[normal]">ㅠ</p>
                  </div>
                </div>
                <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(71.43%+4.2px)] pb-[4.791px] right-[calc(14.29%+0.72px)] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1669" data-name="iOS /Key / Default">
                  <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1669;2:4566">
                    <p className="leading-[normal]">ㅜ</p>
                  </div>
                </div>
                <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center left-[calc(85.71%+5.03px)] pb-[5.749px] pt-[1.916px] right-[-0.11px] rounded-[4.791px] top-[calc(50%-0.12px)]" data-node-id="396:1670" data-name="iOS /Key / Default">
                  <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[21.08px] text-black text-center whitespace-nowrap" data-node-id="I396:1670;2:4566">
                    <p className="leading-[normal]">ㅡ</p>
                  </div>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center px-[5.749px] py-[7.666px] right-0 rounded-[4.791px] top-[calc(50%-0.12px)] w-[42.161px]" data-node-id="396:1671" data-name="iOS /Key / Function">
                <div className="relative shrink-0 size-[30.662px]" data-node-id="I396:1671;3:3329" data-name="iOS / icon / Delete">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIOsIconDelete} />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute content-stretch flex gap-[5.749px] items-start left-[2.87px] right-[2.87px] top-[162.89px]" data-node-id="396:1672" data-name="Function Row">
            <div className="bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col items-center justify-center px-[5.749px] py-[7.666px] relative rounded-[4.791px] shrink-0 size-[40.244px]" data-node-id="396:1673" data-name="iOS /Key / Function">
              <div className="relative shrink-0 size-[30.662px]" data-node-id="I396:1673;3:3329" data-name="iOS / icon / Number">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIOsIconNumber} />
              </div>
            </div>
            <div className="bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center px-[5.749px] py-[7.666px] relative rounded-[4.791px] shrink-0 w-[41.203px]" data-node-id="396:1674" data-name="iOS /Key / Function">
              <div className="relative shrink-0 size-[30.662px]" data-node-id="I396:1674;3:3329" data-name="iOS / icon / Emojis">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIOsIconEmojis} />
              </div>
            </div>
            <div className="bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-[1_0_0] h-[40.244px] items-center justify-center min-w-px pb-[0.958px] relative rounded-[4.791px]" data-node-id="396:1675" data-name="iOS / Key / Space">
              <div className="[word-break:break-word] flex flex-col font-['Apple_SD_Gothic_Neo:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[15.331px] text-black text-center whitespace-nowrap" data-node-id="I396:1675;3:3321">
                <p className="leading-[normal]">​</p>
              </div>
            </div>
            <div className="bg-white content-stretch drop-shadow-[0px_0.958px_0px_#0000004d] flex flex-col h-[40.244px] items-center justify-center px-[5.749px] py-[7.666px] relative rounded-[4.791px] shrink-0 w-[87.196px]" data-node-id="396:1676" data-name="iOS /Key / Function">
              <div className="relative shrink-0 size-[30.662px]" data-node-id="I396:1676;3:3329" data-name="iOS / icon / Enter">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIOsIconEnter} />
              </div>
            </div>
          </div>
        </div>
        <div className="h-[68.032px] overflow-clip relative shrink-0 w-full" data-node-id="396:1677" data-name="Controller">
          <div className="absolute bottom-[0.03px] h-[32.579px] left-0 right-[0.96px]" data-node-id="396:1678" data-name="iOS / HomeIndicator" />
          <div className="-translate-y-1/2 absolute left-[21.08px] size-[38.328px] top-[calc(50%-4.81px)]" data-node-id="396:1679" data-name="iOS / icon / Global">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIOsIconGlobal} />
          </div>
          <div className="-translate-y-1/2 absolute right-[21.08px] size-[38.328px] top-[calc(50%-4.81px)]" data-node-id="396:1680" data-name="iOS / icon/Mic">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIOsIconMic} />
          </div>
        </div>
      </div>
    </div>
  );
}

type WellsAssistantResponseToolsProps = {
  className?: string;
  state?: "Default";
};

function WellsAssistantResponseTools({ className, state = "Default" }: WellsAssistantResponseToolsProps) {
  return (
    <div className={className || "h-[32.755px] relative w-[96px]"} data-node-id="3:722">
      <div className="absolute content-stretch flex gap-[var(--spacing-16,16px)] items-center left-0 p-[var(--spacing-0,0px)] top-0 w-[96px]" data-node-id="3:723" data-name="답변 도구">
        <div className="h-[32.755px] relative shrink-0 w-[30px]" data-node-id="3:724" data-name="미니팜 챗봇 캐릭터">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img} />
        </div>
        <div className="relative shrink-0 size-[16px]" data-node-id="3:725" data-name="아이콘 / copy">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCopy} />
        </div>
        <div className="relative shrink-0 size-[18px]" data-node-id="3:728" data-name="아이콘 / sound">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSound} />
        </div>
      </div>
    </div>
  );
}

type WellsIconNavigationActionProps = {
  className?: string;
  type?: "Add";
};

function WellsIconNavigationAction({ className, type = "Add" }: WellsIconNavigationActionProps) {
  return (
    <div className={className || "relative size-[18px]"} data-node-id="394:1251">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTypeAdd} />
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

function Ai() {
  return (
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="476:1845" data-name="AI 팜이 상담 (7) 일상 이야기 [모바일]">
      <WellsNavigationBackControl className="absolute content-stretch cursor-pointer flex items-center left-[24px] overflow-clip p-[8px] top-[24px] w-[24px]" />
      <p className="[word-break:break-word] absolute font-['Pretendard:Bold'] leading-[1.5] left-[calc(50%-75px)] not-italic text-[#202d25] text-[18px] top-[35px] whitespace-nowrap" data-node-id="476:1847">
        AI 팜이에게 상담하기
      </p>
      <div className="absolute bg-[#d9d9d9] h-[301px] left-0 rounded-tl-[20px] rounded-tr-[20px] top-[479px] w-[390px]" data-node-id="476:1848" />
      <a className="-translate-x-1/2 absolute contents cursor-pointer left-1/2 top-[414px]" data-node-id="476:1849">
        <div className="-translate-x-1/2 absolute bg-white border border-[#117539] border-solid content-stretch flex gap-[12px] items-center left-1/2 overflow-clip pl-[18px] pr-[12px] py-[12px] rounded-[98px] top-[414px] w-[342px]" data-node-id="476:1850" data-name="대화 속 입력">
          <WellsIconNavigationAction className="relative shrink-0 size-[18px]" />
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#59665d] text-[14px] w-[274px]" data-node-id="476:1852">
            팜이에게 묻기
          </p>
        </div>
        <div className="-translate-x-1/2 absolute contents left-[calc(50%+148.09px)] top-[417px]" data-node-id="476:1853">
          <div className="-translate-x-1/2 absolute left-[calc(50%+145px)] size-[36px] top-[420px]" data-node-id="476:1854">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
          </div>
          <div className="absolute flex h-[38.19px] items-center justify-center left-[calc(50%+131px)] top-[417px] w-[38.177px]" data-node-id="476:1855">
            <div className="flex-none rotate-[-45.09deg]">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative text-[20px] text-white w-[30px]">↗</p>
            </div>
          </div>
        </div>
      </a>
      <p className="[word-break:break-word] absolute font-['Pretendard:Regular'] leading-[0] left-[calc(50%-104px)] not-italic text-[#59665d] text-[13px] top-[378px] whitespace-pre" data-node-id="476:1856">
        <span className="leading-[1.5]">{`미니팜이 등록되어있으신가요?  `}</span>
        <span className="[text-decoration-skip-ink:none] [text-underline-position:from-font] decoration-from-font decoration-solid leading-[1.5] underline">등록하기</span>
      </p>
      <div className="absolute content-stretch flex flex-col gap-[18px] items-start left-[20px] top-[94px] w-[242px]" data-node-id="476:1857">
        <div className="border border-[#f0f0f0] border-solid content-stretch flex h-[48px] items-start overflow-clip relative rounded-[47px] shrink-0 w-[99px]" data-node-id="476:1858" data-name="팜이 메시지">
          <div className="bg-[var(--chat-surface,white)] content-stretch flex h-[70px] items-start pb-[35px] pl-[13px] pt-[13px] relative rounded-[22px] shrink-0 w-[122px]" data-node-id="476:1859" data-name="말풍선">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#202d25] text-[14px] tracking-[-1%] whitespace-nowrap" data-node-id="I476:1859;3:516">
              오늘도 만나서 반가워요!
            </p>
          </div>
        </div>
        <div className="border border-[#f0f0f0] border-solid content-stretch flex h-[48px] items-start overflow-clip relative rounded-[47px] shrink-0 w-[173px]" data-node-id="476:1860" data-name="팜이 메시지">
          <div className="bg-[var(--chat-surface,white)] content-stretch flex h-[49px] items-start pb-[14px] pl-[13px] pt-[13px] relative rounded-[22px] shrink-0 w-[172px]" data-node-id="476:1861" data-name="말풍선">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#202d25] text-[14px] tracking-[-1%] whitespace-nowrap" data-node-id="I476:1861;3:516">
              작은 정원에서 보낸 하루는 어땠나요?
            </p>
          </div>
        </div>
        <div className="bg-[var(--chat-surface,white)] border border-[#f0f0f0] border-solid content-stretch flex h-[48px] items-start pb-[12px] pl-[14px] pr-[89px] pt-[14px] relative rounded-[47px] shrink-0 w-[242px]" data-node-id="476:1862" data-name="팜이 메시지">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#202d25] text-[14px] tracking-[-1%] whitespace-nowrap" data-node-id="I476:1862;3:516">
            편하게 이야기해 주세요.
          </p>
        </div>
      </div>
      <WellsAssistantResponseTools className="absolute h-[32.755px] left-[20px] top-[284px] w-[96px]" />
      <Wells className="absolute h-[296px] left-[9px] rounded-tl-[19.164px] rounded-tr-[19.164px] top-[484px] w-[371px]" />
    </div>
  );
}

return Ai;
})();

export const screens = {"389:12662":S389_12662,"389:12673":S389_12673,"389:12704":S389_12704,"389:12742":S389_12742,"389:12786":S389_12786,"389:12821":S389_12821,"476:1726":S476_1726,"476:1845":S476_1845};
