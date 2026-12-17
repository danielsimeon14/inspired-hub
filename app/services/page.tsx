import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Camera,
  CheckCircle2,
  GraduationCap,
  Laptop,
  Library,
  Monitor,
  Palette,
  Printer,
  Sparkles,
  Users,
  Wifi,
  Brain,
  BriefcaseBusiness,
} from "lucide-react";

export const metadata = {
  title:
    "Our Services | Inspired Hub – Education, Digital Skills & Creative Services",
  description:
    "Explore Inspired Hub services in Aba, Nigeria: digital productivity training, multimedia skills, educational books, ICT services, printing, creative design, photography and student mentorship.",
  keywords: [
    "Inspired Hub",
    "digital skills training in Aba",
    "computer training in Aba",
    "Microsoft Office training",
    "graphic design training",
    "photography training",
    "educational bookstore in Aba",
    "printing services in Aba",
    "student mentorship in Aba",
    "ICT services in Aba",
    "scholarship awareness",
  ],
  openGraph: {
    title: "Inspired Hub | Our Services",
    description:
      "Education, digital skills, creative training and student empowerment in Aba, Nigeria.",
    type: "website",
  },
};

const services = [
  {
    number: "01",
    label: "FLAGSHIP PROGRAMME",
    title: "Learning Productivity Skills",
    subtitle: "Building the digital foundation every student needs.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
    description:
      "Build essential digital productivity skills through practical training in Microsoft Office, Google Workspace, internet research, professional communication and digital literacy.",
    alt: "Students learning computer and digital productivity skills",
    icon: Laptop,
    points: [
      "Microsoft Word, Excel and PowerPoint training",
      "Google Docs, Sheets and cloud productivity",
      "Internet research and information literacy",
      "Professional email and digital communication",
      "File management and computer fundamentals",
      "Online learning platforms and digital safety",
    ],
    outcome:
      "Students develop practical digital skills for school, further education and the modern workplace.",
  },
  {
    number: "02",
    label: "VOCATIONAL SKILLS PROGRAMME",
    title: "Multimedia & Creative Skills",
    subtitle: "Turning creativity into practical, marketable skills.",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d",
    description:
      "Develop practical creative skills in graphic design, photography, photo editing, content creation, digital storytelling and responsible AI use.",
    alt: "Young creatives learning graphic design and digital media",
    icon: Palette,
    points: [
      "Digital graphics design and visual communication",
      "Logo design, branding and promotional materials",
      "Photography and photo editing",
      "Content creation and digital storytelling",
      "AI literacy and responsible AI tool usage",
      "Digital marketing, social media and basic advertising",
    ],
    outcome:
      "Students build creative portfolios, develop marketable skills and gain exposure to digital entrepreneurship.",
  },
  {
    number: "03",
    label: "BOOKS & EDUCATIONAL RESOURCES",
    title: "Bookstore & Educational Supplies",
    subtitle: "Making learning materials accessible and affordable.",
    image: "/study-group-learning-library.jpg",
    description:
      "Access educational textbooks, exercise books, past questions, stationery and personal development resources to support academic success.",
    alt: "Educational textbooks, notebooks and stationery in a bookstore",
    icon: BookOpen,
    points: [
      "Secondary school and academic textbooks",
      "Exercise books and writing materials",
      "Past questions and examination resources",
      "Educational and personal development books",
      "Affordable textbook leasing options",
      "School and office stationery supplies",
    ],
    outcome:
      "Students and families can access essential educational materials without unnecessary financial pressure.",
  },
  {
    number: "04",
    label: "ICT & DIGITAL ACCESS",
    title: "ICT Station & Digital Services",
    subtitle: "Practical access to computers, internet and digital services.",
    image: "/young-students.jpg",
    description:
      "Get access to computer and internet facilities, typing, document formatting, printing, scanning, photocopying and digital learning resources.",
    alt: "Computer workstation in an information technology learning centre",
    icon: Monitor,
    points: [
      "Computer and internet access",
      "Academic research and online information access",
      "Document typing and formatting",
      "Printing, scanning and photocopying",
      "Digital document preparation",
      "Access to online learning resources",
    ],
    outcome:
      "Individuals gain convenient access to technology and essential digital services for education and everyday tasks.",
  },
  {
    number: "05",
    label: "PROFESSIONAL CREATIVE SERVICES",
    title: "Multimedia Agency Services",
    subtitle: "Creative solutions for businesses and organisations.",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72",
    description:
      "Get professional creative support for graphic design, branding, photography, photo editing and digital content production.",
    alt: "Professional creative design and photography workstation",
    icon: Camera,
    points: [
      "Professional graphic design and branding",
      "Business logos and promotional materials",
      "Product and event photography",
      "Photo editing and image enhancement",
      "Social media graphics and content creation",
      "Digital promotional and communication materials",
    ],
    outcome:
      "Businesses and organisations receive creative materials that strengthen their visual identity and communication.",
  },
];

