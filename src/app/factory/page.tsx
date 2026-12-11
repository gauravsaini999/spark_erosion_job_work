import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Factory | Gaurav Enterprises / Saini Spark",
  description:
    "View the workshop and EDM / spark erosion facilities of Gaurav Enterprises / Saini Spark in Khyala, Delhi.",
};

const factoryImages = [
  {
    src: "/images/factory/factory-01.jpg",
    alt: "Gaurav Enterprises Saini Spark workshop in Khyala Delhi",
  },
  {
    src: "/images/factory/factory-02.jpg",
    alt: "EDM machining equipment at Saini Spark Delhi",
  },
  {
    src: "/images/factory/factory-03.jpg",
    alt: "Spark erosion machinery at Gaurav Enterprises Delhi",
  },
  {
    src: "/images/factory/factory-04.jpg",
    alt: "Machining workshop at Gaurav Enterprises Saini Spark",
  },
  {
    src: "/images/factory/factory-05.jpg",
    alt: "Saini Spark factory facility in Khyala Delhi",
  },
];

export default function FactoryPage() {
  return (
    <main>
      {/* Hero */}

      <section className="pageHero">
        <div>
          <p className="eyebrow">OUR WORKSHOP</p>

          <h1>
            Our Factory
            <br />
            in Khyala, Delhi
          </h1>

          <p>
            A look inside Gaurav Enterprises / Saini Spark, where we carry out
            EDM and spark erosion job work.
          </p>
        </div>
      </section>

      {/* Introduction */}

      <section className="section">
        <div className="contentTwoColumn">
          <div>
            <p className="eyebrow">THE WORKSHOP</p>

            <h2>A practical workshop built around precision work.</h2>
          </div>

          <div>
            <p>
              Our workshop is located at 2/14, DSIIDC Sheds, A-Block, Khyala,
              Delhi.
            </p>

            <p>
              We carry out EDM and spark erosion job work for a variety of
              components and applications.
            </p>

            <p>
              With approximately 25 years of experience, we have worked on
              requirements including cooler tanks, buckets, tubs and motorcycle
              visors.
            </p>
          </div>
        </div>
      </section>

      {/* Main gallery */}

      <section className="factoryGallerySection">
        <div className="factoryGallery">
          {factoryImages.map((image, index) => (
            <div
              className={`factoryGalleryItem factoryGalleryItem${index + 1}`}
              key={image.src}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="
                  (max-width: 800px) 100vw,
                  (max-width: 1200px) 50vw,
                  33vw
                "
              />
            </div>
          ))}
        </div>
      </section>

      {/* Machinery */}

      <section className="section lightSection">
        <div className="sectionHeading">
          <p className="eyebrow">MACHINERY</p>

          <h2>F-755</h2>

          <p>
            Our F-755 machine is used for our EDM and spark erosion job work.
          </p>
        </div>
      </section>

      {/* Typical work */}

      <section className="section">
        <div className="sectionHeading">
          <p className="eyebrow">TYPICAL WORK</p>

          <h2>Components & Applications</h2>
        </div>

        <div className="workGrid">
          <div>
            <span>01</span>
            <h3>Cooler Tanks</h3>
          </div>

          <div>
            <span>02</span>
            <h3>Buckets</h3>
          </div>

          <div>
            <span>03</span>
            <h3>Tubs</h3>
          </div>

          <div>
            <span>04</span>
            <h3>Motorcycle Visors</h3>
          </div>
        </div>
      </section>

      {/* Location */}

      <section className="locationSection">
        <p className="eyebrow">VISIT OUR WORKSHOP</p>

        <h2>Khyala, Delhi</h2>

        <p>
          2/14, DSIIDC Sheds, A-Block
          <br />
          Khyala, Delhi
          <br />
          Opposite A-Block Post Office
          <br />
          Near 830 Bus Stand
        </p>

        <Link href="/contact" className="button primary">
          Contact Us
        </Link>
      </section>
    </main>
  );
}
