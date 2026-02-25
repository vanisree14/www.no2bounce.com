export type FeatureImageProps = {
  src: string;
  alt: string;
  imageVariant: string;
};

export const FeatureImage = (props: FeatureImageProps) => {
  return (
    <div className="items-center bg-sky-400/10 box-border caret-transparent flex flex-col h-[167px] justify-center min-w-[200px] gap-y-2.5 w-full overflow-clip px-0 rounded-xl md:justify-end md:min-w-[350px] md:w-auto md:overflow-visible md:px-[35px]">
      <img
        src={props.src}
        alt={props.alt}
        className={`box-border caret-transparent max-w-[90%] object-contain md:max-w-full ${props.imageVariant}`}
      />
    </div>
  );
};
