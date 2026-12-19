import "./NewAgeTechIntro.css";

interface NewAgeTechIntroProps {
  topImage?: string;
  bottomImage?: string;
}

export default function NewAgeTechIntro({
  topImage = "/images/knowledge-share/cloud.png",
  bottomImage = "/images/services/r3.png",
}: NewAgeTechIntroProps) {
  return (
    <section className="new-age-tech-intro-section">
      <div className="new-age-tech-intro-container">

        {/* TOP CONTENT */}

        <div className="new-age-tech-intro-row new-age-tech-row-top">
          <div className="new-age-tech-text new-age-tech-top-text">
            <p>
              It is necessary to study the core nature of how and why<br/>
              technology is called out in a certain way.
            </p>
          </div>
        </div>

        {/* BOTTOM CONTENT — LEFT TEXT / RIGHT IMAGE */}

<div className="new-age-tech-intro-row2 new-age-tech-row-bottom2">

  {/* LEFT CONTENT */}
  <div className="new-age-tech-text new-age-tech-bottom-text">

    <h2 className="technology-abstraction-title">
      THE EVOLUTION OF TECHNOLOGY ABSTRACTION
    </h2>

    <p className="technology-abstraction-subtitle">
      From programmable infrastructure to composable
      applications and autonomous execution.
    </p>

    <p className="technology-abstraction-description">
      Cloud abstracted infrastructure. Low-code and no-code
      abstracted engineering complexity. Agentic AI is beginning
      to abstract execution complexity.
    </p>

  </div>

  {/* RIGHT IMAGE */}
  <div className="new-age-tech-image">
    <img
      src={bottomImage}
      alt="The evolution of technology abstraction"
    />
  </div>

</div>


      </div>
    </section>
  );
}