import Image from "next/image";
import NetworkHero from "./components/NetworkHero";
import Link from "next/link";
import GridEffectBackground from "./components/GridEffectBackground";
import { number } from "motion";
import { div } from "motion/react-client";
import CommunitySection from "./components/CommunitySection";

const menu = [
  {
    id: 1,
    name: "Bookstore",
    number: 500,
    content: "Over 500 unique books available for sell and library use",
  },
  {
    id: 2,
    name: "Positive feedbacks",
    number: 30,
    content: "Over 20 positive feedbacks from students and parents ",
  },
  {
    id: 3,
    name: "Digital Course",
    number: 15,
    content: "We teach graphics, photography and productivity tools and",
  },
  {
    id: 4,
    name: "Satisfied customers",
    number: 500,
    content: "Over 500 students reach via our local store and socials ",
  },
];
export default function Home() {
  return (
    <div className="relative overflow-hidden">
      <NetworkHero />

      <h2 className="text-center text-3xl lg:text-4xl font-bold pt-8 md:pt-10">
        Why Us{" "}
      </h2>
      <section className="grid grid-cols-2 relative mx-auto max-w-3xl justify-center items-center gap-5 py-8 px-2 ">
        <div className="absolute -top-6 -right-20 rounded-full w-45 h-45 bg-[#8da9d6]/20"></div>

        {menu.map((item) => (
          <div
            key={item.id}
            className="relative w-full border h-45 border-[#ff8a00]/60 shadow-2xl rounded-2xl p-5"
          >
            <aside className="absolute font-semibold top-2 left-2 rounded-md text-[#8da9d6]  ">
              {" "}
              {item.name}
            </aside>
            <h3 className=" text-[#ff8a00] text-2xl font-bold pt-4">
              {item.number}+
            </h3>
            <p className=" text py-2 supportedtext ">{item.content}</p>
          </div>
        ))}
      </section>
      <GridEffectBackground />
      <CommunitySection />
      {/* work on here */}

      <section className="mx-auto text-center my-10 px-8 md:px-16 lg:px-20  text-[#061b4b]">
        <h2 className="text-3xl md:text-4xl max-w-2xl font-bold mb-8">
          {" "}
          Our concern - your <span className="text-[#ff8a00]">academic </span>
          journey
        </h2>
        <article className="max-w-3xl mx-auto text-left">
          inspired hub exist to help you find scholarship for international
          students, international students funding opportunities, eligibility
          criteria, and application process. We are committed to providing you
          with full scholarships to study abroad and get fundings. .
        </article>

        {/* cards */}
        <div
          aria-label="services we render"
          className="flex max-w-5xl mx-auto flex-col my-10 md:flex-row justify-center items-stretch gap-6"
        >
          {/* Card 1 */}
          <div className="group bg-white border border-[#E5EAF4] shadow-lg hover:shadow-xl rounded-xl p-3 w-full max-w-[280px] min-h-[340px] overflow-hidden mx-auto transition-all duration-300 hover:-translate-y-1">
            <div className="w-full h-36 rounded-lg overflow-hidden relative">
              <Image
                src="/pgd.jpg"
                fill
                priority
                alt="A student offered scholarship"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            <div className="px-2 pt-5 pb-3 text-left">
              <span className="block w-9 h-1 bg-[#FF8A00] rounded-full mb-3" />
              <h3 className="text-lg text-[#061D50] font-bold mb-2">
                Finding Right materials
              </h3>
              <p className="text-sm text-[#53627D] leading-relaxed mb-5">
                We research, find and provide support to students seeking right
                materials and counselling.
              </p>

              <Link
                href="/about/#services"
                className="inline-block text-sm font-semibold text-[#0645D9] underline underline-offset-4 decoration-1 hover:text-[#FF8A00] transition-colors"
              >
                Learn more →
              </Link>
            </div>
          </div>

          {/* Card 2 */}
          <div className="group mb-8 bg-[#061D50] border border-[#061D50] shadow-lg hover:shadow-xl rounded-xl p-3 w-full max-w-[280px] min-h-[340px] overflow-hidden mx-auto transition-all duration-300 hover:-translate-y-1">
            <div className="w-full h-36 rounded-lg overflow-hidden relative">
              <Image
                src="/masters.jpg"
                fill
                priority
                alt="International student studying"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            <div className="px-2 pt-5 pb-3 text-left">
              <span className="block w-9 h-1 bg-[#FF8A00] rounded-full mb-3" />
              <h3 className="text-lg text-white font-bold mb-2">
                International study guidance
              </h3>
              <p className="text-sm text-white/75 leading-relaxed mb-5">
                Get guidance on scholarships, admission requirements,
                applications and study guide.
              </p>

              <Link
                href="/about/#services"
                className="inline-block text-sm font-semibold text-white underline underline-offset-4 decoration-1 hover:text-[#FF8A00] transition-colors"
              >
                Learn more →
              </Link>
            </div>
          </div>

          {/* Card 3 */}
          <div className="group bg-[#F0F4FF] border border-[#DCE5FA] shadow-lg hover:shadow-xl rounded-xl p-3 w-full max-w-[280px] min-h-[340px] overflow-hidden mx-auto transition-all duration-300 hover:-translate-y-1">
            <div className="w-full h-36 rounded-lg overflow-hidden relative">
              <Image
                src="/phd.jpg"
                fill
                priority
                alt="Student receiving educational support"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            <div className="px-2 pt-5 pb-3 text-left">
              <span className="block w-9 h-1 bg-[#FF8A00] rounded-full mb-3" />
              <h3 className="text-lg text-[#061D50] font-bold mb-2">
                Application support
              </h3>
              <p className="text-sm text-[#53627D] leading-relaxed mb-5">
                We help you understand eligibility criteria and navigate the
                application process.
              </p>

              <Link
                href="/about"
                className="inline-block text-sm font-semibold text-[rgb(6,69,217)] underline underline-offset-4 decoration-1 hover:text-[#FF8A00] transition-colors"
              >
                Learn more →
              </Link>
            </div>
          </div>
        </div>

        <Link
          href="/services"
          className="accent px-3 py-2  rounded-lg text-white font-bold"
        >
          View all services
        </Link>
      </section>
    </div>
  );
}
