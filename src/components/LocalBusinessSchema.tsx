export default function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",

    "@id": "https://YOUR-DOMAIN.com/#business",

    name: "Gaurav Enterprises / Saini Spark",

    description:
      "EDM and spark erosion job work in Khyala, Delhi with approximately 25 years of experience.",

    telephone: "+919868717372",

    email: "vksaini1950@gmail.com",

    url: "https://YOUR-DOMAIN.com",

    address: {
      "@type": "PostalAddress",

      streetAddress: "2/14, DSIIDC Sheds, A-Block",

      addressLocality: "Khyala",

      addressRegion: "Delhi",

      addressCountry: "IN",
    },

    areaServed: [
      {
        "@type": "City",
        name: "Delhi",
      },
    ],

    knowsAbout: [
      "EDM job work",
      "Spark erosion",
      "EDM machining",
      "Die machining",
      "Mould machining",
    ],

    image: ["https://YOUR-DOMAIN.com/images/factory/factory-01.jpeg"],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema),
      }}
    />
  );
}
