import { HeroContent } from "@/sections/Hero/components/HeroContent";

export const Hero = () => {
  return (
    <div className="relative items-center bg-[url('https://cdn.prod.website-files.com/66eae2cbd6e32c79aa790593/66eae84190373fd9f4a8bc78_Line%20Grid%20%2B%20Filled%20Squares.avif')] bg-size-[auto,auto] box-border caret-transparent flex flex-col justify-start gap-y-[72px] w-full overflow-hidden bg-[position:0px,0px_-5px,0px] pt-32 md:overflow-clip">
      <HeroContent />
      <img
        src="https://c.animaapp.com/mm0jaw792ihV1P/assets/692840bceee796c91fab31bb_n2b_upd-03-02.png"
        alt="No2Bounce Dashboard"
        sizes="(max-width: 991px) 100vw, 1050px"
        className="relative aspect-[auto_1050_/_658] box-border caret-transparent max-w-[90%] object-contain w-[1050px] z-[99] mb-0 md:max-w-[80%] md:-mb-6"
      />
      <div className="absolute box-border caret-transparent hidden w-full top-[0%] bottom-[15%] inset-x-[0%] md:block md:left-[5%] md:top-[10%]">
        <div className="absolute box-border caret-transparent w-9/12 overflow-hidden top-[0%] inset-x-[0%] md:w-3/12 md:right-auto">
          <img
            src="https://c.animaapp.com/mm0jaw792ihV1P/assets/icon-13.svg"
            alt="Icon"
            className="box-border caret-transparent h-full w-full"
          />
        </div>
      </div>
    </div>
  );
};
