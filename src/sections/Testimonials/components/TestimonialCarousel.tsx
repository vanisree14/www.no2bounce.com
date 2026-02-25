import { TestimonialSlide } from "@/sections/Testimonials/components/TestimonialSlide";

export const TestimonialCarousel = () => {
  return (
    <div
      role="region"
      aria-label="carousel"
      className="relative box-border caret-transparent clear-both text-center overflow-hidden mt-12 pb-12 md:mt-16 md:pb-24"
    >
      <div className="relative box-border caret-transparent h-full text-nowrap w-full z-[1] mb-4 inset-x-0 md:w-6/12 md:mb-0">
        <TestimonialSlide
          ariaLabel="1 of 5"
          slideClassName="translate-x-[-734px]"
          starIconUrl="https://c.animaapp.com/mm0jaw792ihV1P/assets/icon-20.svg"
          quote='"Reliable, fast, and user-friendly email verifier—great value with solid catch-all detection."'
          clientImageUrl="https://c.animaapp.com/mm0jaw792ihV1P/assets/687deeb90bc4b06803d71cbf_Client3.png"
          clientImageAlt="trustpilot testimonial client"
          clientName="Dennis Pierri"
        />
        <TestimonialSlide
          ariaLabel="2 of 5"
          slideClassName="translate-x-[-1101px]"
          starIconUrl="https://c.animaapp.com/mm0jaw792ihV1P/assets/icon-20.svg"
          quote='"Switched to No2Bounce from others—saved time and money with this all-in-one email verifier!."'
          clientImageUrl="https://c.animaapp.com/mm0jaw792ihV1P/assets/687deeb91a480a05a3369716_Client4.png"
          clientImageAlt="trustpilot testimonial client"
          clientName="Kenny Saad"
        />
        <TestimonialSlide
          ariaLabel="3 of 5"
          slideClassName="translate-x-[-1468px]"
          starIconUrl="https://c.animaapp.com/mm0jaw792ihV1P/assets/icon-20.svg"
          quote='"No2Bounce tackles catch-all emails with real sends—great for reducing bounces and boosting delivery."'
          clientImageUrl="https://c.animaapp.com/mm0jaw792ihV1P/assets/687deeb9811fb02e498d49a7_Client5.png"
          clientImageAlt="trustpilot testimonial client"
          clientName="Ing. Alessandro Baricco"
        />
        <TestimonialSlide
          ariaLabel="4 of 5"
          starIconUrl="https://c.animaapp.com/mm0jaw792ihV1P/assets/icon-20.svg"
          quote='"Great website for validating email IDs—simple, fast, and effective!"'
          clientImageUrl="https://c.animaapp.com/mm0jaw792ihV1P/assets/687deeb93c077b7af449a21e_Client2.png"
          clientImageAlt="trustpilot testimonial client avatar"
          clientName="Roy Walters"
        />
        <TestimonialSlide
          ariaLabel="5 of 5"
          slideClassName="translate-x-[-1835px]"
          starIconUrl="https://c.animaapp.com/mm0jaw792ihV1P/assets/icon-20.svg"
          quote='"Accurate email validation, easy to use, and helps reduce bounces—solid tool for deliverability."'
          clientImageUrl="https://c.animaapp.com/mm0jaw792ihV1P/assets/687deeb9637fa443636a3ed4_client1.png"
          clientImageAlt="trustpilot testimonial client avatar"
          clientName="Patricio Dussel"
        />
      </div>
      <div className="absolute text-stone-900 text-[8px] box-border caret-transparent h-7 w-full z-[2] m-auto pt-2.5 left-[0%] bottom-[0%]">
        <div
          aria-label="Show slide 1 of 5"
          role="button"
          className="relative bg-gray-100 box-border caret-transparent inline-block h-2.5 w-2.5 mb-1 mx-1.5 rounded-[100%]"
        ></div>
        <div
          aria-label="Show slide 2 of 5"
          role="button"
          className="relative bg-sky-500 box-border caret-transparent inline-block h-2.5 w-2.5 mb-1 mx-1.5 rounded-[100%] md:bg-gray-100"
        ></div>
        <div
          aria-label="Show slide 3 of 5"
          role="button"
          className="relative bg-gray-100 box-border caret-transparent inline-block h-2.5 w-2.5 mb-1 mx-1.5 rounded-[100%]"
        ></div>
        <div
          aria-label="Show slide 4 of 5"
          role="button"
          className="relative bg-gray-100 box-border caret-transparent inline-block h-2.5 w-2.5 mb-1 mx-1.5 rounded-[100%] md:bg-sky-500"
        ></div>
        <div
          aria-label="Show slide 5 of 5"
          role="button"
          className="relative bg-gray-100 box-border caret-transparent inline-block h-2.5 w-2.5 mb-1 mx-1.5 rounded-[100%]"
        ></div>
      </div>
      <div className="box-border caret-transparent before:accent-auto before:caret-transparent before:text-zinc-800 before:table before:text-sm before:not-italic before:normal-nums before:font-normal before:col-end-2 before:col-start-1 before:row-end-2 before:row-start-1 before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-arial after:accent-auto after:caret-transparent after:clear-both after:text-zinc-800 after:table after:text-sm after:not-italic after:normal-nums after:font-normal after:col-end-2 after:col-start-1 after:row-end-2 after:row-start-1 after:tracking-[normal] after:leading-5 after:list-outside after:list-disc after:pointer-events-auto after:text-center after:indent-[0px] after:normal-case after:visible after:border-separate after:font-arial"></div>
    </div>
  );
};
