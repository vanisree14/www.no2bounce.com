import { FeatureRow } from "@/sections/AIVerificationSection/components/FeatureRow";

export const AIVerificationSection = () => {
  return (
    <div className="items-center bg-white box-border caret-transparent flex flex-col justify-start gap-y-[37px] w-full px-6 py-20 md:px-32">
      <div className="box-border caret-transparent overflow-hidden mx-2 md:mx-0">
        <h2 className="text-slate-900 text-[32px] font-semibold box-border caret-transparent leading-[42px] text-center w-full font-sora md:text-4xl md:leading-[60px]">
          State Of The Art AI Verification
        </h2>
      </div>
      <div className="items-center box-border caret-transparent gap-x-8 flex grow flex-wrap justify-center max-w-[1003px] min-w-[250px] gap-y-8 w-full border-gray-200 px-4 py-6 rounded-xl border-2 border-solid md:p-8">
        <FeatureRow
          title="Boost Your Email Campaigns"
          description="Empower your email marketing campaigns with our state-of-the-art automated bulk email verification tool and rectify risky email validation."
          buttonText="Try now for free"
          buttonUrl="https://app.no2bounce.com/sign-up"
          buttonIconSrc="https://c.animaapp.com/mm0jaw792ihV1P/assets/icon-18.svg"
          buttonIconAlt="Icon"
          layout="no-image"
        />
        <div className="items-center bg-sky-400/10 box-border caret-transparent flex flex-col h-[167px] justify-center min-w-[200px] gap-y-2.5 w-full overflow-clip px-0 rounded-xl md:justify-end md:min-w-[350px] md:w-auto md:overflow-visible md:px-[35px]">
          <img
            src="https://c.animaapp.com/mm0jaw792ihV1P/assets/66ec06756ba4177ae7d4b8d3_img-campaign-card.avif"
            alt="Email Campaign Score"
            className="aspect-[auto_288_/_143] box-border caret-transparent max-w-[90%] object-contain w-72 md:max-w-full"
          />
        </div>
      </div>
      <FeatureRow
        title="Verify Your Email Reputation Confidently"
        description="Check your email sending reputation with our reliable catch-all email verification tool."
        buttonText="Try now for free"
        buttonUrl="https://app.no2bounce.com/sign-up"
        buttonIconSrc="https://c.animaapp.com/mm0jaw792ihV1P/assets/icon-18.svg"
        buttonIconAlt="Icon"
        layout="image-left"
        imageSrc="https://c.animaapp.com/mm0jaw792ihV1P/assets/66ec0b8fb5d880cfef61e4ca_reputation-card.avif"
        imageAlt="Email Reputation Score"
        imageVariant="aspect-[auto_230_/_152] w-[230px]"
      />
      <FeatureRow
        title="Effortless Email Verification"
        description="no2bounce offers easy email validation service and list cleaning, ensuring a clean database to reach ideal prospects effortlessly."
        buttonText="Try now for free"
        buttonUrl="https://app.no2bounce.com/sign-up"
        buttonIconSrc="https://c.animaapp.com/mm0jaw792ihV1P/assets/icon-18.svg"
        buttonIconAlt="Icon"
        layout="image-left"
        imageSrc="https://c.animaapp.com/mm0jaw792ihV1P/assets/66ec29de4a7cc3807cb69707_validation-card.avif"
        imageAlt="Email Validation Results"
        imageVariant="aspect-[auto_331_/_135] w-[331px]"
      />
    </div>
  );
};
