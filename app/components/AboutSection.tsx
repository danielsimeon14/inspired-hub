"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  GraduationCap,
  Printer,
  Megaphone,
  Palette,
  BookOpen,
  ArrowUpRight,
  Target,
  Lightbulb,
  Users,
  ChevronDown,
} from "lucide-react";

/* ---------------- DATA ---------------- */

const services = [
  {
    icon: GraduationCap,
    title: "Scholarship Support",
    description:
      "Discover scholarship opportunities, understand eligibility requirements and get guidance through your study-abroad application journey.",
  },
  {
    icon: Printer,
    title: "Printing & Publishing",
    description:
      "From academic documents to professional printing, we provide reliable printing and publishing solutions.",
  },
  {
    icon: Megaphone,
    title: "Advertising & Marketing",
    description:
      "We help businesses grow their visibility through social media advertising, digital campaigns and brand promotion.",
  },
  {
    icon: Palette,
    title: "Graphics & Creative Design",
    description:
      "Creative visual designs that help individuals and businesses communicate their ideas and build memorable brands.",
  },
  {
    icon: BookOpen,
    title: "Academic Tools & Books",
    description:
      "Access useful educational materials, academic books, learning resources and tools that support your educational journey.",
  },
];

const staff = [
  {
    name: "Eke Ogburu Opie",
    role: "Founder & Chief Operating Officer",
    category: "FOUNDER",
    initials: "EO",
    image: "/peter.jpg",
    bio: "A certified entrepreneur, educator and social change advocate. He leads Inspired Hub's daily operations, programme delivery, growth strategy and community development, with a strong commitment to improving educational access and empowering young people.",
  },
  {
    name: "Mrs. Ijeoma O. Eke",
    role: "Co-Founder & Board Chair",
    category: "LEADERSHIP",
    initials: "IE",
    image: "/ijeoma.jpeg",
    bio: "A US-licensed educator with over 13 years of experience in education across Nigeria and the United States. She provides executive governance, institutional oversight and strategic direction for Inspired Hub.",
  },
  {
    name: "Sir Daniel Ndukwe",
    role: "Advisory Board Member",
    category: "ADVISORY",
    initials: "DN",
    image: "/pst_daniel.jpg",
    bio: "An academic scholar, education mentor and provost. He provides guidance on curriculum design, academic programme quality and institutional partnerships.",
  },
  {
    name: "Daniel Jackson",
    role: "Web Developer",
    category: "TECHNOLOGY",
    initials: "DJ",
    image: "/met.jpg",
    bio: "Responsible for developing and maintaining Inspired Hub's digital platform, supporting its online presence and building technology solutions that make information and learning resources more accessible.",
  },
  {
    name: "Lawrencia Okonkwo",
    role: "Student Facilitator",
    category: "STUDENT SUPPORT",
    initials: "LO",
    image: "/lawrencia.jpg",
    bio: "Supports student engagement and learning activities, helping create a welcoming environment where learners can participate, access resources and make the most of Inspired Hub's programmes.",
  },
  {
    name: "Stella Ikechukwu",
    role: "Student Facilitator",
    category: "STUDENT SUPPORT",
    initials: "SI",
    image: "/stella.jpg",
    bio: "Supports student participation and programme activities, helping learners navigate available resources and engage with the educational opportunities at Inspired Hub.",
  },
];

/* ---------------- 1. TOP: INTRO + BRAND STORY ---------------- */

