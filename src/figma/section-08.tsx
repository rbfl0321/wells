import React from "react";
// Wells design components: native editable JSX from the corresponding Figma screens.
// 마이페이지 [모바일] · Figma 389:11824
const S389_11824 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const img4Kg48D86366Df3B4E698F14B0E44D22A0B91 = `${assetPathPrefix}/a2327768d3126558.png`;
const imgChatGpt2026102311453231 = `${assetPathPrefix}/d49e9f45b4a6f57c.png`;
const imgEpSetting = `${assetPathPrefix}/39683473095bfcb9.svg`;

type WellsNavigationMenuRowProps = {
  className?: string;
  propValue?: string;
  type?: "Default";
};

function WellsNavigationMenuRow({ className, propValue = "알림 설정", type = "Default" }: WellsNavigationMenuRowProps) {
  return (
    <div className={className || '[word-break:break-word] content-stretch flex font-["Noto_Sans_KR:Regular"] font-normal h-[48px] items-center justify-between leading-[1.5] relative w-[341px] whitespace-nowrap'} data-node-id="394:2339">
      <p className="relative shrink-0 text-[#202d25] text-[14px]" data-node-id="394:2337">
        {propValue}
      </p>
      <p className="relative shrink-0 text-[#59665d] text-[16px]" data-node-id="394:2338">
        ›
      </p>
    </div>
  );
}

function Wells110X({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[110px]"} data-node-id="394:2333" data-name="Wells / 이미지 · 팜이 / 채소 사진 · 110x110">
      <div className="absolute left-0 size-[110px] top-0" data-node-id="394:2332" data-name="국내산-청경채-특-4kg_48d86366-df3b-4e69-8f14-b0e44d22a0b9 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img4Kg48D86366Df3B4E698F14B0E44D22A0B91} />
      </div>
    </div>
  );
}

