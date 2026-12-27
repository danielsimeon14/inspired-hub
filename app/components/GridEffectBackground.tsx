import Image, { StaticImageData } from "next/image";
import pgd from "../../public/pgd.jpg";
import library from "../../public/study-group-learning-library.jpg";
import press from "../../public/printing-press.jpg";
import camera from "../../public/camera.jpg";
import growth from "../../public/growth.jpg";
import woman from "../../public/woman-home.jpg";

type Service = {
  name: string;
  photo: StaticImageData;
  text: string;
  alt: string;
  index: number;
};

export default function ServicesPhoto() {
  const services: Service[] = [
    {
      name: "Social media marketing and Ads conversions",
      photo: growth,
      text: "We help you reach a wider audience and convert visitors to loyal clients with ads that click.",
      alt: "Social media marketing and advertising services",
      index: 0,
    },
    {
      name: "Library and Stationery",
      photo: library,
      text: "Qualitative books and materials to make your academic journey blissful.",
      alt: "Inspired Hub library and stationery store",
      index: 10,
    },
    {
      name: "Printing Press",
      photo: press,
      text: "We handle your printing needs, from flyers and posters to professional business materials.",
      alt: "Inspired Hub printing press",
      index: 20,
    },
    {
      name: "Graphics and Photography",
      photo: camera,
      text: "We design, brand and project your business to a global audience with top-notch graphics and photography.",
      alt: "Graphics and photography services",
      index: 30,
    },
    {
      name: "Microsoft Productivity Tools",
      photo: woman,
      text: "We teach and guide students on productivity tools like Excel, PowerPoint and Word for work and projects.",
      alt: "Microsoft productivity tools training",
      index: 40,
    },
  ];

  return (
    <section className="relative w-full  bg-[#f8f7f3] rounded-xl">
      {/* Background grid */}
      <div
        className="absolute inset-0 pointer-events-none
        bg-[linear-gradient(to_right,rgba(6,69,217,0.2)_1px,transparent_1px),linear-gradient(to_bottom,rgba(6,69,217,0.2)_1px,transparent_1px)]
        bg-[size:40px_40px]"
      />

      {/* Content */}
      <div className="relative z-10 px-5 md:px-10 pt-10">
        <h2 className="text-4xl text-center lg:text-5xl font-bold mb-12">
          Our Core <span className="text-[#ff8a00]">Services</span>
        </h2>

        {/* Stacking container */}
        <div className="relative max-w-4xl mx-auto ">
          {services.map((service, i) => (
            <article
              key={service.index}
              className="sticky mb-8"
              style={{
                top: `${10 + i * 5}vh`,
                zIndex: i + 1,
              }}
            >
              <div
                className="grid md:grid-cols-2 gap-6 items-center
                bg-white rounded-2xl p-5 md:p-8
                border border-[#ff8a00]/50
                shadow-[0_15px_40px_rgba(0,0,0,0.10)]"
              >
                {/* Image */}
                <div className="relative w-full h-56 md:h-64 rounded-xl overflow-hidden">
                  <Image
                    src={service.photo}
                    alt={service.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>

                {/* Text */}
                <div>
                  <span className="text-[#ff8a00] font-semibold text-sm">
                    0{i + 1} / 0{services.length}
                  </span>

                  <h3 className="text-2xl md:text-3xl font-bold mt-3">
                    {service.name}
                  </h3>

                  <p className="text-gray-600 mt-4 leading-relaxed">
                    {service.text}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
