export type LogoCarouselProps = {
  logos: Array<{
    src: string;
    alt: string;
    className: string;
  }>;
  variant?: string;
};

export const LogoCarousel = (props: LogoCarouselProps) => {
  return (
    <div
      className={`box-border caret-transparent before:accent-auto before:caret-transparent before:text-zinc-800 before:table before:text-sm before:not-italic before:normal-nums before:font-normal before:col-end-2 before:col-start-1 before:row-end-2 before:row-start-1 before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-arial after:accent-auto after:caret-transparent after:clear-both after:text-zinc-800 after:table after:text-sm after:not-italic after:normal-nums after:font-normal after:col-end-2 after:col-start-1 after:row-end-2 after:row-start-1 after:tracking-[normal] after:leading-5 after:list-outside after:list-disc after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-arial ${props.variant || ""}`}
    >
      <div className="box-border caret-transparent w-full items-center flex justify-center py-5">
        <div className="box-border caret-transparent relative h-20 max-w-[375px] w-full overflow-hidden mx-auto md:h-[100px] md:max-w-screen-xl before:accent-auto before:bg-[linear-gradient(to_right,rgb(244,251,255)_0%,rgba(244,251,255,0)_100%)] before:caret-transparent before:text-zinc-800 before:block before:text-sm before:not-italic before:normal-nums before:font-normal before:h-[100px] before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:pointer-events-auto before:absolute before:text-start before:indent-[0px] before:normal-case before:visible before:w-[100px] before:z-[2] before:border-separate before:left-0 before:top-0 before:font-arial after:accent-auto after:bg-[linear-gradient(to_right,rgb(244,251,255)_0%,rgba(244,251,255,0)_100%)] after:caret-transparent after:text-zinc-800 after:block after:text-sm after:not-italic after:normal-nums after:font-normal after:h-[100px] after:tracking-[normal] after:leading-5 after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-start after:indent-[0px] after:normal-case after:visible after:w-[100px] after:z-[2] after:border-separate after:-scale-100 after:right-0 after:top-0 after:font-arial">
          <div className="box-border caret-transparent flex">
            {props.logos.map((logo, index) => (
              <div
                key={index}
                className="box-border caret-transparent shrink-0 mr-5 md:mr-[60px]"
              >
                <img src={logo.src} alt={logo.alt} className={logo.className} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
