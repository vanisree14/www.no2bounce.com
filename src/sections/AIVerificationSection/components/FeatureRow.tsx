import { FeatureImage } from "@/sections/AIVerificationSection/components/FeatureImage";

export type FeatureRowProps = {
  title: string;
  description: string;
  buttonText: string;
  buttonUrl: string;
  buttonIconSrc: string;
  buttonIconAlt: string;
  layout: string;
  imageSrc?: string;
  imageAlt?: string;
  imageVariant?: string;
};

export const FeatureRow = (props: FeatureRowProps) => {
  const contentSection = (
    <div className="items-center box-border caret-transparent flex flex-col justify-start min-w-[200px] w-full md:items-start md:min-w-[280px] max-w-none gap-y-4 md:max-w-[450px] md:w-auto">
      <div className="box-border caret-transparent items-center flex flex-col justify-start min-w-[200px] gap-y-2 w-full md:items-start md:min-w-[280px]">
        <div className="text-slate-900 text-xl font-semibold box-border caret-transparent leading-8 text-center font-sora md:text-2xl md:leading-10 md:text-start">
          {props.title}
        </div>
        <div className="text-slate-900 text-base box-border caret-transparent leading-6 opacity-80 text-center font-sora md:text-start">
          {props.description}
        </div>
        {props.layout !== "no-image" && (
          <div className="items-center bg-white box-border caret-transparent gap-x-1 flex justify-start pr-4 py-1.5 rounded-[5px]">
            <a
              href={props.buttonUrl}
              className="text-red-600 text-base font-semibold items-center box-border caret-transparent gap-x-2 flex justify-center leading-6 max-w-full text-left text-nowrap"
            >
              <div className="text-sky-500 box-border caret-transparent text-nowrap font-sora">
                {props.buttonText}
              </div>
              <div className="text-sky-500 items-center box-border caret-transparent flex flex-col h-5 justify-center min-h-5 min-w-5 text-nowrap w-5 before:accent-auto before:caret-transparent before:text-sky-500 before:table before:text-base before:not-italic before:normal-nums before:font-semibold before:col-end-2 before:col-start-1 before:row-end-2 before:row-start-1 before:tracking-[normal] before:leading-6 before:list-outside before:list-disc before:pointer-events-auto before:text-left before:indent-[0px] before:normal-case before:text-nowrap before:visible before:border-separate before:font-arial after:accent-auto after:caret-transparent after:clear-both after:text-sky-500 after:table after:text-base after:not-italic after:normal-nums after:font-semibold after:col-end-2 after:col-start-1 after:row-end-2 after:row-start-1 after:tracking-[normal] after:leading-6 after:list-outside after:list-disc after:pointer-events-auto after:text-left after:indent-[0px] after:normal-case after:text-nowrap after:visible after:border-separate after:font-arial">
                <img
                  src={props.buttonIconSrc}
                  alt={props.buttonIconAlt}
                  className="box-border caret-transparent h-5 text-nowrap w-5"
                />
              </div>
            </a>
          </div>
        )}
      </div>
      {props.layout === "no-image" && (
        <div className="items-center bg-white box-border caret-transparent gap-x-1 flex justify-start pr-4 py-1.5 rounded-[5px]">
          <a
            href={props.buttonUrl}
            className="text-red-600 text-base font-semibold items-center box-border caret-transparent gap-x-2 flex justify-center leading-6 max-w-full text-left text-nowrap"
          >
            <div className="text-sky-500 box-border caret-transparent text-nowrap font-sora">
              {props.buttonText}
            </div>
            <div className="text-sky-500 items-center box-border caret-transparent flex flex-col h-5 justify-center min-h-5 min-w-5 text-nowrap w-5 before:accent-auto before:caret-transparent before:text-sky-500 before:table before:text-base before:not-italic before:normal-nums before:font-semibold before:col-end-2 before:col-start-1 before:row-end-2 before:row-start-1 before:tracking-[normal] before:leading-6 before:list-outside before:list-disc before:pointer-events-auto before:text-left before:indent-[0px] before:normal-case before:text-nowrap before:visible before:border-separate before:font-arial after:accent-auto after:caret-transparent after:clear-both after:text-sky-500 after:table after:text-base after:not-italic after:normal-nums after:font-semibold after:col-end-2 after:col-start-1 after:row-end-2 after:row-start-1 after:tracking-[normal] after:leading-6 after:list-outside after:list-disc after:pointer-events-auto after:text-left after:indent-[0px] after:normal-case after:text-nowrap after:visible after:border-separate after:font-arial">
              <img
                src={props.buttonIconSrc}
                alt={props.buttonIconAlt}
                className="box-border caret-transparent h-5 text-nowrap w-5"
              />
            </div>
          </a>
        </div>
      )}
    </div>
  );

  const imageSection = props.imageSrc && props.imageAlt && (
    <FeatureImage
      src={props.imageSrc}
      alt={props.imageAlt}
      imageVariant={props.imageVariant || ""}
    />
  );

  if (props.layout === "no-image") {
    return contentSection;
  }

  if (props.layout === "image-left") {
    return (
      <div className="items-center box-border caret-transparent flex w-full gap-x-8 grow flex-wrap justify-center max-w-[1003px] min-w-[250px] gap-y-8 border-gray-200 px-4 py-6 rounded-xl border-2 border-solid md:p-8">
        {imageSection}
        {contentSection}
      </div>
    );
  }

  return (
    <div className="items-center box-border caret-transparent flex w-full gap-x-8 grow flex-wrap justify-center max-w-[1003px] min-w-[250px] gap-y-8 border-gray-200 px-4 py-6 rounded-xl border-2 border-solid md:p-8">
      {contentSection}
      {imageSection}
    </div>
  );
};
