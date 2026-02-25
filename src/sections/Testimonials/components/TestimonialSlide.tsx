export type TestimonialSlideProps = {
  ariaLabel: string;
  slideClassName?: string;
  starIconUrl: string;
  quote: string;
  clientImageUrl: string;
  clientImageAlt: string;
  clientName: string;
};

export const TestimonialSlide = (props: TestimonialSlideProps) => {
  return (
    <div
      aria-label={props.ariaLabel}
      role="group"
      className={`relative box-border caret-transparent inline-block h-full text-left align-top w-full mr-10 md:mr-0 ${props.slideClassName || ""}`}
    >
      <div className="items-start box-border caret-transparent gap-x-6 flex flex-col gap-y-6 md:gap-x-8 md:gap-y-8">
        <div className="items-center box-border caret-transparent flex min-h-[auto] min-w-[auto] md:min-h-0 md:min-w-0">
          <div className="text-amber-300 items-center box-border caret-transparent flex h-5 justify-center min-h-[auto] min-w-[auto] w-5 mr-[1.6px] md:min-h-0 md:min-w-0 before:accent-auto before:caret-transparent before:text-amber-300 before:table before:text-sm before:not-italic before:normal-nums before:font-normal before:col-end-2 before:col-start-1 before:row-end-2 before:row-start-1 before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:min-h-[auto] before:min-w-[auto] before:pointer-events-auto before:text-left before:indent-[0px] before:normal-case before:visible before:border-separate before:font-arial before:md:min-h-0 before:md:min-w-0 after:accent-auto after:caret-transparent after:clear-both after:text-amber-300 after:table after:text-sm after:not-italic after:normal-nums after:font-normal after:col-end-2 after:col-start-1 after:row-end-2 after:row-start-1 after:tracking-[normal] after:leading-5 after:list-outside after:list-disc after:min-h-[auto] after:min-w-[auto] after:pointer-events-auto after:text-left after:indent-[0px] after:normal-case after:visible after:border-separate after:font-arial after:md:min-h-0 after:md:min-w-0">
            <img
              src={props.starIconUrl}
              alt="Icon"
              className="box-border caret-transparent h-5 w-[21px]"
            />
          </div>
          <div className="text-amber-300 items-center box-border caret-transparent flex h-5 justify-center min-h-[auto] min-w-[auto] w-5 mr-[1.6px] md:min-h-0 md:min-w-0 before:accent-auto before:caret-transparent before:text-amber-300 before:table before:text-sm before:not-italic before:normal-nums before:font-normal before:col-end-2 before:col-start-1 before:row-end-2 before:row-start-1 before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:min-h-[auto] before:min-w-[auto] before:pointer-events-auto before:text-left before:indent-[0px] before:normal-case before:visible before:border-separate before:font-arial before:md:min-h-0 before:md:min-w-0 after:accent-auto after:caret-transparent after:clear-both after:text-amber-300 after:table after:text-sm after:not-italic after:normal-nums after:font-normal after:col-end-2 after:col-start-1 after:row-end-2 after:row-start-1 after:tracking-[normal] after:leading-5 after:list-outside after:list-disc after:min-h-[auto] after:min-w-[auto] after:pointer-events-auto after:text-left after:indent-[0px] after:normal-case after:visible after:border-separate after:font-arial after:md:min-h-0 after:md:min-w-0">
            <img
              src={props.starIconUrl}
              alt="Icon"
              className="box-border caret-transparent h-5 w-[21px]"
            />
          </div>
          <div className="text-amber-300 items-center box-border caret-transparent flex h-5 justify-center min-h-[auto] min-w-[auto] w-5 mr-[1.6px] md:min-h-0 md:min-w-0 before:accent-auto before:caret-transparent before:text-amber-300 before:table before:text-sm before:not-italic before:normal-nums before:font-normal before:col-end-2 before:col-start-1 before:row-end-2 before:row-start-1 before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:min-h-[auto] before:min-w-[auto] before:pointer-events-auto before:text-left before:indent-[0px] before:normal-case before:visible before:border-separate before:font-arial before:md:min-h-0 before:md:min-w-0 after:accent-auto after:caret-transparent after:clear-both after:text-amber-300 after:table after:text-sm after:not-italic after:normal-nums after:font-normal after:col-end-2 after:col-start-1 after:row-end-2 after:row-start-1 after:tracking-[normal] after:leading-5 after:list-outside after:list-disc after:min-h-[auto] after:min-w-[auto] after:pointer-events-auto after:text-left after:indent-[0px] after:normal-case after:visible after:border-separate after:font-arial after:md:min-h-0 after:md:min-w-0">
            <img
              src={props.starIconUrl}
              alt="Icon"
              className="box-border caret-transparent h-5 w-[21px]"
            />
          </div>
          <div className="text-amber-300 items-center box-border caret-transparent flex h-5 justify-center min-h-[auto] min-w-[auto] w-5 mr-[1.6px] md:min-h-0 md:min-w-0 before:accent-auto before:caret-transparent before:text-amber-300 before:table before:text-sm before:not-italic before:normal-nums before:font-normal before:col-end-2 before:col-start-1 before:row-end-2 before:row-start-1 before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:min-h-[auto] before:min-w-[auto] before:pointer-events-auto before:text-left before:indent-[0px] before:normal-case before:visible before:border-separate before:font-arial before:md:min-h-0 before:md:min-w-0 after:accent-auto after:caret-transparent after:clear-both after:text-amber-300 after:table after:text-sm after:not-italic after:normal-nums after:font-normal after:col-end-2 after:col-start-1 after:row-end-2 after:row-start-1 after:tracking-[normal] after:leading-5 after:list-outside after:list-disc after:min-h-[auto] after:min-w-[auto] after:pointer-events-auto after:text-left after:indent-[0px] after:normal-case after:visible after:border-separate after:font-arial after:md:min-h-0 after:md:min-w-0">
            <img
              src={props.starIconUrl}
              alt="Icon"
              className="box-border caret-transparent h-5 w-[21px]"
            />
          </div>
          <div className="text-amber-300 items-center box-border caret-transparent flex h-5 justify-center min-h-[auto] min-w-[auto] w-5 mr-[1.6px] md:min-h-0 md:min-w-0 before:accent-auto before:caret-transparent before:text-amber-300 before:table before:text-sm before:not-italic before:normal-nums before:font-normal before:col-end-2 before:col-start-1 before:row-end-2 before:row-start-1 before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:min-h-[auto] before:min-w-[auto] before:pointer-events-auto before:text-left before:indent-[0px] before:normal-case before:visible before:border-separate before:font-arial before:md:min-h-0 before:md:min-w-0 after:accent-auto after:caret-transparent after:clear-both after:text-amber-300 after:table after:text-sm after:not-italic after:normal-nums after:font-normal after:col-end-2 after:col-start-1 after:row-end-2 after:row-start-1 after:tracking-[normal] after:leading-5 after:list-outside after:list-disc after:min-h-[auto] after:min-w-[auto] after:pointer-events-auto after:text-left after:indent-[0px] after:normal-case after:visible after:border-separate after:font-arial after:md:min-h-0 after:md:min-w-0">
            <img
              src={props.starIconUrl}
              alt="Icon"
              className="box-border caret-transparent h-5 w-[21px]"
            />
          </div>
        </div>
        <h3 className="text-blue-950 text-xl font-medium box-border caret-transparent leading-[30px] min-h-[auto] min-w-[auto] font-sora md:min-h-0 md:min-w-0">
          {props.quote}
        </h3>
        <div className="items-start box-border caret-transparent flex flex-col min-h-[auto] min-w-[auto] w-full md:items-center md:flex-row md:min-h-0 md:min-w-0 md:w-auto">
          <div className="box-border caret-transparent min-h-[auto] min-w-[auto] mr-0 mb-4 md:min-h-0 md:min-w-0 md:mr-4 md:mb-0">
            <img
              src={props.clientImageUrl}
              alt={props.clientImageAlt}
              className="box-border caret-transparent inline-block h-14 max-w-full min-h-14 min-w-14 object-cover w-14 rounded-[100%]"
            />
          </div>
          <div className="box-border caret-transparent min-h-[auto] min-w-[auto] md:min-h-0 md:min-w-0">
            <div className="text-gray-900 text-lg font-medium box-border caret-transparent leading-[27px] font-sora">
              {props.clientName}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
