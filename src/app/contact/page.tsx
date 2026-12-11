import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact Gaurav Enterprises | Saini Spark Delhi",
  description:
    "Contact Gaurav Enterprises / Saini Spark in Khyala, Delhi for EDM and spark erosion job work. Call or WhatsApp us for your machining requirement.",
};

export default function ContactPage() {
  return (
    <main>
      {/* Hero */}

      <section className="pageHero">
        <div>
          <p className="eyebrow">GET IN TOUCH</p>

          <h1>Contact Gaurav Enterprises / Saini Spark</h1>

          <p>
            Have an EDM or spark erosion job requirement? Contact us to discuss
            your work.
          </p>
        </div>
      </section>

      {/* Contact section */}

      <section className="section">
        <div className="contactGrid">
          {/* Contact information */}

          <div className="contactInfo">
            <p className="eyebrow">CONTACT DETAILS</p>

            <h2>Let's discuss your requirement.</h2>

            <p className="contactIntro">
              With 25 years of experience in EDM and spark erosion job work, we
              handle a range of industrial and engineering requirements.
            </p>

            <div className="contactDetails">
              <div className="contactItem">
                <span>PHONE</span>

                <a href="tel:+919868717372">+91 98687 17372</a>
              </div>

              <div className="contactItem">
                <span>EMAIL</span>

                <a href="mailto:vksaini1950@gmail.com">vksaini1950@gmail.com</a>
              </div>

              <div className="contactItem">
                <span>LOCATION</span>

                <p>
                  2/14, DSIIDC Sheds, A-Block,
                  <br />
                  Khyala, Delhi 110018
                  <br />
                  Opposite A-Block Post Office,
                  <br />
                  Near 830 Bus Stand
                </p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=2%2F14%2C%20DSIIDC%20Sheds%2C%20A-Block%2C%20Khyala%2C%20Delhi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button secondary"
                >
                  Get Directions
                </a>
              </div>

              <div className="contactItem">
                <span>EXPERIENCE</span>

                <p>25 years</p>
              </div>
            </div>

            <div className="contactButtons">
              <a href="tel:+919868717372" className="button primary">
                Call Now
              </a>

              <a
                href="https://wa.me/919868717372"
                className="button secondary"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
            </div>
          </div>

          {/* Quote form */}

          <div className="quoteCard">
            <p className="eyebrow">ENQUIRY</p>

            <h2>Request a Quote</h2>

            <p>Tell us briefly about your job requirement.</p>

            <form className="quoteForm">
              <label>
                Your Name
                <input type="text" name="name" placeholder="Your name" />
              </label>

              <label>
                Phone Number
                <input
                  type="tel"
                  name="phone"
                  placeholder="Your phone number"
                />
              </label>

              <label>
                Job Requirement
                <textarea
                  name="message"
                  rows={5}
                  placeholder="Tell us about your component or job requirement..."
                />
              </label>

              <button type="submit" className="button primary">
                Send Enquiry
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Services reminder */}

      <section className="section contactServices">
        <div className="sectionHeading">
          <p className="eyebrow">OUR SERVICES</p>

          <h2>What can we help you with?</h2>
        </div>

        <div className="contactServiceGrid">
          <Link href="/services/edm-job-work">
            <span>01</span>

            <h3>EDM Job Work</h3>

            <p>
              Precision EDM job work for suitable components and applications.
            </p>

            <strong>Learn More →</strong>
          </Link>

          <Link href="/services/spark-erosion">
            <span>02</span>

            <h3>Spark Erosion Job Work</h3>

            <p>Spark erosion work for detailed machining requirements.</p>

            <strong>Learn More →</strong>
          </Link>
        </div>
      </section>

      {/* CTA */}

      <section className="cta">
        <h2>Need EDM or Spark Erosion Job Work?</h2>

        <p>Call us directly on +91 98687 17372.</p>

        <a href="tel:+919868717372" className="button primary">
          Call +91 98687 17372
        </a>
      </section>
    </main>
  );
}
