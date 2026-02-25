import { StatsCard } from "@/sections/StorySection/components/StatsCard";

export const StorySection = () => {
  return (
    <div className="items-center bg-white box-border caret-transparent flex flex-col justify-center gap-y-2.5 w-full px-6 py-20 md:px-24">
      <div className="items-center bg-sky-50 box-border caret-transparent flex flex-col justify-start max-w-[1000px] gap-y-8 w-full border border-blue-100 px-4 py-12 rounded-xl border-solid md:px-0">
        <div className="box-border caret-transparent">
          <img
            src="https://c.animaapp.com/mm0jaw792ihV1P/assets/6881ecfc2b0dcb97f6a894cd_n2b-dark_110px.png"
            alt="n2b Logo"
            className="items-center aspect-[auto_96_/_55] box-border caret-transparent flex h-16 justify-center max-w-full object-cover"
          />
        </div>
        <div className="items-center box-border caret-transparent flex flex-col justify-start max-w-[610px] gap-y-4 w-full">
          <div className="box-border caret-transparent overflow-hidden mx-2 md:mx-0">
            <h2 className="text-slate-900 text-3xl font-semibold box-border caret-transparent leading-10 text-center w-full font-sora md:text-4xl md:leading-[60px]">
              Our One Of A Kind Story
            </h2>
          </div>
          <div className="text-slate-900 text-lg box-border caret-transparent leading-7 opacity-80 text-center font-sora">
            no2bounce is a forerunner of its kind producing high delivery rate
            with no overheads.
          </div>
        </div>
        <div className="items-center box-border caret-transparent gap-x-4 flex flex-col justify-center gap-y-4 w-full md:gap-x-6 md:flex-row md:gap-y-[normal]">
          <StatsCard
            variant=""
            iconUrl="https://c.animaapp.com/mm0jaw792ihV1P/assets/66ec1e32ca2c32ee0c3215d6_Vectors-Wrapper.svg"
            iconAlt="Mail Icon"
            statValue="500M+"
            statLabel="Emails Validated"
          />
          <StatsCard
            variant=""
            iconUrl="https://c.animaapp.com/mm0jaw792ihV1P/assets/66ec1e3218de9285a22f04fd_Vectors-Wrapper.svg"
            iconAlt="Settings icon"
            statValue="17+"
            statLabel="Integrations Support"
          />
          <StatsCard
            variant=""
            iconUrl="https://c.animaapp.com/mm0jaw792ihV1P/assets/66ec1e33763ff067219a95db_Vectors-Wrapper.svg"
            iconAlt="People Icon"
            statValue="50+"
            statLabel="Regular Clients"
          />
        </div>
      </div>
    </div>
  );
};
