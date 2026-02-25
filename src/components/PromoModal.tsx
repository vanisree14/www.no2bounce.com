export type PromoModalProps = {
  iconUrl: string;
};

export const PromoModal = (props: PromoModalProps) => {
  return (
    <div className="fixed items-center bg-white box-border caret-transparent hidden flex-col justify-start max-w-[300px] gap-y-6 w-full z-[9999] overflow-clip pb-8 rounded-[15px] left-2/4 top-2/4 md:max-w-[450px]">
      <div className="relative items-center bg-[url('https://cdn.prod.website-files.com/66eae2cbd6e32c79aa790593/671648b19d734a9eaecab4d9_image%2042.avif')] bg-size-[615px,auto] box-border caret-transparent gap-x-[99px] flex justify-center min-h-[244px] w-full overflow-hidden bg-[position:50%,0px_50%,0px] pl-2 pr-4 rounded-t-[15px] md:pl-4">
        <div className="items-center box-border caret-transparent flex justify-center">
          <div className="box-border caret-transparent w-9/12"></div>
        </div>
        <img
          src="https://c.animaapp.com/mm0jaw792ihV1P/assets/67163ad6dc5814c1de0c49a8_Vectors-Wrapper.svg"
          alt=""
          className="absolute items-center aspect-[auto_24_/_24] box-border caret-transparent flex h-6 justify-center max-w-full object-cover w-6 z-[99] left-[260px] top-4 md:left-[416px]"
        />
        <div className="absolute box-border caret-transparent mt-[-50px] w-[112%] md:w-auto md:-mt-6">
          <img
            src={props.iconUrl}
            alt="Icon"
            className="box-border caret-transparent h-full w-full"
          />
        </div>
      </div>
      <div className="items-center box-border caret-transparent flex flex-col justify-start max-w-[399px] gap-y-6 w-full px-6 md:px-0">
        <div className="items-center box-border caret-transparent flex flex-col justify-start gap-y-4 w-full">
          <h1 className="text-slate-900 text-xl font-semibold box-border caret-transparent leading-[34px] text-center mt-5 font-sora md:text-2xl">
            Black Friday Sale:
            <br className="text-xl box-border caret-transparent md:text-2xl" />
            <span className="text-blue-500 text-xl box-border caret-transparent md:text-2xl">
              Up to 40% Off
            </span>
          </h1>
          <div className="text-neutral-800 text-lg box-border caret-transparent leading-7 text-center">
            <div className="box-border caret-transparent">
              <span className="text-slate-900 text-base box-border caret-transparent font-sora md:text-lg">
                Experience the fastest and most reliable{" "}
              </span>
              <span className="font-semibold box-border caret-transparent font-sora">
                catch-all email validation
              </span>
              <span className="text-slate-900 text-base box-border caret-transparent font-sora md:text-lg">
                {" "}
                with no2bounce!
              </span>
            </div>
          </div>
        </div>
        <a
          href="https://app.no2bounce.com/sign-up?source=dm&utm_medium=banner"
          className="text-blue-700 items-center bg-[linear-gradient(96.21deg,rgb(255,216,0)_0%,rgb(255,187,1)_100%)] shadow-[rgba(174,128,28,0.25)_0px_-5px_11.2px_0px_inset] box-border caret-transparent flex flex-col justify-center max-w-full gap-y-2 px-6 py-4 rounded-lg"
        >
          <div className="text-zinc-900 text-base font-semibold box-border caret-transparent leading-6 text-right font-sora">
            Grab Your 40% Off
          </div>
        </a>
      </div>
    </div>
  );
};
