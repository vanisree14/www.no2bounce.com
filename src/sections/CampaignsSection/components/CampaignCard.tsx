export type CampaignCardProps = {
  imageUrl: string;
  imageAlt: string;
  imageVariant: string;
  title: string;
  description: string;
  containerVariant: string;
};

export const CampaignCard = (props: CampaignCardProps) => {
  return (
    <div className="items-center box-border caret-transparent flex flex-col grow justify-center gap-y-6 w-[300px]">
      <div
        className={`items-center bg-sky-50 box-border caret-transparent flex h-[300px] justify-center border border-blue-100 rounded-xl border-solid ${props.containerVariant}`}
      >
        <img
          src={props.imageUrl}
          alt={props.imageAlt}
          className={`box-border caret-transparent max-w-full object-contain md:object-cover ${props.imageVariant}`}
        />
      </div>
      <div className="items-center box-border caret-transparent flex flex-col justify-center gap-y-2 w-full px-2 md:items-start md:justify-start md:px-0">
        <h3 className="text-slate-900 text-xl font-semibold box-border caret-transparent leading-8 font-sora md:text-2xl md:leading-10">
          {props.title}
        </h3>
        <div className="text-slate-900 text-base box-border caret-transparent leading-6 opacity-80 text-center font-sora md:text-left">
          {props.description}
        </div>
      </div>
    </div>
  );
};
