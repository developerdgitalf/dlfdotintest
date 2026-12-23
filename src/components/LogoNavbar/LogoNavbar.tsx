
import Image from "next/image";
import "./LogoNavbar.css";

const clientLogos = [

     {
    name: "NASSCOM",
    src: "/images/Clients/nasscom_logo.webp",
    width: 250,
    height: 110,
    designation: "RESEARCH PARTNER",
  },
  {
    name: "HYSEA",
    src: "/images/Clients/hysea_logo.jpg",
    width: 380,
    height: 110,
    designation: "KNOWLEDGE PARTNER",
  },
 
  {
    name: "T-Hub",
    src: "/images/Clients/T-Hub_Logo.png",
    width: 230,
    height: 110,
    designation: "ECOSYSTEM & VALUE PARTNER",
  },
  {
    name: "Forbes",
    src: "/images/Clients/logo_forbes.png",
    width: 220,
    height: 110,
    designation: "ASSOCIATION & CONTRIBUTION",
  },
];

export default function LogoNavbar() {
  return (
    <section className="clients-section">
      <div className="clients-container">

        {/* Section Heading */}
        <div className="clients-heading">
          <div className="clients-label">
            
            
          </div>

          <h2>Trusted by Leading Organizations</h2>

          <p className="clients-description">
            We partner with forward-thinking businesses
            and industry leaders across sectors.
          </p>
        </div>

        {/* Horizontal Client Logos */}
        <div className="clients-logos">
          {clientLogos.map((client, index) => (
            <div
              className="client-logo-wrapper"
              key={client.name}
            >

              {/* Client Logo */}
              <div className="client-logo">
                <Image
                  src={client.src}
                  alt={`${client.name} logo`}
                  width={client.width}
                  height={client.height}
                  className="client-logo-image"
                  priority
                />
              </div>

              {/* Partner Designation */}
              <p className="client-designation">
                {client.designation}
              </p>

              {/* Vertical Divider */}
              {index !== clientLogos.length - 1 && (
                <div className="client-divider"></div>
              )}

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
