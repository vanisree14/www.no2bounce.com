export type TestimonialCardProps = {
  testimonialText: string;
  clientName: string;
  clientImageUrl: string;
  starIconUrl: string;
};

export const TestimonialCard = (props: TestimonialCardProps) => {
  return (
    <div className="items-start bg-sky-50 box-border caret-transparent gap-x-6 flex flex-col justify-between min-h-0 min-w-[400px] gap-y-6 w-[400px] border border-cyan-100 mr-6 p-6 rounded-2xl border-solid md:min-h-[auto] md:mr-8 md:p-8">
      <div className="items-center box-border caret-transparent flex min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
        <div className="text-amber-300 items-center box-border caret-transparent flex h-5 justify-center min-h-0 min-w-0 w-5 mr-[1.6px] md:min-h-[auto] md:min-w-[auto] before:accent-auto before:caret-transparent before:text-amber-300 before:table before:text-sm before:not-italic before:normal-nums before:font-normal before:col-end-2 before:col-start-1 before:row-end-2 before:row-start-1 before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:min-h-0 before:min-w-0 before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-arial before:md:min-h-[auto] before:md:min-w-[auto] after:accent-auto after:caret-transparent after:clear-both after:text-amber-300 after:table after:text-sm after:not-italic after:normal-nums after:font-normal after:col-end-2 after:col-start-1 after:row-end-2 after:row-start-1 after:tracking-[normal] after:leading-5 after:list-outside after:list-disc after:min-h-0 after:min-w-0 after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-arial after:md:min-h-[auto] after:md:min-w-[auto]">
          <img
            src={props.starIconUrl}
            alt="Icon"
            className="box-border caret-transparent h-5 w-[21px]"
          />
        </div>
        <div className="text-amber-300 items-center box-border caret-transparent flex h-5 justify-center min-h-0 min-w-0 w-5 mr-[1.6px] md:min-h-[auto] md:min-w-[auto] before:accent-auto before:caret-transparent before:text-amber-300 before:table before:text-sm before:not-italic before:normal-nums before:font-normal before:col-end-2 before:col-start-1 before:row-end-2 before:row-start-1 before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:min-h-0 before:min-w-0 before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-arial before:md:min-h-[auto] before:md:min-w-[auto] after:accent-auto after:caret-transparent after:clear-both after:text-amber-300 after:table after:text-sm after:not-italic after:normal-nums after:font-normal after:col-end-2 after:col-start-1 after:row-end-2 after:row-start-1 after:tracking-[normal] after:leading-5 after:list-outside after:list-disc after:min-h-0 after:min-w-0 after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-arial after:md:min-h-[auto] after:md:min-w-[auto]">
          <img
            src={props.starIconUrl}
            alt="Icon"
            className="box-border caret-transparent h-5 w-[21px]"
          />
        </div>
        <div className="text-amber-300 items-center box-border caret-transparent flex h-5 justify-center min-h-0 min-w-0 w-5 mr-[1.6px] md:min-h-[auto] md:min-w-[auto] before:accent-auto before:caret-transparent before:text-amber-300 before:table before:text-sm before:not-italic before:normal-nums before:font-normal before:col-end-2 before:col-start-1 before:row-end-2 before:row-start-1 before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:min-h-0 before:min-w-0 before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-arial before:md:min-h-[auto] before:md:min-w-[auto] after:accent-auto after:caret-transparent after:clear-both after:text-amber-300 after:table after:text-sm after:not-italic after:normal-nums after:font-normal after:col-end-2 after:col-start-1 after:row-end-2 after:row-start-1 after:tracking-[normal] after:leading-5 after:list-outside after:list-disc after:min-h-0 after:min-w-0 after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-arial after:md:min-h-[auto] after:md:min-w-[auto]">
          <img
            src={props.starIconUrl}
            alt="Icon"
            className="box-border caret-transparent h-5 w-[21px]"
          />
        </div>
        <div className="text-amber-300 items-center box-border caret-transparent flex h-5 justify-center min-h-0 min-w-0 w-5 mr-[1.6px] md:min-h-[auto] md:min-w-[auto] before:accent-auto before:caret-transparent before:text-amber-300 before:table before:text-sm before:not-italic before:normal-nums before:font-normal before:col-end-2 before:col-start-1 before:row-end-2 before:row-start-1 before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:min-h-0 before:min-w-0 before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-arial before:md:min-h-[auto] before:md:min-w-[auto] after:accent-auto after:caret-transparent after:clear-both after:text-amber-300 after:table after:text-sm after:not-italic after:normal-nums after:font-normal after:col-end-2 after:col-start-1 after:row-end-2 after:row-start-1 after:tracking-[normal] after:leading-5 after:list-outside after:list-disc after:min-h-0 after:min-w-0 after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-arial after:md:min-h-[auto] after:md:min-w-[auto]">
          <img
            src={props.starIconUrl}
            alt="Icon"
            className="box-border caret-transparent h-5 w-[21px]"
          />
        </div>
        <div className="text-amber-300 items-center box-border caret-transparent flex h-5 justify-center min-h-0 min-w-0 w-5 mr-[1.6px] md:min-h-[auto] md:min-w-[auto] before:accent-auto before:caret-transparent before:text-amber-300 before:table before:text-sm before:not-italic before:normal-nums before:font-normal before:col-end-2 before:col-start-1 before:row-end-2 before:row-start-1 before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:min-h-0 before:min-w-0 before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-arial before:md:min-h-[auto] before:md:min-w-[auto] after:accent-auto after:caret-transparent after:clear-both after:text-amber-300 after:table after:text-sm after:not-italic after:normal-nums after:font-normal after:col-end-2 after:col-start-1 after:row-end-2 after:row-start-1 after:tracking-[normal] after:leading-5 after:list-outside after:list-disc after:min-h-0 after:min-w-0 after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-arial after:md:min-h-[auto] after:md:min-w-[auto]">
          <img
            src={props.starIconUrl}
            alt="Icon"
            className="box-border caret-transparent h-5 w-[21px]"
          />
        </div>
      </div>
      <div className="text-slate-900 text-base font-medium box-border caret-transparent leading-6 min-h-0 min-w-0 font-sora md:text-xl md:leading-[30px] md:min-h-[auto] md:min-w-[auto]">
        {props.testimonialText}
      </div>
      <div className="items-start box-border caret-transparent flex flex-col min-h-0 min-w-0 text-left w-full md:items-center md:flex-row md:min-h-[auto] md:min-w-[auto] md:w-auto">
        <div className="box-border caret-transparent min-h-0 min-w-0 mr-0 mb-4 md:min-h-[auto] md:min-w-[auto] md:mr-3 md:mb-0">
          <img
            src={props.clientImageUrl}
            alt="trustpilot testimonial client"
            className="box-border caret-transparent inline-block h-12 max-w-full min-h-12 min-w-12 object-cover w-12 rounded-[100%]"
          />
        </div>
        <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
          <div className="text-gray-900 text-base font-medium box-border caret-transparent font-sora">
            {props.clientName}
          </div>
        </div>
      </div>
    </div>
  );
};
