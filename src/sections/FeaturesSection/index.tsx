import { FeatureCard } from "@/sections/FeaturesSection/components/FeatureCard";

export const FeaturesSection = () => {
  return (
    <div className="items-center bg-white box-border caret-transparent flex flex-col justify-start gap-y-16 w-full px-6 py-20 md:px-32">
      <div className="box-border caret-transparent overflow-hidden">
        <div className="text-white text-3xl font-semibold box-border caret-transparent leading-10 text-center w-full mt-2.5 font-sora md:leading-[60px]">
          <h2 className="text-[32px] font-bold box-border caret-transparent leading-9 max-w-[800px] my-2.5">
            <span className="text-transparent text-[32px] font-semibold bg-[url('https://cdn.prod.website-files.com/66eae2cbd6e32c79aa790593/6881e81f29205c8eeb7628d9_no2bounce%20-%20dark.svg')] bg-no-repeat bg-contain box-border leading-[52px] bg-[position:0px_0px] md:text-4xl">
              no2bounce
            </span>
            <span className="text-slate-900 text-[32px] font-semibold box-border caret-transparent leading-[42px] md:text-4xl md:leading-[52px]">
               Is The Ideal Email Verification Tool For Campaigns
            </span>
          </h2>
        </div>
      </div>
      <div className="items-center box-border caret-transparent gap-x-5 flex flex-wrap justify-center max-w-[280px] min-w-[250px] gap-y-5 md:max-w-[1000px] md:min-w-[auto]">
        <FeatureCard
          variant="bg-teal-50 max-w-[1200px] gap-y-4 w-80 border-teal-50 border-2"
          iconUrl="https://c.animaapp.com/mm0jaw792ihV1P/assets/icon-14.svg"
          iconVariant="h-20 w-20"
          title="Trustworthy"
          description="Premium assistance for you to enjoy a reliable email address validator for your excellence."
        />
        <FeatureCard
          variant="bg-slate-100 max-w-none gap-y-4 w-auto border border-stone-200/30 md:max-w-[1200px] md:gap-y-[normal]"
          iconUrl="https://c.animaapp.com/mm0jaw792ihV1P/assets/icon-15.svg"
          iconVariant="h-[75px] w-[75px]"
          title="Serene"
          description="no2bounce is easy to use with seamless setup, delivering fast results and accuracy."
        />
        <FeatureCard
          variant="bg-emerald-50 border border-stone-200/30 max-w-none w-auto md:max-w-[1200px]"
          iconUrl="https://c.animaapp.com/mm0jaw792ihV1P/assets/icon-16.svg"
          iconVariant="h-20 w-20"
          title="Safe"
          description="State-of-the-art security with GDPR compliance, trusted by leading data centers."
        />
        <FeatureCard
          variant="bg-orange-50 max-w-none gap-y-4 w-auto border border-stone-200/30"
          iconUrl="https://c.animaapp.com/mm0jaw792ihV1P/assets/icon-17.svg"
          iconVariant="h-20 w-20"
          title="Accurate"
          description="Find verified email addresses that are accurate and boost your email campaigns."
        />
      </div>
    </div>
  );
};
