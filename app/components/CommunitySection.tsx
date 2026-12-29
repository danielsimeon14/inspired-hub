import { FaLocationDot, FaMedium } from "react-icons/fa6";

// Replace with your real Medium page
const MEDIUM_URL = "https://medium.com/@your-handle";

export default function CommunitySection() {
  return (
    <section className="px-4 py-12 md:py-16">
      <div className="mx-auto max-w-4xl rounded-2xl bg-[#061b4b] px-6 py-10 text-white shadow-lg md:px-10 md:py-12">
        <div className="grid gap-10 text-center md:grid-cols-2 md:gap-0 md:divide-x md:divide-white/15 md:text-left">
          {/* Medium */}
          <div className="flex flex-col items-center md:items-start md:pr-10">
            <FaMedium aria-hidden="true" className="text-3xl text-[#ff8a00]" />
            <h2 className="mt-4 text-2xl font-bold">Keep Learning With Us</h2>
            <p className="mt-3 text-white/75">
              Students, follow us on Medium for our latest articles, tips and
              updates.
            </p>
            <a
              href={MEDIUM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block rounded-full bg-[#ff8a00] px-6 py-3 font-semibold text-[#061b4b] transition-opacity hover:opacity-90 md:mt-auto"
            >
              Follow on Medium
            </a>
          </div>

          {/* Physical store */}
          <div className="flex flex-col items-center border-t border-white/15 pt-10 md:items-start md:border-t-0 md:pl-10 md:pt-0">
            <FaLocationDot
              aria-hidden="true"
              className="text-3xl text-[#ff8a00]"
            />
            <h2 className="mt-4 text-2xl font-bold">Visit Our Store</h2>
            <p className="mt-3 text-white/75">
              Come and see us in person. We would love to meet you.
            </p>
            <address className="mt-6 text-lg font-semibold not-italic md:mt-auto">
              40 Ovom Street
            </address>
          </div>
        </div>
      </div>
    </section>
  );
}
