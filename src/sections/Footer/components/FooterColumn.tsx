export type FooterColumnProps = {
  variant: "logo" | "links";
  title?: string;
  address?: string;
  logoUrl?: string;
  logoAlt?: string;
  secondaryLogoUrl?: string;
  secondaryLogoAlt?: string;
  links?: Array<{
    href: string;
    text: string;
  }>;
};

export const FooterColumn = (props: FooterColumnProps) => {
  if (props.variant === "logo") {
    return (
      <div className="box-border caret-transparent col-end-[span_1] col-start-[span_1] row-end-[span_1] row-start-[span_1]">
        <a
          href="/"
          className="box-border caret-transparent max-w-full text-blue-700 inline-block underline mb-4 md:mb-0"
        >
          <div className="box-border caret-transparent flex h-8">
            <div className="box-border caret-transparent mb-0 md:mb-2 before:accent-auto before:caret-transparent before:text-blue-700 before:table before:text-sm before:not-italic before:normal-nums before:font-normal before:col-end-2 before:col-start-1 before:row-end-2 before:row-start-1 before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-arial after:accent-auto after:caret-transparent after:clear-both after:text-blue-700 after:table after:text-sm after:not-italic after:normal-nums after:font-normal after:col-end-2 after:col-start-1 after:row-end-2 after:row-start-1 after:tracking-[normal] after:leading-5 after:list-outside after:list-disc after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-arial">
              <img
                src={props.logoUrl}
                alt={props.logoAlt}
                className="box-border caret-transparent h-[27px] w-[148px]"
              />
            </div>
            <img
              src={props.secondaryLogoUrl}
              alt={props.secondaryLogoAlt}
              className="box-border caret-transparent hidden shrink-0 h-full max-w-full"
            />
          </div>
        </a>
        <div className="text-gray-200 box-border caret-transparent leading-[21px] max-w-none mt-2.5 font-sora md:text-gray-100 md:leading-6 md:max-w-[350px] md:mt-2">
          {props.address}
        </div>
      </div>
    );
  }

  return (
    <div className="box-border caret-transparent items-start flex flex-col auto-cols-[100%] grid-cols-[100%] grid-rows-[auto] justify-items-start">
      <div className="text-yellow-400 text-base box-border caret-transparent mb-4 font-sora md:text-yellow-400">
        {props.title}
      </div>
      {props.links?.map((link, index) => (
        <a
          key={index}
          href={link.href}
          className="text-white/80 text-base items-center box-border caret-transparent gap-x-2 flex max-w-full py-2 font-sora"
        >
          <div className="box-border caret-transparent">{link.text}</div>
        </a>
      ))}
    </div>
  );
};
