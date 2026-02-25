import { Hero } from "@/sections/Hero";
import { TrustedBySection } from "@/sections/TrustedBySection";
import { FeaturesSection } from "@/sections/FeaturesSection";
import { AIVerificationSection } from "@/sections/AIVerificationSection";
import { CampaignsSection } from "@/sections/CampaignsSection";
import { TestimonialsDesktop } from "@/sections/Testimonials/TestimonialsDesktop";
import { TestimonialsMobile } from "@/sections/Testimonials/TestimonialsMobile";
import { TestimonialsSlider } from "@/sections/Testimonials/TestimonialsSlider";
import { StorySection } from "@/sections/StorySection";
import { PromoButton } from "@/components/PromoButton";
import { CTASection } from "@/sections/CTASection";

export const Home = () => {
  return (
    <>
      <Hero />
      <TrustedBySection />
      <FeaturesSection />
      <AIVerificationSection />
      <CampaignsSection />
      <TestimonialsDesktop />
      <TestimonialsMobile />
      <TestimonialsSlider />
      <StorySection />
      <PromoButton />
      <CTASection />
      <div className="items-center bg-sky-50 box-border caret-transparent gap-x-4 flex flex-col justify-center gap-y-4 w-full border border-blue-100 px-6 py-[22px] border-solid md:gap-x-20 md:flex-row md:gap-y-[normal] md:px-0">
        <div className="items-center box-border caret-transparent gap-x-2.5 flex justify-start max-w-[220px] w-[220px] md:justify-center md:w-auto">
          <img
            src="https://c.animaapp.com/mm0jaw792ihV1P/assets/66ec156a55a597bde3735ece_Vectors-Wrapper.svg"
            alt=""
            className="items-center aspect-[auto_36_/_36] box-border caret-transparent flex h-9 justify-center max-w-full object-cover w-9"
          />
          <div className="text-cyan-800 text-base box-border caret-transparent leading-6 opacity-80 font-sora md:text-lg">
            Trustworthy
          </div>
        </div>
        <div className="items-center box-border caret-transparent gap-x-2.5 flex justify-start max-w-[220px] w-[220px] md:justify-center md:w-auto">
          <img
            src="https://c.animaapp.com/mm0jaw792ihV1P/assets/66ec156bb9e66af1f1690717_Vectors-Wrapper.svg"
            alt=""
            className="items-center aspect-[auto_36_/_36] box-border caret-transparent flex h-9 justify-center max-w-full object-cover w-9"
          />
          <div className="text-cyan-800 text-base box-border caret-transparent leading-6 opacity-80 font-sora md:text-lg">
            Accurate
          </div>
        </div>
        <div className="items-center box-border caret-transparent gap-x-2.5 flex justify-start max-w-[220px] w-[220px] md:justify-center md:w-auto">
          <img
            src="https://c.animaapp.com/mm0jaw792ihV1P/assets/66ec156b5021cd32b5af7ee9_Vectors-Wrapper.svg"
            alt=""
            className="items-center aspect-[auto_36_/_36] box-border caret-transparent flex h-9 justify-center max-w-full object-cover w-9"
          />
          <div className="text-cyan-800 text-base box-border caret-transparent leading-6 opacity-80 font-sora md:text-lg">
            500M+ Validations
          </div>
        </div>
        <div className="items-center box-border caret-transparent gap-x-2.5 flex justify-start max-w-[220px] w-[220px] md:justify-center md:w-auto">
          <img
            src="https://c.animaapp.com/mm0jaw792ihV1P/assets/66ec156c0ba7e7f4af460895_Vectors-Wrapper.svg"
            alt=""
            className="items-center aspect-[auto_34_/_34] box-border caret-transparent flex h-[34px] justify-center max-w-full object-cover w-[34px]"
          />
          <div className="text-cyan-800 text-base box-border caret-transparent leading-6 opacity-80 font-sora md:text-lg">
            Handy UI
          </div>
        </div>
      </div>
    </>
  );
};
