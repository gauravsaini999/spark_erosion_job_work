import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "EDM Job Work in Delhi",
  description:
    "EDM job work in Delhi for dies, moulds, tools and engineering components. Contact us for precision EDM machining requirements.",
};

export default function EDMJobWorkPage() {
  return (
    <main>
      {/* Hero */}

      <section className="serviceHero">
        <div className="serviceHeroContent">
          <div>
            <p className="eyebrow">EDM MACHINING</p>

            <h1>EDM Job Work in Delhi</h1>

            <p>
              Precision EDM machining for dies, moulds, tools and engineering
              components.
            </p>

            <Link href="/contact" className="button primary">
              Get a Quote
            </Link>
          </div>

          <div className="serviceHeroImage">
            <Image
              src="/images/factory/factory-01.jpg"
              alt="EDM machining equipment in our Delhi workshop"
              fill
              priority
              sizes="(max-width: 800px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* About service */}

      <section className="section">
        <div className="contentTwoColumn">
          <div>
            <p className="eyebrow">OUR EDM SERVICE</p>

            <h2>Precision EDM machining for demanding work</h2>
          </div>

          <div>
            <p>
              We provide EDM job work for industrial and engineering
              applications where accurate machining of detailed features is
              required.
            </p>

            <p>
              Our EDM work can be used for suitable dies, moulds, tools and
              precision components.
            </p>

            <p>
              Share your drawing, component or job requirement with us so we can
              discuss the machining process and feasibility.
            </p>
          </div>
        </div>
      </section>

      {/* Applications */}

      <section className="section lightSection">
        <div className="sectionHeading">
          <p className="eyebrow">APPLICATIONS</p>

          <h2>EDM Job Work For</h2>
        </div>

        <div className="applicationGrid">
          <div>
            <h3>Dies</h3>
            <p>
              EDM machining for suitable die components and detailed features.
            </p>
          </div>

          <div>
            <h3>Moulds</h3>
            <p>Machining support for mould-related components and cavities.</p>
          </div>

          <div>
            <h3>Tools</h3>
            <p>EDM work for suitable tooling and engineering requirements.</p>
          </div>

          <div>
            <h3>Engineering Components</h3>
            <p>
              Precision machining for components requiring detailed EDM work.
            </p>
          </div>
        </div>
      </section>

      {/* Factory photo */}

      <section className="section">
        <div className="sectionHeading">
          <p className="eyebrow">OUR WORKSHOP</p>

          <h2>EDM Machining Facility</h2>
        </div>

        <div className="servicePhoto">
          <Image
            src="/images/factory/factory-02.jpg"
            alt="EDM machining facility in Delhi"
            width={1400}
            height={900}
          />
        </div>
      </section>

      {/* CTA */}

      <section className="cta">
        <h2>Looking for EDM Job Work in Delhi?</h2>

        <p>Contact us with your drawing or machining requirement.</p>

        <Link href="/contact" className="button primary">
          Request a Quote
        </Link>
      </section>
    </main>
  );
}
