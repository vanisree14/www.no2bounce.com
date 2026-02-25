export const PromoButton = () => {
  return (
    <div className="fixed items-center bg-[linear-gradient(rgb(255,214,0),rgb(255,187,1))] shadow-[rgba(0,0,0,0.1)_3px_0px_10px_4px] box-border caret-transparent gap-x-1 hidden h-[52px] justify-center gap-y-1 w-[150px] z-[997] overflow-clip px-2 rounded-md left-5 bottom-5 md:gap-x-2 md:gap-y-2 md:w-[250px] md:pr-4">
      <div className="box-border caret-transparent h-full w-12 md:h-[90%] md:w-3/12">
        <img
          src="https://c.animaapp.com/mm0jaw792ihV1P/assets/icon-21.svg"
          alt="Icon"
          className="box-border caret-transparent h-full w-full"
        />
      </div>
      <div className="text-zinc-900 text-sm font-semibold box-border caret-transparent hidden leading-5 text-left font-sora md:text-base md:block md:leading-6">
        Claim 40% Off
      </div>
      <div className="text-zinc-900 text-sm font-semibold box-border caret-transparent block leading-5 text-left font-sora md:text-base md:hidden md:leading-6">
        Free Gift!
      </div>
    </div>
  );
};
