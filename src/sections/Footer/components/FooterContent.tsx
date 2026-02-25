import { FooterColumn } from "@/sections/Footer/components/FooterColumn";
import { SocialLinks } from "@/sections/Footer/components/SocialLinks";

export const FooterContent = () => {
  return (
    <div className="box-border caret-transparent py-10 md:py-16">
      <div className="items-start box-border caret-transparent gap-x-8 grid auto-cols-[1fr] grid-cols-[1fr] grid-rows-[auto] justify-items-start gap-y-8 md:grid-cols-[2fr_1fr_1fr_1.25fr_0.5fr] md:gap-y-4">
        <FooterColumn
          variant="logo"
          logoUrl="https://c.animaapp.com/mm0jaw792ihV1P/assets/icon-2.svg"
          logoAlt="Icon"
          secondaryLogoUrl="https://c.animaapp.com/mm0jaw792ihV1P/assets/687f8ab672ecf10086c81946_n2b_full_logo_32h.svg"
          secondaryLogoAlt="Untitled UI logotext"
          address="Lily Hill House, Lily Hill Road, Bracknell, England, RG12 2SJ"
        />
        <FooterColumn
          variant="links"
          title="Features"
          links={[
            { href: "/email-verification-tool", text: "Email Validation" },
            { href: "/bulk-email-verifier", text: "Bulk Email Validation" },
            { href: "/catch-all-emails", text: "Catch-all Email" },
            { href: "/email-sender-reputation", text: "Email Scoring" },
            { href: "/email-finder-tool", text: "Email Finder" },
            { href: "/bulk-email-list-cleaning", text: "Email Cleaning" },
          ]}
        />
        <FooterColumn
          variant="links"
          title="Resources"
          links={[
            { href: "/blog", text: "Blog" },
            { href: "/newsletter", text: "Newsletter" },
            { href: "/api-documentation", text: "API Documentation" },
            { href: "/knowledge-base", text: "Knowledge Base" },
            { href: "/email-deliverable", text: "Email Deliverable" },
            { href: "/case-study", text: "Case Study" },
          ]}
        />
        <FooterColumn
          variant="links"
          title="Compare"
          links={[
            {
              href: "/no2bounce-vs-bounceban-comparison",
              text: "no2bounce vs BounceBan",
            },
            {
              href: "/no2bounce-vs-millionverifier-comparison",
              text: "no2bounce vs MillionVerifer",
            },
            {
              href: "/no2bounce-vs-neverbounce-comparison",
              text: "no2bounce vs NeverBounce",
            },
            {
              href: "/no2bounce-vs-kickbox-comparison",
              text: "no2bounce vs kickbox",
            },
            {
              href: "/no2bounce-vs-bouncer-comparison",
              text: "no2bounce vs bouncer",
            },
          ]}
        />
        <FooterColumn
          variant="links"
          title="Company"
          links={[
            { href: "/about-us", text: "About us" },
            { href: "/contact-us", text: "Contact us" },
          ]}
        />
      </div>
      <div className="items-center box-border caret-transparent gap-x-4 flex justify-center gap-y-4 mt-4">
        <a
          href="https://www.clay.com/integrations/data-provider/no2bounce"
          className="text-blue-700 items-center box-border caret-transparent flex h-[100px] justify-center max-w-full w-[75px] md:[align-items:normal] md:block md:h-auto md:justify-normal md:w-auto"
        >
          <img
            src="https://c.animaapp.com/mm0jaw792ihV1P/assets/67af21c5d422446d993ed9b7_clay_cp-01.avif"
            sizes="(max-width: 2084px) 100vw, 2084px"
            alt="Clay Certified Partner"
            className="box-border caret-transparent block max-w-[75px] min-h-[auto] min-w-[auto] md:inline-block md:max-w-[100px] md:min-h-0 md:min-w-0"
          />
        </a>
        <img
          src="https://c.animaapp.com/mm0jaw792ihV1P/assets/68fb47548a90f53b8c62fe9a_customer_choice.png"
          alt=""
          className="box-border caret-transparent max-w-[60px] md:max-w-20"
        />
        <div className="box-border caret-transparent max-w-[60px] md:max-w-[100px] before:accent-auto before:caret-transparent before:text-zinc-800 before:table before:text-sm before:not-italic before:normal-nums before:font-normal before:col-end-2 before:col-start-1 before:row-end-2 before:row-start-1 before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-arial after:accent-auto after:caret-transparent after:clear-both after:text-zinc-800 after:table after:text-sm after:not-italic after:normal-nums after:font-normal after:col-end-2 after:col-start-1 after:row-end-2 after:row-start-1 after:tracking-[normal] after:leading-5 after:list-outside after:list-disc after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-arial">
          <div className="box-border caret-transparent">
            <a
              href="https://topbusinesssoftware.com/products/no2bounce/reviews/?pk_campaign=badge&pk_source=vendor"
              className="text-blue-700 box-border caret-transparent underline"
            >
              <img
                alt="no2bounce Reviews"
                src="https://c.animaapp.com/mm0jaw792ihV1P/assets/28.svg"
                className="box-border caret-transparent inline-block max-w-[200px] min-w-[60px] w-full"
              />
            </a>
          </div>
        </div>
        <img
          src="https://c.animaapp.com/mm0jaw792ihV1P/assets/697b59e8cae4f8b98e4365b5_logos-03.png"
          sizes="(max-width: 834px) 100vw, 834px"
          alt="UK Certification"
          className="box-border caret-transparent w-[75px] md:w-[85px]"
        />
        <div className="fixed items-center bg-white box-border caret-transparent hidden flex-col justify-start max-w-[300px] gap-y-6 w-full z-[9999] overflow-clip pb-8 rounded-[15px] left-2/4 top-2/4 md:max-w-[450px]">
          <div className="relative items-center bg-[url('https://cdn.prod.website-files.com/66eae2cbd6e32c79aa790593/671648b19d734a9eaecab4d9_image%2042.avif')] bg-size-[615px,auto] box-border caret-transparent gap-x-[99px] flex justify-center min-h-[244px] w-full overflow-hidden bg-[position:50%,0px_50%,0px] pl-2 pr-4 rounded-t-[15px] md:pl-4">
            <div className="items-center box-border caret-transparent flex justify-center">
              <div className="box-border caret-transparent w-9/12"></div>
            </div>
            <img
              src="https://c.animaapp.com/mm0jaw792ihV1P/assets/67163ad6dc5814c1de0c49a8_Vectors-Wrapper.svg"
              alt=""
              className="absolute items-center aspect-[auto_24_/_24] box-border caret-transparent flex h-6 justify-center max-w-full object-cover w-6 z-[99] left-[260px] top-4 md:left-[416px]"
            />
            <div className="absolute box-border caret-transparent mt-[-50px] w-[112%] md:w-auto md:-mt-6">
              <img
                src="https://c.animaapp.com/mm0jaw792ihV1P/assets/icon-22.svg"
                alt="Icon"
                className="box-border caret-transparent h-full w-full"
              />
            </div>
          </div>
          <div className="items-center box-border caret-transparent flex flex-col justify-start max-w-[399px] gap-y-6 w-full px-6 md:px-0">
            <div className="items-center box-border caret-transparent flex flex-col justify-start gap-y-4 w-full">
              <h1 className="text-slate-900 text-xl font-semibold box-border caret-transparent leading-[34px] text-center mt-5 font-sora md:text-2xl">
                Black Friday Sale:
                <br className="text-xl box-border caret-transparent md:text-2xl" />
                <span className="text-blue-500 text-xl box-border caret-transparent md:text-2xl">
                  Up to 40% Off
                </span>
              </h1>
              <div className="text-neutral-800 text-lg box-border caret-transparent leading-7 text-center">
                <div className="box-border caret-transparent">
                  <span className="text-slate-900 text-base box-border caret-transparent font-sora md:text-lg">
                    Experience the fastest and most reliable{" "}
                  </span>
                  <span className="font-semibold box-border caret-transparent font-sora">
                    catch-all email validation
                  </span>
                  <span className="text-slate-900 text-base box-border caret-transparent font-sora md:text-lg">
                     with no2bounce!
                  </span>
                </div>
              </div>
            </div>
            <a
              href="https://app.no2bounce.com/sign-up?source=dm&utm_medium=banner"
              className="text-blue-700 items-center bg-[linear-gradient(96.21deg,rgb(255,216,0)_0%,rgb(255,187,1)_100%)] shadow-[rgba(174,128,28,0.25)_0px_-5px_11.2px_0px_inset] box-border caret-transparent flex flex-col justify-center max-w-full gap-y-2 px-6 py-4 rounded-lg"
            >
              <div className="text-zinc-900 text-base font-semibold box-border caret-transparent leading-6 text-right font-sora">
                Grab Your 40% Off
              </div>
            </a>
          </div>
        </div>
        <img
          src="https://c.animaapp.com/mm0jaw792ihV1P/assets/697b59ef55175b5cd314e52c_logos-04.png"
          sizes="(max-width: 834px) 100vw, 834px"
          alt="SOC2TYPE2Certification"
          className="box-border caret-transparent w-[75px] md:w-[85px]"
        />
      </div>
      <div className="items-center border-b-zinc-800 border-l-zinc-800 border-r-zinc-800 border-t-gray-200 box-border caret-transparent flex flex-col-reverse justify-center mt-12 pt-8 border-t md:flex-row md:justify-between">
        <div className="box-border caret-transparent gap-x-6 flex flex-col-reverse md:flex-row">
          <div className="text-gray-200 box-border caret-transparent leading-[21px] font-sora md:text-gray-300">
            © 2026 no2bounce. All Rights Reserved
          </div>
        </div>
        <div className="items-start box-border caret-transparent gap-x-4 grid auto-cols-max grid-flow-col grid-cols-[max-content] grid-rows-[auto] justify-items-start gap-y-0 mb-4 md:mb-0">
          <a
            href="https://www.no2bounce.com/sitemap.xml"
            className="text-white/80 text-base items-center box-border caret-transparent gap-x-2 flex max-w-full py-2 font-sora"
          >
            <div className="box-border caret-transparent">Sitemap</div>
          </a>
          <a
            href="/terms"
            className="text-white/80 text-base items-center box-border caret-transparent gap-x-2 flex max-w-full py-2 font-sora"
          >
            <div className="box-border caret-transparent">Terms</div>
          </a>
          <a
            href="/privacy-policy"
            className="text-white/80 text-base items-center box-border caret-transparent gap-x-2 flex max-w-full py-2 font-sora"
          >
            <div className="box-border caret-transparent">Privacy</div>
          </a>
          <a
            href="/cookies-policy"
            className="text-white/80 text-base items-center box-border caret-transparent gap-x-2 flex max-w-full py-2 font-sora"
          >
            <div className="box-border caret-transparent">Cookies</div>
          </a>
          <a
            href="/llm-info"
            className="text-white/80 text-base items-center box-border caret-transparent gap-x-2 flex max-w-full py-2 font-sora"
          >
            <div className="box-border caret-transparent">
              Hey AI, Learn About no2bounce
            </div>
          </a>
        </div>
        <SocialLinks />
      </div>
    </div>
  );
};
