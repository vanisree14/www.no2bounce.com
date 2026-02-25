import { Link } from "react-router-dom";

export const NavbarLogo = () => {
  return (
    <Link
      to="/"
      aria-label="home"
      className="relative box-border caret-transparent block float-left"
    >
      <div className="items-center box-border caret-transparent flex h-8 justify-center">
        <div className="box-border caret-transparent mb-0 md:mb-2 before:accent-auto before:caret-transparent before:text-zinc-800 before:table before:text-sm before:not-italic before:normal-nums before:font-normal before:col-end-2 before:col-start-1 before:row-end-2 before:row-start-1 before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-arial after:accent-auto after:caret-transparent after:clear-both after:text-zinc-800 after:table after:text-sm after:not-italic after:normal-nums after:font-normal after:col-end-2 after:col-start-1 after:row-end-2 after:row-start-1 after:tracking-[normal] after:leading-5 after:list-outside after:list-disc after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-arial">
          <img
            src="https://c.animaapp.com/mm0jaw792ihV1P/assets/icon-2.svg"
            alt="Icon"
            className="box-border caret-transparent h-[27px] w-[148px]"
          />
        </div>
        <img
          src="https://c.animaapp.com/mm0jaw792ihV1P/assets/687f8ab672ecf10086c81946_n2b_full_logo_32h.svg"
          alt=""
          className="box-border caret-transparent hidden max-w-full mb-2.5"
        />
      </div>
    </Link>
  );
};
