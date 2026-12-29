import Link from "next/link";
import Image from "next/image";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
  FaYoutube,
  FaMedium,
} from "react-icons/fa6";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Blog", href: "/blog" },
];

// Replace these with your real page addresses
const socialLinks = [
  {
    name: "Facebook",
    href: "https://facebook.com/your-page",
    Icon: FaFacebookF,
  },
  {
    name: "Medium",
    href: "https://medium.com/@your-handle",
    Icon: FaMedium,
  },
  { name: "X", href: "https://x.com/your-handle", Icon: FaXTwitter },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/company/your-company",
    Icon: FaLinkedinIn,
  },
  {
    name: "YouTube",
    href: "https://youtube.com/@your-channel",
    Icon: FaYoutube,
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#061b4b] text-white">
      <div className="mx-auto max-w-7xl px-6 py-12 md:px-10 lg:py-16">
        <div className="grid gap-10 text-center sm:grid-cols-2 sm:text-left lg:grid-cols-3">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xl font-bold"
            >
              <span className="relative h-12 w-12 shrink-0">
                <Image
                  fill
                  src="/logo.png"
                  alt=""
                  sizes="48px"
                  className="object-contain"
                />
              </span>
              Inspired Hub
            </Link>
            <p className="mt-3 text-white/70">Learn. Create. Grow.</p>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#ff8a00]">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-white/80 transition-colors hover:text-[#ff8a00]"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#ff8a00]">
              Follow Us
            </h2>
            <ul className="mt-4 flex flex-wrap justify-center gap-3 sm:justify-start">
              {socialLinks.map(({ name, href, Icon }) => (
                <li key={name}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-[#ff8a00]"
                  >
                    <Icon aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/15 pt-6 text-center text-sm text-white/60">
          © {year} Inspired Hub. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
