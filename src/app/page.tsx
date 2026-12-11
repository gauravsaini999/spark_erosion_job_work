import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      {/* HERO */}

      <section className="homeHero">
        <div className="homeHeroContent">
          <p className="eyebrow">GAURAV ENTERPRISES / SAINI SPARK</p>

          <h1>
            EDM & Spark Erosion
            <br />
            Job Work in Delhi
          </h1>

          <p className="heroDescription">
            Precision EDM and spark erosion job work in Khyala, Delhi, backed by
            25 years of experience.
          </p>

          <div className="heroActions">
            <a href="tel:+919868717372" className="button primary">
              Call Now
            </a>

            <a
              href="https://wa.me/919868717372"
              target="_blank"
              rel="noopener noreferrer"
              className="button secondary"
              style={{ color: "black" }}
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* FEATURED FACTORY PHOTO */}

      <section className="homeFactory">
        <Image
          src="/images/factory/factory-01.jpg"
          alt="EDM machining workshop at Gaurav Enterprises Saini Spark in Khyala Delhi"
          width={1600}
          height={1067}
          priority
        />
      </section>

      {/* SERVICES */}

      <section className="section">
        <div className="sectionHeading">
          <p className="eyebrow">OUR SERVICES</p>

          <h2>EDM & Spark Erosion Job Work</h2>

          <p>
            Machining services for suitable dies, moulds, tools and engineering
            components.
          </p>
        </div>

        <div className="serviceGrid">
          <Link href="/services/edm-job-work" className="serviceCard">
            <span>01</span>

            <h3>EDM Job Work</h3>

            <p>
              Precision EDM machining for suitable industrial and engineering
              applications.
            </p>

            <strong>Learn More →</strong>
          </Link>

          <Link href="/services/spark-erosion" className="serviceCard">
            <span>02</span>

            <h3>Spark Erosion Job Work</h3>

            <p>
              Spark erosion machining for detailed cavities, profiles and
              components.
            </p>

            <strong>Learn More →</strong>
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="sectionHeading">
          <p className="eyebrow">WHY WORK WITH US</p>

          <h2>Experience you can see.</h2>
        </div>

        <div className="trustGrid">
          <div>
            <strong>25</strong>
            <h3>Years Experience</h3>
            <p>
              Approximately 25 years of EDM and spark erosion job work
              experience.
            </p>
          </div>

          <div>
            <strong>01</strong>
            <h3>F-755 Machine</h3>
            <p>
              Our workshop uses an F-755 machine for our EDM and spark erosion
              work.
            </p>
          </div>

          <div>
            <strong>04</strong>
            <h3>Typical Applications</h3>
            <p>
              Cooler tanks, buckets, tubs and motorcycle visor-related work.
            </p>
          </div>

          <div>
            <strong>01</strong>
            <h3>Khyala Workshop</h3>
            <p>Located at DSIIDC Sheds, A-Block, Khyala, Delhi.</p>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}

      <section className="experienceSection">
        <div>
          <p className="eyebrow">EXPERIENCE</p>

          <div className="experienceNumber">25</div>

          <h2>
            Years of EDM &
            <br />
            Spark Erosion Experience
          </h2>
        </div>

        <div>
          <p>
            Gaurav Enterprises / Saini Spark has been carrying out EDM and spark
            erosion job work in Delhi for approximately 25 years.
          </p>

          <p>
            Our work includes applications such as cooler tanks, buckets, tubs
            and motorcycle visors.
          </p>

          <Link href="/about" className="textLink">
            About Our Business →
          </Link>
        </div>
      </section>

      {/* WORK */}

      <section className="section">
        <div className="sectionHeading">
          <p className="eyebrow">OUR WORKSHOP</p>

          <h2>Our Factory</h2>

          <p>Take a look at our actual workshop and machining equipment.</p>
        </div>

        <div className="homeGallery">
          <Image
            src="/images/factory/factory-02.jpg"
            alt="EDM machinery at Gaurav Enterprises Saini Spark"
            width={1000}
            height={700}
          />

          <Image
            src="/images/factory/factory-03.jpg"
            alt="Spark erosion machining equipment in Delhi workshop"
            width={1000}
            height={700}
          />

          <Image
            src="/images/factory/factory-04.jpg"
            alt="Machining facility at Saini Spark Khyala Delhi"
            width={1000}
            height={700}
          />
        </div>

        <div className="centerButton">
          <Link href="/factory" className="button secondary">
            View Full Factory →
          </Link>
        </div>
      </section>

      {/* LOCATION */}

      <section className="locationSection">
        <p className="eyebrow">LOCATION</p>

        <h2>Khyala, Delhi</h2>

        <p>
          Gaurav Enterprises / Saini Spark
          <br />
          2/14, DSIIDC Sheds, A-Block
          <br />
          Khyala, Delhi 110018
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
