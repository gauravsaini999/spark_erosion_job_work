import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "EDM & Spark Erosion Services in Delhi",
  description:
    "EDM and spark erosion job work in Delhi for dies, moulds, tools and engineering components.",
};

export default function ServicesPage() {
  return (
    <main>
      <section className="pageHero">
        <div>
          <p className="eyebrow">OUR SERVICES</p>

          <h1>EDM & Spark Erosion Job Work</h1>

          <p>
            Precision machining services for dies, moulds, tools and engineering
            components.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="serviceList">
          <Link href="/services/edm-job-work" className="serviceLargeCard">
            <span className="serviceNumber">01</span>

            <div>
              <h2>EDM Job Work</h2>

              <p>
                Precision EDM machining for industrial and engineering
                requirements.
              </p>
            </div>

            <span className="serviceArrow">→</span>
          </Link>

          <Link href="/services/spark-erosion" className="serviceLargeCard">
            <span className="serviceNumber">02</span>

            <div>
              <h2>Spark Erosion Job Work</h2>

              <p>
                Spark erosion machining for cavities, profiles and detailed
                components.
              </p>
            </div>

            <span className="serviceArrow">→</span>
          </Link>
        </div>
      </section>

      <section className="cta">
        <h2>Have a machining requirement?</h2>

        <p>
          Contact us to discuss your EDM or spark erosion job work requirement.
        </p>

        <Link href="/contact" className="button primary">
          Get a Quote
        </Link>
      </section>
    </main>
  );
}
