"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronDown, Users } from "lucide-react";

const staff = [
  {
    name: "Eke Ogburu Opie",
    role: "Founder & Chief Operating Officer",
    category: "FOUNDER",
    initials: "EO",
    image: "/staff/eke-opie.jpg",
    bio: "A certified entrepreneur, educator and social change advocate. He leads Inspired Hub's daily operations, programme delivery, growth strategy and community development, with a strong commitment to improving educational access and empowering young people.",
  },
  {
    name: "Mrs. Ijeoma O. Eke",
    role: "Co-Founder & Board Chair",
    category: "LEADERSHIP",
    initials: "IE",
    image: "/staff/ijeoma-eke.jpg",
    bio: "A US-licensed educator with over 13 years of experience in education across Nigeria and the United States. She provides executive governance, institutional oversight and strategic direction for Inspired Hub.",
  },
  {
    name: "Sir Daniel Ndukwe",
    role: "Advisory Board Member",
    category: "ADVISORY",
    initials: "DN",
    image: "/staff/daniel-ndukwe.jpg",
    bio: "An academic scholar, education mentor and provost. He provides guidance on curriculum design, academic programme quality and institutional partnerships.",
  },
  {
    name: "Daniel Jackson",
    role: "Web Developer",
    category: "TECHNOLOGY",
    initials: "DJ",
    image: "/staff/daniel-jackson.jpg",
    bio: "Responsible for developing and maintaining Inspired Hub's digital platform, supporting its online presence and building technology solutions that make information and learning resources more accessible.",
  },
  {
    name: "Lawrencia Okonkwo",
    role: "Student Facilitator",
    category: "STUDENT SUPPORT",
    initials: "LO",
    image: "/staff/lawrencia-okonkwo.jpg",
    bio: "Supports student engagement and learning activities, helping create a welcoming environment where learners can participate, access resources and make the most of Inspired Hub's programmes.",
  },
  {
    name: "Stella Ikechukwu",
    role: "Student Facilitator",
    category: "STUDENT SUPPORT",
    initials: "SI",
    image: "/staff/stella-ikechukwu.jpg",
    bio: "Supports student participation and programme activities, helping learners navigate available resources and engage with the educational opportunities at Inspired Hub.",
  },
];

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
    <div className="relative w-full max-w-[420px] aspect-[4/5] overflow-hidden rounded-2xl bg-[#061b4b] shadow-2xl">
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

export default function StaffShowcase() {
  return (
    <section className="relative bg-white">
      {/* Scrollable full-screen staff presentation */}
      <div
        className="h-[100svh] overflow-y-auto snap-y snap-mandatory scroll-smooth"
        style={{ scrollbarWidth: "none" }}
      >
        {staff.map((person, index) => (
          <article
            key={person.name}
            className="relative isolate flex min-h-[100svh] snap-start snap-always items-center overflow-hidden bg-white px-6 py-12 md:px-12 lg:px-20"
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

            <div className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-20">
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
                <div className="mb-6 flex items-center gap-3">
                  <span className="h-[2px] w-10 bg-[#ff8a00]" />
                  <span className="text-sm font-bold tracking-[0.25em] text-[#0845c5]">
                    {person.category}
                  </span>
                </div>

                <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#64748b]">
                  INSPIRED HUB TEAM
                </p>

                <h2 className="max-w-2xl text-4xl font-extrabold leading-tight text-[#061b4b] md:text-5xl lg:text-6xl">
                  {person.name}
                </h2>

                <h3 className="mt-4 text-xl font-bold text-[#ff8a00] md:text-2xl">
                  {person.role}
                </h3>

                <p className="mt-7 max-w-xl text-base leading-8 text-[#64748b] md:text-lg">
                  {person.bio}
                </p>

                <div className="mt-10 flex items-center gap-3 text-sm font-semibold text-[#0845c5]">
                  <Users size={19} />
                  <span>
                    {String(index + 1).padStart(2, "0")} /{" "}
                    {String(staff.length).padStart(2, "0")} TEAM MEMBERS
                  </span>
                </div>

                {index < staff.length - 1 && (
                  <div className="mt-10 flex items-center gap-3 text-sm font-medium text-[#64748b]">
                    <ChevronDown className="animate-bounce text-[#ff8a00]" />
                    Scroll to meet the next team member
                  </div>
                )}

                {index === staff.length - 1 && (
                  <p className="mt-10 text-sm font-semibold text-[#0845c5]">
                    Together, we inspire and empower learners.
                  </p>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
