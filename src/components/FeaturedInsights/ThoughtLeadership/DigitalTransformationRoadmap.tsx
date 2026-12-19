import "./DigitalTransformationRoadmap.css";

interface DigitalTransformationRoadmapProps {
  image?: string;
}

export default function DigitalTransformationRoadmap({
  image = "/images/thought-leadership/digital-it-roadmap.svg",
}: DigitalTransformationRoadmapProps) {
  return (
    <section className="digital-roadmap-section">
      <div className="digital-roadmap-container">

        {/* =========================================
            LEFT 50% - CONTENT
        ========================================= */}

        <div className="digital-roadmap-left">
          <div className="digital-roadmap-text">
            <p>
           The next frontier is not about digitizing everything we do. It is about discovering the intelligence within
            everything we do and translating it into enterprise value.
            </p>
          </div>
        </div>

        {/* =========================================
            RIGHT 50% - IMAGE ONLY
        ========================================= */}

        <div className="digital-roadmap-right">
          <div className="digital-roadmap-image">
            <img
              src={image}
              alt="Digital transformation roadmap"
            />
          </div>
        </div>

      </div>
    </section>
  );
}