function Component() {
  return (
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="389:11824" data-name="마이페이지 [모바일]">
      <a className="absolute content-stretch cursor-pointer flex flex-col gap-[6px] items-end left-[24px] top-[88px] w-[342px]" data-node-id="389:11825">
        <div className="content-stretch flex gap-[4px] items-center justify-end opacity-80 relative shrink-0" data-node-id="389:11826">
          <div className="relative shrink-0 size-[15px]" data-node-id="389:11827" data-name="ep:setting">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEpSetting} />
          </div>
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium h-[16px] leading-[1.45] relative shrink-0 text-[#59665d] text-[11px] text-left tracking-[-1%] w-[53px]" data-node-id="389:11829">
            프로필 수정
          </p>
        </div>
        <div className="content-stretch flex flex-col items-start p-[20px] relative rounded-[12px] shrink-0 w-full" data-node-id="529:2639" style={{ backgroundImage: "linear-gradient(250.8011516050167deg, rgb(239, 247, 233) 2.0402%, rgba(255, 255, 255, 0.6) 39.228%, rgb(239, 247, 233) 99.147%)" }} data-name="프로필 통합 카드">
          <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-[302px]" data-node-id="529:2640" data-name="프로필과 팜이">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-[202px]" data-node-id="529:2641" data-name="인사말">
              <p className="[word-break:break-word] font-['Noto_Sans_KR:Bold'] font-bold leading-[1.45] relative shrink-0 text-[#202d25] text-[20px] text-left whitespace-nowrap" data-node-id="529:2642">
                초록이님, 반가워요
              </p>
            </div>
            <div className="flex items-center justify-center relative shrink-0" data-node-id="529:2643">
              <div className="-scale-y-100 flex-none rotate-180">
                <div className="relative size-[92px]" data-name="ChatGPT 이미지 2026년 10월 23일 오전 11_45_32-3 1">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgChatGpt2026102311453231} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </a>
      <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[24px] top-[268px] w-[342px]" data-node-id="389:11835">
        <div className="bg-white content-stretch flex flex-col gap-[15px] items-start p-[20px] relative rounded-[24px] shrink-0 w-full" data-node-id="389:11836" data-name="내 미니팜">
          <div className="[word-break:break-word] content-stretch flex items-start justify-between leading-[1.45] relative shrink-0 w-[302px] whitespace-nowrap" data-node-id="529:2650" data-name="기기 상태">
            <p className="font-['Noto_Sans_KR:Bold'] font-bold relative shrink-0 text-[#202d25] text-[18px]" data-node-id="529:2651">
              우리 집 미니팜
            </p>
            <p className="font-['Noto_Sans_KR:Medium'] font-medium relative shrink-0 text-[#117539] text-[11px]" data-node-id="529:2652">
              ● 연결됨
            </p>
          </div>
          <div className="content-stretch flex gap-[29px] items-center p-[12px] relative rounded-[12px] shrink-0 w-[302px]" data-node-id="389:11840" data-name="재배 요약">
            <Wells110X className="relative shrink-0 size-[110px]" />
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-[151px]" data-node-id="389:11842" data-name="재배 정보">
              <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.3] relative shrink-0 text-[#202d25] text-[18px] whitespace-nowrap" data-node-id="389:11843">
                청경채
              </p>
              <p className="font-['Noto_Sans_KR:Regular'] font-normal leading-[1.45] relative shrink-0 text-[#59665d] text-[12px] tracking-[-6%] whitespace-pre" data-node-id="389:11844">{`재배 12일째  ·  성장 중`}</p>
            </div>
          </div>
          <div className="content-stretch cursor-pointer flex gap-[10px] h-[41px] items-start overflow-clip relative shrink-0 w-[302px]" data-node-id="389:11845" data-name="관리 바로가기">
            <a className="bg-[#14452b] content-stretch flex items-start justify-center p-[12px] relative rounded-[24px] shrink-0 w-[146px]" data-node-id="389:11846" data-name="성장 일지">
              <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.45] relative shrink-0 text-[12px] text-left text-white whitespace-nowrap" data-node-id="389:11847">
                성장 일지
              </p>
            </a>
            <a className="bg-[#e7f6eb] content-stretch flex items-start justify-center p-[12px] relative rounded-[24px] shrink-0 w-[146px]" data-node-id="389:11848" data-name="내 기기 관리하기">
              <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.45] relative shrink-0 text-[#14452b] text-[12px] text-left whitespace-nowrap" data-node-id="389:11849">
                내 기기 관리하기
              </p>
            </a>
          </div>
        </div>
        <div className="[word-break:break-word] content-stretch cursor-pointer flex gap-[9px] items-start leading-[1.45] relative shrink-0 text-left w-full whitespace-nowrap" data-node-id="389:11850" data-name="세 가지 바로가기">
          <a className="bg-white content-stretch flex flex-col gap-[8px] items-center p-[14px] relative rounded-[12px] shrink-0 w-[166px]" data-node-id="389:11851" data-name="재배 기록">
            <p className="font-['Noto_Sans_KR:Bold'] font-bold relative shrink-0 text-[#117539] text-[22px]" data-node-id="389:11852">
              4회
            </p>
            <p className="font-['Noto_Sans_KR:Medium'] font-medium relative shrink-0 text-[#202d25] text-[12px]" data-node-id="389:11853">
              재배 기록
            </p>
          </a>
          <a className="bg-white content-stretch flex flex-col gap-[8px] items-center p-[14px] relative rounded-[12px] shrink-0 w-[166px]" data-node-id="389:11854" data-name="수확 도감">
            <p className="font-['Noto_Sans_KR:Bold'] font-bold relative shrink-0 text-[#117539] text-[22px]" data-node-id="389:11855">
              3종
            </p>
            <p className="font-['Noto_Sans_KR:Medium'] font-medium relative shrink-0 text-[#202d25] text-[12px]" data-node-id="389:11856">
              수확 도감
            </p>
          </a>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[10px] items-start left-[24px] rounded-[20px] top-[655px] w-[341px]" data-node-id="389:11857" data-name="설정 및 도움말">
        <WellsNavigationMenuRow className="[word-break:break-word] content-stretch cursor-pointer flex font-['Noto_Sans_KR:Regular'] font-normal h-[48px] items-center justify-between leading-[1.5] relative shrink-0 text-left w-full whitespace-nowrap" />
        <a className="[word-break:break-word] content-stretch cursor-pointer flex font-['Noto_Sans_KR:Regular'] font-normal h-[48px] items-center justify-between leading-[1.5] relative shrink-0 text-left w-full whitespace-nowrap" data-node-id="394:2347" data-name="계정 및 보안">
          <p className="relative shrink-0 text-[#202d25] text-[14px]" data-node-id="I394:2347;394:2337">
            계정 및 보안
          </p>
          <p className="relative shrink-0 text-[#59665d] text-[16px]" data-node-id="I394:2347;394:2338">
            ›
          </p>
        </a>
      </div>
      <div className="[word-break:break-word] absolute content-stretch flex gap-[12px] items-center left-[24px] text-[#202d25] top-[28px] w-[342px]" data-node-id="650:1859" data-name="Wells / Navigation / Screen Header">
        <button className="block cursor-pointer font-['Noto_Sans_KR:Regular'] font-normal leading-[0] relative shrink-0 text-[22px] text-left whitespace-nowrap" data-node-id="I650:1859;394:2396">
          <p className="leading-[1.5]">‹</p>
        </button>
        <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] relative shrink-0 text-[18px] text-center w-[310px]" data-node-id="I650:1859;394:2397">
          마이페이지
        </p>
      </div>
    </div>
  );
}

