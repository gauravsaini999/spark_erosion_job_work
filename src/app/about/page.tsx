import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Gaurav Enterprises / Saini Spark",
  description:
    "Learn about Gaurav Enterprises / Saini Spark, an EDM and spark erosion job work business in Khyala, Delhi with approximately 25 years of experience.",
};

export default function AboutPage() {
  return (
    <main>
      <section className="pageHero">
        <div>
          <p className="eyebrow">ABOUT US</p>

          <h1>
            Gaurav Enterprises /
            <br />
            Saini Spark
          </h1>

          <p>
            EDM and spark erosion job work in Khyala, Delhi, with approximately
            25 years of experience.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="contentTwoColumn">
          <div>
            <p className="eyebrow">OUR EXPERIENCE</p>

            <h2>25 years of practical machining experience.</h2>
          </div>

          <div>
            <p>
              Gaurav Enterprises / Saini Spark has been involved in EDM and
              spark erosion job work in Delhi for approximately 25 years.
            </p>

            <p>
              Our workshop handles machining requirements for a variety of
              components and applications.
            </p>

            <p>
              Some of the work we commonly handle includes cooler tanks,
              buckets, tubs and motorcycle visors.
            </p>
          </div>
        </div>
      </section>

      <section className="aboutImage">
        <Image
          src="/images/factory/factory-05.jpg"
          alt="Gaurav Enterprises Saini Spark workshop in Khyala Delhi"
          width={1600}
          height={1067}
        />
      </section>

      <section className="section lightSection">
        <div className="sectionHeading">
          <p className="eyebrow">WHAT WE DO</p>

          <h2>EDM & Spark Erosion</h2>
        </div>

        <div className="applicationGrid">
          <div>
            <h3>EDM Job Work</h3>

            <p>
              EDM machining for suitable dies, moulds, tools and engineering
              components.
            </p>
          </div>

          <div>
            <h3>Spark Erosion</h3>

            <p>
              Spark erosion work for detailed machining requirements and
              suitable components.
            </p>
          </div>

          <div>
            <h3>Cooler Tanks</h3>

            <p>Machining work associated with cooler tank applications.</p>
          </div>

          <div>
            <h3>Buckets, Tubs & Visors</h3>

            <p>
              Experience with machining-related work for buckets, tubs and
              motorcycle visor applications.
            </p>
          </div>
        </div>
      </section>

      <section className="cta">
        <h2>Have a job requirement?</h2>

        <p>Contact Gaurav Enterprises / Saini Spark in Khyala, Delhi.</p>

        <Link href="/contact" className="button primary">
          Contact Us
        </Link>
      </section>
    </main>
  );
}
