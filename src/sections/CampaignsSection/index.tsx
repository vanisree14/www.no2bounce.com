import { CampaignCard } from "@/sections/CampaignsSection/components/CampaignCard";

export const CampaignsSection = () => {
  return (
    <div className="items-center bg-white box-border caret-transparent flex flex-col justify-center gap-y-8 w-full px-6 py-20 md:px-32">
      <div className="box-border caret-transparent overflow-hidden mx-2 md:mx-0">
        <h2 className="text-slate-900 text-[32px] font-semibold box-border caret-transparent leading-[48px] max-w-screen-xl text-center w-full font-sora md:text-4xl md:leading-[60px]">
          Get Ahead With Your Campaigns
        </h2>
      </div>
      <div className="items-start box-border caret-transparent gap-x-8 flex flex-wrap justify-center max-w-none gap-y-16 w-full md:max-w-screen-lg">
        <CampaignCard
          imageUrl="https://c.animaapp.com/mm0jaw792ihV1P/assets/66ed3654ef6e0e24e14da220_bounce-analysis-1.avif"
          imageAlt="Email Bounce Analysis"
          imageVariant="aspect-[auto_268_/_287] h-[287px] w-[268px]"
          title="Bounce Analysis"
          description="no2bounce email list cleaning software instantly tests your data and reduces email bounces, ensuring higher deliverability."
          containerVariant="gap-x-2.5 min-w-[280px] w-[280px] md:min-w-[300px] md:w-full"
        />
        <CampaignCard
          imageUrl="https://c.animaapp.com/mm0jaw792ihV1P/assets/66ed36550a3c350d07c34fc3_image-21.avif"
          imageAlt="Free Credits"
          imageVariant="aspect-[auto_291_/_230] h-[230px] w-[291px] md:object-cover"
          title="Free Credits"
          description="Kickstart your email validation process with free credits from no2bounce the best catch-all email verification tool for your business."
          containerVariant="flex flex-col grow max-w-[1000px] min-w-[280px] gap-y-2.5 w-full md:min-w-[300px]"
        />
        <CampaignCard
          imageUrl="https://c.animaapp.com/mm0jaw792ihV1P/assets/66ed3656157b4b2122df4482_image-22.avif"
          imageAlt="No2Bounce Live Chat"
          imageVariant="aspect-[auto_281_/_290] h-[290px] w-[281px]"
          title="Customer Support"
          description="no2bounce email sending reputation checker prides itself with a 24x7 customer service, making your job seamless."
          containerVariant="gap-x-2.5 w-[280px] md:w-full"
        />
      </div>
    </div>
  );
};
