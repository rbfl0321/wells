import React from "react";
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const img001883410701 = `${assetPathPrefix}/80eb661e00571f46.png`;
const img1883410702 = `${assetPathPrefix}/b452b019b90bd684.png`;

type WellsProductProps = {
  className?: string;
  type?: "Wide" | "Slim";
};

function WellsProduct({ className, type = "Wide", onSelect }: WellsProductProps & {onSelect?: (v: "Wide" | "Slim") => void}) {
  const isSlim = type === "Slim";
  const isWide = type === "Wide";
  return (
    <div className={className || "content-stretch flex flex-col gap-[var(--spacing-14,14px)] items-start p-[var(--spacing-0,0px)] relative w-[308px]"} id={isSlim ? "node-507_180" : "node-507_159"}>
      <div className="content-stretch flex gap-[var(--spacing-8,8px)] items-start overflow-clip p-[var(--spacing-0,0px)] relative shrink-0 w-[310px]" id={isSlim ? "node-507_172" : "node-507_154"} data-name="타입 선택">
        {isWide && (
          <>
            <div className="bg-[var(--color-ui-deep-forest,#14452b)] content-stretch flex flex-col gap-[var(--spacing-0,0px)] items-start overflow-clip px-[var(--spacing-0,0px)] py-[var(--spacing-10,10px)] relative rounded-[var(--radius-full,9999px)] shrink-0 w-[151px]" data-node-id="507:155" data-name="Wide 12구">
              <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--surface-white,white)] text-center tracking-[-1%] w-[151px]" data-node-id="507:156">
                Wide · 12구
              </p>
            </div>
            <button className="border border-[var(--color-ui-deep-forest,#14452b)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--spacing-0,0px)] items-start overflow-clip px-[var(--spacing-0,0px)] py-[var(--spacing-10,10px)] relative rounded-[var(--radius-full,9999px)] shrink-0 w-[151px]" data-node-id="507:157" data-name="Slim 6구" onClick={() => onSelect?.("Slim")} data-native-action="true">
              <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color-ui-deep-forest,#14452b)] text-center tracking-[-1%] w-[151px]" data-node-id="507:158">
                Slim · 6구
              </p>
            </button>
          </>
        )}
        {isSlim && (
          <>
            <button className="border border-[var(--color-ui-deep-forest,#14452b)] border-solid content-stretch cursor-pointer flex flex-col gap-[var(--spacing-0,0px)] items-start overflow-clip px-[var(--spacing-0,0px)] py-[var(--spacing-10,10px)] relative rounded-[var(--radius-full,9999px)] shrink-0 w-[151px]" data-node-id="507:173" data-name="Wide 12구" onClick={() => onSelect?.("Wide")} data-native-action="true">
              <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color-ui-deep-forest,#14452b)] text-center tracking-[-1%] w-[151px]" data-node-id="507:174">
                Wide · 12구
              </p>
            </button>
            <div className="bg-[var(--color-ui-deep-forest,#14452b)] content-stretch flex flex-col gap-[var(--spacing-0,0px)] items-start overflow-clip px-[var(--spacing-0,0px)] py-[var(--spacing-10,10px)] relative rounded-[var(--radius-full,9999px)] shrink-0 w-[151px]" data-node-id="507:175" data-name="Slim 6구">
              <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--surface-white,white)] text-center tracking-[-1%] w-[151px]" data-node-id="507:176">
                Slim · 6구
              </p>
            </div>
          </>
        )}
      </div>
      <div className={`h-[242px] relative shrink-0 w-full ${isSlim ? "overflow-clip" : ""}`} id={isSlim ? "node-507_177" : "node-507_144"} data-name="00188341070 1">
        {isWide && (
          <div className="absolute h-[242px] left-0 top-0 w-[308px]" data-node-id="I507:144;394:723" data-name="00188341070 1">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute h-[127.27%] left-0 max-w-none top-[-19.01%] w-[99.68%]" src={img001883410701} />
            </div>
          </div>
        )}
        {isSlim && (
          <div className="absolute left-0 size-[308px] top-[-33px]" data-node-id="507:178" data-name="Wells / Asset / 미니팜 제품 · 썸네일 보조">
            <div className="absolute left-0 size-[308px] top-0" data-node-id="I507:178;394:2167" data-name="00188341070 1">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img1883410702} />
            </div>
          </div>
        )}
      </div>
      <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[28px] relative shrink-0 text-[20px] text-[color:var(--color-ui-deep-forest,#14452b)] tracking-[-1%] w-[310px]" id={isSlim ? "node-507_163" : "node-507_145"}>
        {isSlim ? "작은 공간에도, Slim" : "채소를 넉넉하게, Wide"}
      </p>
      <div className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[0] relative shrink-0 text-[16px] text-[color:var(--color-ui-text-olive,#5b6b62)] tracking-[-1%] w-[310px]" id={isSlim ? "node-507_164" : "node-507_146"}>
        <p className="leading-[24px] mb-0">{isSlim ? "공간 활용이 중요할 땐 6구 슬림형." : "채소를 넉넉하게 키우는 12구 와이드형."}</p>
        <p className="leading-[24px]">{isSlim ? "작은 공간에서도 신선한 채소를 키워보세요." : "우리 집 공간과 재배 규모에 맞춰 골라보세요."}</p>
      </div>
    </div>
  );
}

export default WellsProduct;
