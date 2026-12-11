import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Spark Erosion Job Work in Delhi",
  description:
    "Spark erosion job work in Delhi for dies, moulds, tools and engineering components requiring detailed and accurate machining.",
};

export default function SparkErosionPage() {
  return (
    <main>
      {/* Hero */}

      <section className="serviceHero">
        <div className="serviceHeroContent">
          <div>
            <p className="eyebrow">SPARK EROSION</p>

            <h1>Spark Erosion Job Work in Delhi</h1>

            <p>
              Spark erosion machining for detailed cavities, profiles and
              precision engineering components.
            </p>

            <Link href="/contact" className="button primary">
              Get a Quote
            </Link>
          </div>

          <div className="serviceHeroImage">
            <Image
              src="/images/factory/factory-03.jpg"
              alt="Spark erosion machining equipment in our workshop"
              fill
              priority
              sizes="(max-width: 800px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* Service information */}

      <section className="section">
        <div className="contentTwoColumn">
          <div>
            <p className="eyebrow">SPARK EROSION SERVICE</p>

            <h2>Detailed machining where precision matters</h2>
          </div>

          <div>
            <p>
              We provide spark erosion job work for suitable industrial and
              engineering applications.
            </p>

            <p>
              Spark erosion can be useful for producing detailed cavities,
              profiles and features that require controlled machining.
            </p>

            <p>
              Send us your drawing or component details to discuss your
              requirement.
            </p>
          </div>
        </div>
      </section>

      {/* Applications */}

      <section className="section lightSection">
        <div className="sectionHeading">
          <p className="eyebrow">APPLICATIONS</p>

          <h2>Typical Spark Erosion Work</h2>
        </div>

        <div className="applicationGrid">
          <div>
            <h3>Die Components</h3>

            <p>
              Spark erosion work for suitable die components and detailed
              features.
            </p>
          </div>

          <div>
            <h3>Mould Components</h3>

            <p>
              Machining support for suitable mould cavities and detailed
              profiles.
            </p>
          </div>

          <div>
            <h3>Tooling</h3>

            <p>
              Spark erosion for suitable tooling and engineering applications.
            </p>
          </div>

          <div>
            <h3>Precision Components</h3>

            <p>Detailed machining for suitable engineering components.</p>
          </div>
        </div>
      </section>

      {/* Factory */}

      <section className="section">
        <div className="sectionHeading">
          <p className="eyebrow">OUR WORKSHOP</p>

          <h2>Our Spark Erosion Facility</h2>
        </div>

        <div className="servicePhoto">
          <Image
            src="/images/factory/factory-04.jpg"
            alt="Spark erosion equipment in our Delhi workshop"
            width={1400}
            height={900}
          />
        </div>
      </section>

      {/* CTA */}

      <section className="cta">
        <h2>Need Spark Erosion Job Work?</h2>

        <p>Contact us with your drawing or component requirement.</p>

        <Link href="/contact" className="button primary">
          Request a Quote
        </Link>
      </section>
    </main>
  );
}
