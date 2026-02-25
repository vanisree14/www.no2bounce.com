import { TestimonialCarousel } from "@/sections/Testimonials/components/TestimonialCarousel";

export const TestimonialsMobile = () => {
  return (
    <section className="box-border caret-transparent block md:hidden">
      <div className="box-border caret-transparent px-6 md:px-12">
        <div className="box-border caret-transparent max-w-screen-xl w-full mx-auto">
          <div className="box-border caret-transparent py-16 md:py-28">
            <div className="box-border caret-transparent text-center">
              <div className="box-border caret-transparent max-w-screen-md w-full mx-auto">
                <h2 className="text-blue-950 text-[28px] font-semibold box-border caret-transparent leading-[39.2px] font-sora md:text-4xl md:leading-[46.8px]">
                  What Our Customers Say
                </h2>
                <div className="box-border caret-transparent min-h-3 w-full md:min-h-4"></div>
                <div className="text-slate-900 text-lg box-border caret-transparent leading-7 opacity-80 font-sora">
                  Hear from some of our amazing customers who are validating
                  faster.
                </div>
              </div>
            </div>
            <TestimonialCarousel />
          </div>
        </div>
      </div>
    </section>
  );
};
