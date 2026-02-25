export const EmailForm = () => {
  return (
    <div className="box-border caret-transparent max-w-[480px] text-left mt-8 mx-auto md:ml-0 md:mt-10">
      <form
        name="email-form"
        aria-label="Email Form"
        className="box-border caret-transparent"
      >
        <div className="box-border caret-transparent gap-x-4 grid flex-col auto-cols-[1fr] grid-cols-[1fr] grid-rows-[auto] gap-y-3 mb-12 md:flex-row md:grid-cols-[1fr_max-content] md:gap-y-4 md:mb-1.5">
          <input
            name="email-3"
            placeholder="Enter an email to verify"
            type="email"
            className="text-gray-900 text-base shadow-[rgba(16,24,40,0.05)_0px_1px_2px_0px] box-border caret-transparent block leading-6 min-h-11 text-start align-middle w-auto border border-gray-300 px-3.5 py-2 rounded-lg border-solid font-system_ui md:w-[450px]"
          />
          <input
            type="submit"
            value="Verify for free"
            className="text-slate-900 text-base font-semibold items-center bg-yellow-400 shadow-[rgba(16,24,40,0.05)_0px_1px_2px_0px] box-border caret-transparent gap-x-2 flex justify-center leading-6 text-center text-nowrap border border-yellow-400 px-[18px] py-2.5 rounded-lg border-solid font-system_ui"
          />
        </div>
      </form>
      <div
        role="region"
        aria-label="Email Form success"
        className="bg-zinc-300 box-border caret-transparent hidden text-center p-5"
      >
        <div className="box-border caret-transparent">
          Thank you! Your submission has been received!
        </div>
      </div>
      <div
        role="region"
        aria-label="Email Form failure"
        className="bg-red-100 box-border caret-transparent hidden mt-2.5 p-2.5"
      >
        <div className="box-border caret-transparent">
          Oops! Something went wrong while submitting the form.
        </div>
      </div>
    </div>
  );
};
