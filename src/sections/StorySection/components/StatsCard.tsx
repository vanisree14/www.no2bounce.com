export type StatsCardProps = {
  variant: string;
  iconUrl: string;
  iconAlt: string;
  statValue: string;
  statLabel: string;
};

export const StatsCard = (props: StatsCardProps) => {
  return (
    <div
      className={`items-start bg-white box-border caret-transparent flex flex-col max-w-[350px] w-full border border-cyan-100 px-4 py-6 rounded-[9px] border-solid md:max-w-[270px] md:px-6 ${props.variant}`}
    >
      <div className="items-center box-border caret-transparent gap-x-4 flex justify-start">
        <div className="items-center bg-sky-100 box-border caret-transparent gap-x-2.5 flex justify-center p-2 rounded-[41px]">
          <img
            src={props.iconUrl}
            alt={props.iconAlt}
            className="items-center aspect-[auto_32_/_32] box-border caret-transparent flex h-8 justify-center max-w-full object-cover w-8"
          />
        </div>
        <div className="text-slate-900 text-2xl font-semibold box-border caret-transparent leading-10 font-sora">
          {props.statValue}
        </div>
      </div>
      <div className="text-blue-950 text-lg box-border caret-transparent leading-10 font-sora md:text-xl">
        {props.statLabel}
      </div>
    </div>
  );
};