return Component;
})();
// 프로필 수정 · 닉네임 변경 [모바일] · Figma 389:11881
const S389_11881 = (() => {
type WellsFormLabeledInputProps = {
  className?: string;
  type?: "Nickname display";
};

function WellsFormLabeledInput({ className, type = "Nickname display" }: WellsFormLabeledInputProps) {
  return (
    <div className={className || "content-stretch flex flex-col items-start overflow-clip p-[6px] relative rounded-[28px] w-[342px]"} data-node-id="394:2355">
      <div className="content-stretch flex flex-col gap-[7px] items-start overflow-clip relative shrink-0 w-full" data-node-id="394:2351" data-name="이메일">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[#202d25] text-[12px] whitespace-nowrap" data-node-id="394:2352">
          닉네임
        </p>
        <div className="bg-[#e7f6eb] content-stretch flex flex-col items-start overflow-clip p-[14px] relative rounded-[12px] shrink-0 w-[330px]" data-node-id="394:2353" data-name="이메일 입력">
          <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#202d25] text-[13px] whitespace-nowrap" data-node-id="394:2354">
            초록이
          </p>
        </div>
      </div>
    </div>
  );
}

function Component() {
  return (
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="389:11881" data-name="프로필 수정 · 닉네임 변경 [모바일]">
      <div className="absolute content-stretch flex flex-col items-start left-[24px] top-[92px] w-[342px]" data-node-id="389:11882" data-name="콘텐츠">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] relative shrink-0 text-[#202d25] text-[23px] whitespace-nowrap" data-node-id="389:11883">
          닉네임을 수정할수 있어요
        </p>
      </div>
      <div className="[word-break:break-word] absolute content-stretch flex gap-[12px] items-center left-[24px] text-[#202d25] top-[28px] w-[342px]" data-node-id="650:1863" data-name="Wells / Navigation / Screen Header">
        <button className="block cursor-pointer font-['Noto_Sans_KR:Regular'] font-normal leading-[0] relative shrink-0 text-[22px] text-left whitespace-nowrap" data-node-id="I650:1863;394:2396">
          <p className="leading-[1.5]">‹</p>
        </button>
        <p className="font-['Noto_Sans_KR:Bold'] font-bold leading-[1.5] relative shrink-0 text-[18px] text-center w-[310px]" data-node-id="I650:1863;394:2397">
          프로필 수정
        </p>
      </div>
      <WellsFormLabeledInput className="absolute content-stretch flex flex-col items-start left-[24px] overflow-clip p-[6px] rounded-[28px] top-[147px] w-[342px]" />
      <a className="absolute bg-[#14452b] content-stretch cursor-pointer flex h-[48px] items-center justify-center left-[24px] rounded-[25px] top-[252px] w-[342px]" data-node-id="394:2366" data-name="회원가입 / Primary button">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[14px] text-[color:var(--color-white,white)] text-left whitespace-nowrap" data-node-id="I394:2366;519:2120">
          변경사항 저장
        </p>
      </a>
    </div>
  );
}

return Component;
})();
// 프로필 수정 완료 [모바일] · Figma 389:11759
const S389_11759 = (() => {
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const img = `${assetPathPrefix}/67166fd24a8df890.png`;

function Component() {
  return (
    <div className="bg-gradient-to-t from-[#f5fcf6] from-[1.248%] relative size-full to-[64.872%] to-white" data-node-id="389:11759" data-name="프로필 수정 완료 [모바일]">
      <div className="absolute content-stretch flex flex-col gap-[30px] items-start left-[30px] top-[201px] w-[330px]" data-node-id="389:11760">
        <div className="content-stretch flex flex-col gap-[12px] items-center relative shrink-0 w-full" data-node-id="389:11761">
          <div className="relative shrink-0 size-[170px]" data-node-id="394:2368" data-name="ChatGPT 이미지 2026년 10월 23일 오전 11_45_33-4 1">
            <div className="absolute left-0 size-[170px] top-0" data-node-id="I394:2368;394:3160" data-name="팜이">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img} />
            </div>
          </div>
          <div className="content-stretch flex flex-col items-center justify-center overflow-clip p-[20px] relative rounded-[24px] shrink-0 w-full" data-node-id="389:11763" data-name="환영 안내">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Bold'] font-bold h-[40px] leading-[1.5] relative shrink-0 text-[#202d25] text-[23px] text-center w-[290px]" data-node-id="389:11764">
              닉네임을 수정했어요!
            </p>
          </div>
        </div>
        <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="389:11765" data-name="계정 안내">
          <a className="bg-[var(--color-ui-deep-forest,#14452b)] content-stretch cursor-pointer flex h-[45px] items-center justify-center relative rounded-[44px] shrink-0 w-[330px]" data-node-id="394:2373" data-name="로그인으로 돌아가기">
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[1.5] relative shrink-0 text-[14px] text-left text-white whitespace-nowrap" data-node-id="I394:2373;519:2120">
              홈으로 돌아가기
            </p>
          </a>
        </div>
      </div>
    </div>
  );
}

return Component;
})();

export const screens = {"389:11824":S389_11824,"389:11881":S389_11881,"389:11759":S389_11759};