function AboutTop() {
  return (
    <section className="bg-[#F5F7FC] py-20 md:py-28 px-5 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">
        {/* INTRO */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-sm font-bold tracking-widest uppercase text-[#0645D9] mb-4">
            About Inspired Hub
          </span>

          <h2 className="text-3xl md:text-5xl font-bold text-[#061D50] leading-tight mb-6">
            One Hub. Multiple Possibilities.
            <span className="text-[#FF8A00]"> Endless Growth.</span>
          </h2>

          <p className="text-[#53627D] leading-8 text-base md:text-lg">
            Inspired Hub is an education, creative and business support brand
            committed to helping students access opportunities, supporting
            businesses with creative solutions and making essential academic
            resources accessible.
          </p>
        </div>

        {/* BRAND STORY */}
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* LEFT */}
          <div className="bg-[#061D50] rounded-2xl p-8 md:p-12 relative overflow-hidden">
            {/* Decorative shapes */}
            <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#0645D9]/30" />
            <div className="absolute -bottom-16 -left-10 w-40 h-40 rounded-full bg-[#FF8A00]/15" />

            <div className="relative z-10">
              <span className="text-[#FF8A00] text-sm font-bold uppercase tracking-widest">
                Who We Are
              </span>

              <h3 className="text-2xl md:text-3xl font-bold text-white mt-5 mb-6 leading-snug">
                Helping people learn, create and grow.
              </h3>

              <p className="text-white/75 leading-8 mb-5">
                At Inspired Hub, we believe that access to the right
                opportunities, resources and creative solutions can make a
                meaningful difference in people&apos;s lives.
              </p>

              <p className="text-white/75 leading-8 mb-8">
                That is why we bring together scholarship guidance, academic
                resources, professional printing, graphic design and digital
                advertising under one brand. Whether you are a student pursuing
                an international education opportunity or a business looking to
                grow, we are here to support your next step.
              </p>

              <Link
                href="#services"
                className="inline-flex items-center gap-2 text-white font-semibold underline underline-offset-8 decoration-[#FF8A00] hover:text-[#FF8A00] transition"
              >
                Explore what we do
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>

          {/* RIGHT */}
          <div className="space-y-7">
            <div>
              <span className="text-[#0645D9] font-bold text-sm uppercase tracking-widest">
                Our Approach
              </span>
              <h3 className="text-2xl md:text-3xl font-bold text-[#061D50] mt-3 mb-4">
                More than a service provider, a partner in progress.
              </h3>
              <p className="text-[#53627D] leading-8">
                We combine educational support, creative expertise and practical
                business services to help individuals and organisations move
                forward with confidence.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-white border border-[#E5EAF4] rounded-xl p-5 shadow-sm">
                <div className="w-11 h-11 bg-[#E6EDFF] text-[#0645D9] rounded-lg flex items-center justify-center mb-4">
                  <Target size={23} />
                </div>
                <h4 className="font-bold text-[#061D50] mb-2">Our Mission</h4>
                <p className="text-sm text-[#53627D] leading-6">
                  To make educational opportunities, creative services and
                  useful resources more accessible.
                </p>
              </div>

              <div className="bg-white border border-[#E5EAF4] rounded-xl p-5 shadow-sm">
                <div className="w-11 h-11 bg-[#FFF0DC] text-[#FF8A00] rounded-lg flex items-center justify-center mb-4">
                  <Lightbulb size={23} />
                </div>
                <h4 className="font-bold text-[#061D50] mb-2">Our Vision</h4>
                <p className="text-sm text-[#53627D] leading-6">
                  To become a trusted hub for learning, creativity and
                  sustainable growth.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 bg-[#E6EDFF] rounded-xl p-5">
              <div className="w-12 h-12 shrink-0 rounded-full bg-[#0645D9] text-white flex items-center justify-center">
                <Users size={23} />
              </div>
              <div>
                <h4 className="font-bold text-[#061D50]">
                  People at the centre
                </h4>
                <p className="text-sm text-[#53627D]">
                  Every service begins with understanding what our customers
                  need to achieve.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- STAFF PHOTO ---------------- */

function StaffPhoto({
  src,
  name,
  initials,
}: {
  src: string;
  name: string;
  initials: string;
}) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="relative h-[45svh] max-w-full aspect-[4/5] lg:h-[min(525px,75svh)] overflow-hidden rounded-2xl bg-[#061b4b] shadow-2xl">
      {!imageError ? (
        <Image
          src={src}
          alt={name}
          fill
          sizes="(max-width: 768px) 85vw, 420px"
          className="object-cover"
          onError={() => setImageError(true)}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center">
          <span className="text-8xl font-bold text-white/80">{initials}</span>
        </div>
      )}
    </div>
  );
}

/* ---------------- 2. STAFF SHOWCASE ---------------- */

function StaffShowcase() {
  // The page itself snaps to each person. Undone when you leave this page.
  useEffect(() => {
    const root = document.documentElement;
    const previous = root.style.scrollSnapType;
    root.style.scrollSnapType = "y proximity";
    return () => {
      root.style.scrollSnapType = previous;
    };
  }, []);

  return (
    <section id="team" className="bg-white">
      <div className="text-center max-w-2xl mx-auto px-5 py-16">
        <span className="text-[#0645D9] text-sm font-bold uppercase tracking-widest">
          Our Team
        </span>
        <h3 className="text-3xl md:text-4xl font-bold text-[#061D50] mt-3 mb-4">
          Meet the people behind Inspired Hub.
        </h3>
        <p className="text-[#53627D] leading-7">
          The leaders, advisers and facilitators who support our learners and
          customers.
        </p>
      </div>

      {staff.map((person, index) => (
        <article
          key={person.name}
          className="relative isolate flex min-h-[100svh] snap-start snap-always items-center overflow-hidden bg-white px-6 py-8 md:px-12 lg:px-20"
        >
          {/* Cross-grid background */}
          <div
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              backgroundImage: `
                linear-gradient(to right, rgba(8,69,197,0.09) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(8,69,197,0.09) 1px, transparent 1px)
              `,
              backgroundSize: "40px 40px",
            }}
          />

          {/* Brand decorative elements */}
          <div className="pointer-events-none absolute -right-32 -top-32 -z-10 h-[400px] w-[400px] rounded-full border-[45px] border-[#0845c5]/5" />
          <div className="pointer-events-none absolute -bottom-40 -left-32 -z-10 h-[420px] w-[420px] rounded-full border-[45px] border-[#ff8a00]/10" />

          <div className="mx-auto grid w-full max-w-7xl items-center gap-6 lg:grid-cols-2 lg:gap-20">
            {/* Staff photograph */}
            <div className="order-2 flex justify-center lg:order-1">
              <StaffPhoto
                src={person.image}
                name={person.name}
                initials={person.initials}
              />
            </div>

            {/* Staff details */}
            <div className="order-1 lg:order-2">
              <div className="mb-3 flex items-center gap-3 lg:mb-6">
                <span className="h-[2px] w-10 bg-[#ff8a00]" />
                <span className="text-sm font-bold tracking-[0.25em] text-[#0845c5]">
                  {person.category}
                </span>
              </div>

              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#64748b]">
                INSPIRED HUB TEAM
              </p>

              <h4 className="max-w-2xl text-3xl font-extrabold leading-tight text-[#061b4b] md:text-5xl lg:text-6xl">
                {person.name}
              </h4>

              <p className="mt-2 text-lg font-bold lg:mt-4 text-[#ff8a00] md:text-2xl">
                {person.role}
              </p>

              <p className="mt-3 max-w-xl text-sm leading-6 md:leading-8 lg:mt-7 text-[#64748b] md:text-lg">
                {person.bio}
              </p>

              <div className="mt-4 flex items-center gap-3 text-sm font-semibold lg:mt-10 text-[#0845c5]">
                <Users size={19} />
                <span>
                  {String(index + 1).padStart(2, "0")} /{" "}
                  {String(staff.length).padStart(2, "0")} TEAM MEMBERS
                </span>
              </div>

              {index < staff.length - 1 ? (
                <div className="mt-4 flex items-center gap-3 text-sm font-medium lg:mt-10 text-[#64748b]">
                  <ChevronDown className="animate-bounce text-[#ff8a00]" />
                  Scroll to meet the next team member
                </div>
              ) : (
                <p className="mt-4 text-sm font-semibold text-[#0845c5] lg:mt-10">
                  Together, we inspire and empower learners.
                </p>
              )}
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}

/* ---------------- 3. BOTTOM: SERVICES + CTA ---------------- */

function AboutBottom() {
  return (
    <section className="bg-[#F5F7FC] py-20 md:py-28 px-5 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">
        {/* WHAT WE DO */}
        <div id="services" className="scroll-mt-24">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[#0645D9] text-sm font-bold uppercase tracking-widest">
              What We Do
            </span>
            <h3 className="text-3xl md:text-4xl font-bold text-[#061D50] mt-3 mb-4">
              Everything you need to move forward.
            </h3>
            <p className="text-[#53627D] leading-7">
              Explore our range of services designed to support students,
              individuals and growing businesses.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.title}
                  className={`group bg-white border border-[#E5EAF4] rounded-xl p-7 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ${
                    index === 0
                      ? "border-t-4 border-t-[#FF8A00]"
                      : "border-t-4 border-t-[#0645D9]"
                  }`}
                >
                  <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#E6EDFF] text-[#0645D9] group-hover:bg-[#0645D9] group-hover:text-white transition-colors duration-300 mb-6">
                    <Icon size={24} />
                  </div>

                  <h4 className="text-lg font-bold text-[#061D50] mb-3">
                    {service.title}
                  </h4>

                  <p className="text-sm text-[#53627D] leading-7 mb-6">
                    {service.description}
                  </p>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0645D9] underline underline-offset-4 decoration-[#FF8A00] hover:text-[#FF8A00] transition-colors"
                  >
                    Learn more
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>

        {/* CLOSING CTA */}
        <div className="mt-20 bg-[#061D50] rounded-2xl px-7 py-12 md:px-14 md:py-14 text-center relative overflow-hidden">
          <div className="absolute w-48 h-48 rounded-full bg-[#0645D9]/30 -top-24 -right-10" />
          <div className="relative z-10 max-w-2xl mx-auto">
            <h3 className="text-2xl md:text-4xl text-white font-bold mb-5">
              Your next opportunity starts here.
            </h3>
            <p className="text-white/75 leading-7 mb-8">
              Whether you want to study abroad, promote your business, get a
              creative design or access academic resources, Inspired Hub is
              ready to help.
            </p>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#FF8A00] hover:bg-[#E87900] text-[#061D50] font-bold px-7 py-3.5 rounded-lg transition-colors"
            >
              Get in touch
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- ABOUT PAGE ---------------- */

export default function AboutSection() {
  return (
    <>
      <AboutTop />
      <StaffShowcase />
      <AboutBottom />
    </>
  );
}