const communityPrograms = [
  {
    title: "Free Mini Library",
    description:
      "Access reference books and educational materials for reading, personal development and academic research.",
    icon: Library,
  },
  {
    title: "Free Wi-Fi Access",
    description:
      "Internet access during designated hours to support academic research, e-learning and digital discovery.",
    icon: Wifi,
  },
  {
    title: "Student Mentorship & Coaching",
    description:
      "After-school mentorship that supports academic performance, personal development and informed career choices.",
    icon: GraduationCap,
  },
  {
    title: "Guidance & Counselling",
    description:
      "Educational guidance to help students explore course choices, university pathways and future opportunities.",
    icon: Users,
  },
  {
    title: "Scholarship Awareness",
    description:
      "Information sessions introducing students to local and international scholarships and educational opportunities.",
    icon: Sparkles,
  },
  {
    title: "Student Entrepreneurship",
    description:
      "A platform for young people to develop business ideas, build confidence and present their entrepreneurial concepts.",
    icon: BriefcaseBusiness,
  },
  {
    title: "IQ Fun Games & Learning",
    description:
      "Engaging brain-stimulating activities that encourage critical thinking, problem-solving and enjoyable learning.",
    icon: Brain,
  },
];

const reasons = [
  {
    title: "Education First",
    text: "We put student learning, academic development and access to educational resources at the centre of our work.",
  },
  {
    title: "Practical Skills",
    text: "We focus on hands-on digital and creative skills that students can apply in real academic and professional situations.",
  },
  {
    title: "Accessible Opportunities",
    text: "We work to make educational resources, technology and mentorship more accessible to underserved learners.",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Fixed decorative rings */}
      <div className="pointer-events-none fixed z-30 top-[-140px] right-[-180px] w-[420px] h-[420px] rounded-full border-[35px] border-[#0845c5]/10">
        <div className="absolute inset-[30px] rounded-full border-[25px] border-[#ff8a00]/10" />
        <div className="absolute inset-[85px] rounded-full border-[20px] border-[#6b91e8]/10" />
      </div>

      <main className="relative bg-white text-[#061b4b]">
        {/* HERO */}
        <section className="relative bg-[#061b4b] text-white px-5 md:px-10 py-20 md:py-28">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <span className="text-[#ff8a00] text-sm font-bold tracking-[0.2em] uppercase">
                WHAT WE DO
              </span>

              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold leading-[1.08] mt-6">
                Equipping Minds.
                <span className="block text-[#ff8a00]">Inspiring Futures.</span>
              </h1>

              <p className="text-white/75 leading-relaxed text-base md:text-lg mt-7 max-w-xl">
                Inspired Hub is an educational resource and student success
                centre providing digital skills training, educational materials,
                ICT access, creative services and opportunities that empower
                young people.
              </p>

              <div className="flex flex-wrap gap-4 mt-9">
                <Link
                  href="#our-services"
                  className="bg-[#ff8a00] hover:bg-[#e87c00] px-7 py-4 rounded-lg font-bold text-white flex items-center gap-3 transition"
                >
                  Explore Our Services
                  <ArrowRight size={19} />
                </Link>

                <Link
                  href="#community"
                  className="border border-white/30 hover:bg-white/10 px-7 py-4 rounded-lg font-semibold transition"
                >
                  Our Community Impact
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="relative h-[350px] sm:h-[460px] rounded-2xl overflow-hidden">
                <Image
                  src="/student.jpg"
                  alt="Students developing practical computer and digital skills at Inspired Hub"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#061b4b]/80 via-transparent to-transparent" />

                <div className="absolute bottom-7 left-7 right-7">
                  <span className="text-[#ff8a00] font-bold text-xs tracking-widest">
                    OUR PRIMARY MISSION
                  </span>
                  <h2 className="text-2xl md:text-3xl font-bold text-white mt-2">
                    No student should be left behind for lack of resources,
                    guidance or opportunity.
                  </h2>
                </div>
              </div>

              <div className=" bg-[#ff8a00] text-white mt-6 rounded-xl p-5 shadow-lg">
                <p className="font-extrabold text-2xl">Learn. Create. Grow.</p>
              </div>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="px-5 md:px-10 py-20 md:py-28">
          <div className="max-w-4xl mx-auto text-center">
            <span className="text-[#ff8a00] font-bold text-sm tracking-widest uppercase">
              THE INSPIRED HUB APPROACH
            </span>

            <h2 className="text-3xl md:text-5xl font-extrabold leading-tight mt-5">
              More Than a Business.
              <span className="text-[#0845c5]"> A Centre for Growth.</span>
            </h2>

            <p className="text-[#64748b] leading-relaxed text-base md:text-lg mt-7">
              We bring education, technology, creativity and community
              development together in one accessible space. Our programmes help
              students build academic confidence, develop practical skills and
              discover opportunities for a brighter future.
            </p>
          </div>
        </section>

        {/* CORE SERVICES */}
        <section
          id="our-services"
          className="bg-[#f1f5fc] px-5 md:px-10 py-20 md:py-28"
        >
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl mb-16">
              <span className="text-[#ff8a00] font-bold text-sm tracking-widest uppercase">
                WHAT WE OFFER
              </span>

              <h2 className="text-3xl md:text-5xl font-extrabold mt-4">
                Our Core Services
              </h2>

              <p className="text-[#64748b] leading-relaxed mt-5">
                Explore our educational programmes, digital services and
                creative solutions designed to support students, individuals,
                businesses and the wider community.
              </p>
            </div>

            <div className="space-y-12">
              {services.map((service, index) => {
                const Icon = service.icon;
                const reverse = index % 2 !== 0;

                return (
                  <article
                    key={service.number}
                    id={
                      service.number === "01"
                        ? "learning-productivity"
                        : undefined
                    }
                    className="bg-white rounded-2xl overflow-hidden border border-[#8da9d6]/50"
                  >
                    <div
                      className={`grid lg:grid-cols-2 ${reverse ? "lg:[&>*:first-child]:order-2" : ""}`}
                    >
                      {/* IMAGE */}
                      <div className="relative min-h-[250px] lg:min-h-[400px]">
                        <Image
                          src={service.image}
                          alt={service.alt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="object-cover"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-[#061b4b]/75 via-transparent to-transparent" />

                        <div className="absolute bottom-7 left-7">
                          <span className="text-white/80 text-sm font-bold tracking-widest">
                            SERVICE {service.number}
                          </span>
                          <div className="w-14 h-1 bg-[#ff8a00] mt-3" />
                        </div>
                      </div>

                      {/* CONTENT */}
                      <div className="p-7 md:p-10 lg:p-12">
                        <div className="flex justify-between items-center gap-4">
                          <span className="text-[#ff8a00] text-xs md:text-sm font-bold tracking-widest">
                            {service.label}
                          </span>

                          <div className="bg-[#0845c5] text-white p-3 rounded-xl shrink-0">
                            <Icon size={23} />
                          </div>
                        </div>

                        <h3 className="text-2xl md:text-3xl font-extrabold leading-tight mt-7">
                          {service.title}
                        </h3>

                        <p className="text-[#0845c5] font-semibold mt-3">
                          {service.subtitle}
                        </p>

                        <p className="text-[#64748b] text-sm md:text-base leading-relaxed mt-5">
                          {service.description}
                        </p>

                        <h4 className="font-bold mt-8 mb-5">
                          Programme & Service Coverage
                        </h4>

                        <ul className="grid sm:grid-cols-2 gap-x-5 gap-y-4">
                          {service.points.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-3 text-sm text-[#061b4b]"
                            >
                              <CheckCircle2
                                size={17}
                                className="text-[#0845c5] shrink-0 mt-0.5"
                              />
                              <span className="leading-relaxed">{point}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="border-t border-[#8da9d6]/40 mt-8 pt-6">
                          <p className="text-xs font-bold text-[#ff8a00] uppercase tracking-widest">
                            THE OUTCOME
                          </p>
                          <p className="text-sm text-[#64748b] leading-relaxed mt-2">
                            {service.outcome}
                          </p>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* COMMUNITY PROGRAMMES */}
        <section id="community" className="px-5 md:px-10 py-20 md:py-28">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <span className="text-[#ff8a00] font-bold text-sm tracking-widest uppercase">
                  BEYOND OUR COMMERCIAL SERVICES
                </span>

                <h2 className="text-3xl md:text-5xl font-extrabold mt-5 leading-tight">
                  Investing in People.
                  <span className="block text-[#0845c5]">
                    Empowering Communities.
                  </span>
                </h2>

                <p className="text-[#64748b] leading-relaxed mt-6">
                  Inspired Hub is committed to making education, mentorship and
                  opportunities accessible to underserved students. Through our
                  community initiatives, we create an environment where young
                  people can learn, explore and thrive.
                </p>
              </div>

              <div className="relative h-[300px] md:h-[400px] rounded-2xl overflow-hidden">
                <Image
                  src="/young-woman.jpg"
                  alt="Students reading and accessing educational resources in a community library"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {communityPrograms.map((program) => {
                const Icon = program.icon;

                return (
                  <article
                    key={program.title}
                    className="bg-[#f1f5fc] border border-[#8da9d6]/40 rounded-xl p-7"
                  >
                    <div className="bg-[#0845c5] text-white p-3 rounded-lg inline-flex">
                      <Icon size={23} />
                    </div>

                    <h3 className="font-bold text-lg mt-5">{program.title}</h3>

                    <p className="text-[#64748b] text-sm leading-relaxed mt-3">
                      {program.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* WHY INSPIRED HUB */}
        <section className="bg-[#061b4b] text-white px-5 md:px-10 py-20 md:py-24">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl mb-14">
              <span className="text-[#ff8a00] font-bold text-sm tracking-widest uppercase">
                WHY INSPIRED HUB
              </span>

              <h2 className="text-3xl md:text-5xl font-extrabold mt-5">
                Creating Access. Inspiring Possibilities.
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-10">
              {reasons.map((reason, index) => (
                <div key={reason.title}>
                  <span className="text-[#ff8a00] text-3xl font-extrabold">
                    0{index + 1}
                  </span>

                  <h3 className="text-xl font-bold mt-5">{reason.title}</h3>

                  <p className="text-white/65 text-sm leading-relaxed mt-4">
                    {reason.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="px-5 md:px-10 py-20 md:py-28">
          <div className="max-w-7xl mx-auto bg-[#f1f5fc] border border-[#8da9d6]/50 rounded-3xl px-7 py-14 md:p-16 text-center">
            <span className="text-[#ff8a00] text-sm font-bold tracking-widest uppercase">
              TAKE THE NEXT STEP
            </span>

            <h2 className="text-3xl md:text-5xl font-extrabold mt-5 max-w-3xl mx-auto">
              Your Journey to Learning and Growth Starts Here.
            </h2>

            <p className="text-[#64748b] leading-relaxed max-w-2xl mx-auto mt-6">
              Whether you are a student seeking digital skills, a parent looking
              for educational resources or a business in need of creative
              services, Inspired Hub is ready to support your journey.
            </p>

            <Link
              href="/contact"
              className="inline-flex items-center gap-3 bg-[#ff8a00] hover:bg-[#e87c00] text-white font-bold px-8 py-4 rounded-lg mt-9 transition"
            >
              Get in Touch
              <ArrowUpRight size={20} />
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
