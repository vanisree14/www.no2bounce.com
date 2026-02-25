export const CTASection = () => {
  return (
    <div className="items-center bg-[url('https://cdn.prod.website-files.com/66eae2cbd6e32c79aa790593/66eae84190373fd9f4a8bc78_Line%20Grid%20%2B%20Filled%20Squares.avif')] bg-size-[auto,auto] box-border caret-transparent gap-x-8 flex flex-col justify-center w-full bg-[position:0px,0px_0px,0px] px-6 py-16 md:flex-row md:px-24 md:py-0">
      <div className="items-center box-border caret-transparent flex flex-col justify-start max-w-[495px] gap-y-6 w-full md:items-start">
        <div className="text-white text-[32px] font-semibold box-border caret-transparent leading-[44px] text-center font-sora md:text-5xl md:leading-[64px] md:text-start">
          Join The Best Now!
        </div>
        <div className="text-white text-lg box-border caret-transparent leading-[26px] opacity-80 text-center font-sora md:text-xl md:leading-6 md:text-start">
          Validate your emails and get ahead in the game.
        </div>
        <a
          href="https://app.no2bounce.com/sign-up"
          className="text-blue-700 box-border caret-transparent block max-w-full"
        >
          <div className="items-center bg-[linear-gradient(96.86deg,rgb(255,216,0)_0%,rgb(255,187,1)_100%)] box-border caret-transparent flex flex-col justify-center gap-y-2 w-36 px-5 py-4 rounded-lg">
            <div className="text-zinc-900 text-base font-semibold box-border caret-transparent leading-6 text-left font-sora">
              Try for free
            </div>
          </div>
        </a>
      </div>
      <div className="items-center box-border caret-transparent hidden flex-col h-[321px] justify-end max-w-[554px] min-h-0 min-w-0 gap-y-2.5 w-full md:flex md:min-h-[auto] md:min-w-[auto]">
        <img
          src="https://c.animaapp.com/mm0jaw792ihV1P/assets/69284336f667052c694b5f7f_Frame_735.png"
          alt=""
          sizes="(max-width: 767px) 100vw, 554px"
          className="aspect-[auto_554_/_241] box-border caret-transparent inline-block h-[241px] max-w-full min-h-0 min-w-0 object-cover w-[554px] md:block md:min-h-[auto] md:min-w-[auto]"
        />
      </div>
    </div>
  );
};
