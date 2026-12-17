"use client";

import {
  MapPin,
  Mail,
  Phone,
  Facebook,
  Send,
  ArrowUpRight,
  MessageCircle,
  Globe,
  BookOpen,
} from "lucide-react";
import Link from "next/link";

const contactDetails = [
  {
    icon: MapPin,
    title: "Visit Our Centre",
    detail: "10 Ovom Street, Aba, Abia State, Nigeria",
  },
  {
    icon: Mail,
    title: "Email Us",
    detail: "Your official email address",
  },
  {
    icon: Phone,
    title: "Call Us",
    detail: "Your contact phone number",
  },
];

const socialLinks = [
  {
    name: "Facebook",
    description: "Follow our updates, activities and community stories.",
    icon: Facebook,
    href: "https://www.facebook.com/",
  },
  {
    name: "Medium",
    description: "Explore our educational articles and insights.",
    icon: BookOpen,
    href: "https://medium.com/",
  },
  {
    name: "Google Business",
    description: "Find our centre, view business information and directions.",
    icon: MapPin,
    href: "https://www.google.com/maps/search/?api=1&query=10+Ovom+Street+Aba+Abia+State+Nigeria",
  },
];

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#0845c5] text-white">
      {/* HERO */}
      <section className="relative overflow-hidden px-6 py-24 lg:px-16 lg:py-32">
        <div
          className="absolute inset-0 pointer-events-none
          bg-[linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)]
          bg-[size:40px_40px]"
        />

        <div className="relative z-10 mx-auto max-w-7xl">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/30 px-4 py-2 text-sm">
            <span className="h-2 w-2 rounded-full bg-[#ff8a00]" />
            We'd love to hear from you
          </span>

          <h1 className="max-w-4xl text-5xl font-bold leading-tight md:text-7xl">
            Let's start a<span className="text-[#ff8a00]"> conversation.</span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/80">
            Have a question about our training programmes, educational resources
            or creative services? Reach out to Inspired Hub. We are ready to
            help you take your next step.
          </p>

          <a
            href="#contact-form"
            className="mt-9 inline-flex items-center gap-3 rounded-lg bg-[#ff8a00] px-7 py-4 font-semibold text-white transition hover:bg-white hover:text-[#061b4b]"
          >
            Send us a message
            <ArrowUpRight size={20} />
          </a>
        </div>
      </section>

      {/* CONTACT INFORMATION */}
      <section className="bg-white px-6 py-20 text-[#061b4b] lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-2xl">
            <p className="font-semibold uppercase tracking-widest text-[#ff8a00]">
              Get in touch
            </p>
            <h2 className="mt-3 text-3xl font-bold md:text-5xl">
              We're just a message away.
            </h2>
            <p className="mt-5 leading-7 text-slate-600">
              Whether you are a student, parent, educator or prospective
              partner, we welcome your enquiries.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {contactDetails.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#0845c5]/15 bg-[#f1f5fc] p-7 transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#0845c5] text-white">
                    <Icon size={23} />
                  </div>

                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <p className="mt-3 leading-7 text-slate-600">{item.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* MESSAGE FORM */}
      <section id="contact-form" className="px-6 py-20 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2">
          <div className="flex flex-col justify-center">
            <p className="font-semibold uppercase tracking-widest text-[#ff8a00]">
              Send an enquiry
            </p>

            <h2 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">
              Tell us how we can help you.
            </h2>

            <p className="mt-6 max-w-lg leading-8 text-white/75">
              Share your questions or tell us what you are looking for. Our team
              will be happy to hear from you.
            </p>

            <div className="mt-10 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10">
                <MessageCircle className="text-[#ff8a00]" />
              </div>
              <div>
                <p className="font-semibold">Your growth matters to us.</p>
                <p className="text-sm text-white/65">
                  Let's make learning and opportunity accessible.
                </p>
              </div>
            </div>
          </div>

          <form
            action="mailto:YOUR_EMAIL@example.com"
            method="POST"
            encType="text/plain"
            className="rounded-2xl bg-white p-7 text-[#061b4b] shadow-2xl md:p-10"
          >
            <h3 className="mb-7 text-2xl font-bold">Send us a message</h3>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Your Name
                </label>
                <input
                  name="Name"
                  type="text"
                  required
                  placeholder="Enter your name"
                  className="w-full rounded-lg border border-slate-200 bg-[#f1f5fc] px-4 py-3 outline-none focus:border-[#0845c5]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Email Address
                </label>
                <input
                  name="Email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-slate-200 bg-[#f1f5fc] px-4 py-3 outline-none focus:border-[#0845c5]"
                />
              </div>
            </div>

            <div className="mt-5">
              <label className="mb-2 block text-sm font-semibold">
                Subject
              </label>
              <input
                name="Subject"
                type="text"
                required
                placeholder="What would you like to discuss?"
                className="w-full rounded-lg border border-slate-200 bg-[#f1f5fc] px-4 py-3 outline-none focus:border-[#0845c5]"
              />
            </div>

            <div className="mt-5">
              <label className="mb-2 block text-sm font-semibold">
                Your Message
              </label>
              <textarea
                name="Message"
                rows={5}
                required
                placeholder="Write your message here..."
                className="w-full resize-none rounded-lg border border-slate-200 bg-[#f1f5fc] px-4 py-3 outline-none focus:border-[#0845c5]"
              />
            </div>

            <button
              type="submit"
              className="mt-6 flex w-full items-center justify-center gap-3 rounded-lg bg-[#0845c5] px-6 py-4 font-semibold text-white transition hover:bg-[#061b4b]"
            >
              Send Message
              <Send size={18} />
            </button>
          </form>
        </div>
      </section>

      {/* LOCATION */}
      <section className="bg-[#061b4b] px-6 py-20 lg:px-16">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="font-semibold uppercase tracking-widest text-[#ff8a00]">
              Find us
            </p>

            <h2 className="mt-4 text-4xl font-bold md:text-5xl">
              Come visit Inspired Hub.
            </h2>

            <p className="mt-6 max-w-lg leading-8 text-white/70">
              Visit our centre at 10 Ovom Street, Aba, Abia State. We look
              forward to welcoming you.
            </p>

            <a
              href="https://www.google.com/maps/search/?api=1&query=10+Ovom+Street+Aba+Abia+State+Nigeria"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 rounded-lg bg-[#ff8a00] px-6 py-4 font-semibold text-white transition hover:bg-white hover:text-[#061b4b]"
            >
              Get directions
              <ArrowUpRight size={19} />
            </a>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/10">
            <iframe
              title="Inspired Hub location"
              src="https://maps.google.com/maps?q=10%20Ovom%20Street%2C%20Aba%2C%20Abia%20State%2C%20Nigeria&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="380"
              loading="lazy"
              className="w-full"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* SOCIAL MEDIA */}
      <section className="bg-white px-6 py-20 text-[#061b4b] lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="font-semibold uppercase tracking-widest text-[#ff8a00]">
              Stay connected
            </p>
            <h2 className="mt-3 text-3xl font-bold md:text-5xl">
              Find us online.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-slate-600">
              Follow Inspired Hub for updates, educational resources, community
              activities and opportunities.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {socialLinks.map((social) => {
              const Icon = social.icon;

              return (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl border border-[#0845c5]/15 bg-[#f1f5fc] p-7 transition hover:-translate-y-1 hover:bg-[#0845c5] hover:text-white"
                >
                  <div className="flex items-center justify-between">
                    <Icon
                      size={30}
                      className="text-[#0845c5] group-hover:text-[#ff8a00]"
                    />
                    <ArrowUpRight
                      size={22}
                      className="text-[#0845c5] group-hover:text-white"
                    />
                  </div>

                  <h3 className="mt-7 text-xl font-bold">{social.name}</h3>

                  <p className="mt-3 leading-7 text-slate-600 group-hover:text-white/75">
                    {social.description}
                  </p>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-6 py-16 text-center lg:px-16">
        <div className="mx-auto max-w-4xl">
          <Globe className="mx-auto mb-5 text-[#ff8a00]" size={38} />
          <h2 className="text-3xl font-bold md:text-5xl">
            Your next opportunity starts with a conversation.
          </h2>
          <p className="mt-5 text-white/75">Connect with Inspired Hub today.</p>
          <Link
            href="/services"
            className="mt-8 inline-flex items-center gap-3 rounded-lg bg-white px-7 py-4 font-semibold text-[#061b4b] transition hover:bg-[#ff8a00] hover:text-white"
          >
            Explore our services
            <ArrowUpRight size={19} />
          </Link>
        </div>
      </section>
    </main>
  );
}
