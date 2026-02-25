import { VideoTestimonial } from "@/sections/Testimonials/components/VideoTestimonial";
import { TestimonialContent } from "@/sections/Testimonials/components/TestimonialContent";

export const TestimonialsDesktop = () => {
  return (
    <section className="items-center box-border caret-transparent gap-x-12 flex flex-col justify-center gap-y-12 px-6 py-12 md:px-24">
      <div className="box-border caret-transparent text-center">
        <div className="box-border caret-transparent max-w-screen-md w-full mx-auto">
          <h2 className="text-blue-950 text-[28px] font-semibold box-border caret-transparent leading-[39.2px] font-sora md:text-4xl md:leading-[46.8px]">
            What Our Customers Say
          </h2>
          <div className="box-border caret-transparent min-h-3 w-full md:min-h-4"></div>
          <div className="text-slate-900 text-lg box-border caret-transparent leading-7 opacity-80 font-sora">
            Hear from some of our amazing customers who are validating faster.
          </div>
        </div>
      </div>
      <div className="box-border caret-transparent gap-x-8 grid auto-cols-[1fr] grid-cols-[1.5fr] grid-rows-[auto_auto] max-w-[1087px] gap-y-8 w-full md:grid-cols-[1.5fr_1fr] md:grid-rows-[auto]">
        <VideoTestimonial />
        <TestimonialContent />
      </div>
    </section>
  );
};
