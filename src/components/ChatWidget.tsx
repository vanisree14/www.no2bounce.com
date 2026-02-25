export const ChatWidget = () => {
  return (
    <div className="relative box-border caret-transparent z-[2147483647]">
      <div className="fixed text-[15px] items-center bg-sky-600 box-border caret-transparent flex h-[55px] justify-center w-[55px] p-[3px] rounded-[100%] scale-[0.8] right-2.5 bottom-2.5 md:transform-none">
        <span className="box-border caret-transparent block scale-[0.8] md:transform-none"></span>
        <span
          aria-label="Chat Widget"
          role="button"
          className="absolute text-white text-[25px] items-center box-border caret-transparent flex h-full justify-center w-full left-0 top-0 before:accent-auto before:caret-transparent before:text-white before:block before:text-[25px] before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-[25px] before:list-outside before:list-disc before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-siq"
        ></span>
      </div>
    </div>
  );
};
