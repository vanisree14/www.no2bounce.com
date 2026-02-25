export type NavbarDropdownProps = {
  iconUrl: string;
  label: string;
};

export const NavbarDropdown = (props: NavbarDropdownProps) => {
  return (
    <div className="relative text-gray-900 box-border caret-transparent block text-left w-full z-[900] mx-auto md:static md:text-zinc-800 md:inline-block md:w-auto">
      <div
        role="button"
        className="relative text-gray-900 text-base items-center box-border caret-transparent flex text-nowrap align-top mx-auto pl-0 pr-10 py-3 font-sora md:text-white md:pl-4 md:py-7"
      >
        <div className="absolute text-gray-500 items-center box-border caret-transparent flex h-5 justify-center text-nowrap w-5 mr-0 right-[0%] md:text-white md:mr-4 before:accent-auto before:caret-transparent before:text-gray-500 before:table before:text-base before:not-italic before:normal-nums before:font-normal before:col-end-2 before:col-start-1 before:row-end-2 before:row-start-1 before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:min-h-0 before:min-w-0 before:pointer-events-auto before:text-left before:indent-[0px] before:normal-case before:text-nowrap before:visible before:border-separate before:font-sora before:md:text-white before:md:min-h-[auto] before:md:min-w-[auto] after:accent-auto after:caret-transparent after:clear-both after:text-gray-500 after:table after:text-base after:not-italic after:normal-nums after:font-normal after:col-end-2 after:col-start-1 after:row-end-2 after:row-start-1 after:tracking-[normal] after:leading-5 after:list-outside after:list-disc after:min-h-0 after:min-w-0 after:pointer-events-auto after:text-left after:indent-[0px] after:normal-case after:text-nowrap after:visible after:border-separate after:font-sora after:md:text-white after:md:min-h-[auto] after:md:min-w-[auto]">
          <img
            src={props.iconUrl}
            alt="Icon"
            className="text-gray-500 box-border caret-transparent h-5 text-nowrap w-5 md:text-white"
          />
        </div>
        <div className="text-slate-800 box-border caret-transparent min-h-0 min-w-0 text-nowrap md:text-white md:min-h-[auto] md:min-w-[auto]">
          {props.label}
        </div>
      </div>
    </div>
  );
};
