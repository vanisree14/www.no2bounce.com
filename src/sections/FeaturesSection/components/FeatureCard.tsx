export type FeatureCardProps = {
  variant: string;
  iconUrl: string;
  iconVariant: string;
  title: string;
  description: string;
};

export const FeatureCard = (props: FeatureCardProps) => {
  return (
    <div
      className={`items-center backdrop-blur-[45px] shadow-[rgba(255,255,255,0.1)_5px_5px_4px_0px_inset,rgba(255,255,255,0.02)_-5px_-5px_250px_0px_inset] box-border caret-transparent gap-x-10 flex grow flex-wrap justify-center min-h-[50px] min-w-[auto] overflow-clip px-4 py-8 rounded-xl border-solid md:flex-nowrap md:min-w-[480px] md:w-2/5 md:px-12 before:accent-auto before:bg-[linear-gradient(to_right,rgba(255,255,255,0)_0%,rgba(255,255,255,0.3)_100%)] before:caret-transparent before:text-zinc-800 before:block before:text-sm before:not-italic before:normal-nums before:font-normal before:h-full before:left-[-95%] before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:pointer-events-none before:absolute before:text-start before:indent-[0px] before:normal-case before:visible before:w-6/12 before:z-[2] before:border-separate before:top-0 before:font-arial ${props.variant}`}
    >
      <div className="box-border caret-transparent before:accent-auto before:caret-transparent before:text-zinc-800 before:table before:text-sm before:not-italic before:normal-nums before:font-normal before:col-end-2 before:col-start-1 before:row-end-2 before:row-start-1 before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-arial after:accent-auto after:caret-transparent after:clear-both after:text-zinc-800 after:table after:text-sm after:not-italic after:normal-nums after:font-normal after:col-end-2 after:col-start-1 after:row-end-2 after:row-start-1 after:tracking-[normal] after:leading-5 after:list-outside after:list-disc after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-arial">
        <img
          src={props.iconUrl}
          alt="Icon"
          className={`box-border caret-transparent ${props.iconVariant}`}
        />
      </div>
      <div className="items-center box-border caret-transparent gap-x-2 flex flex-col justify-center gap-y-2 w-full md:items-start md:justify-start">
        <div className="text-slate-900 text-2xl font-semibold box-border caret-transparent leading-10 text-center font-sora md:text-start">
          {props.title}
        </div>
        <div className="text-slate-900 text-base box-border caret-transparent leading-6 opacity-80 text-center font-sora md:text-start">
          {props.description}
        </div>
      </div>
    </div>
  );
};
