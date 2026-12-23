"use client";

import "./ServicesIntroduction.css";

export default function ServicesIntroduction() {
  return (
    <section
      className="services-introduction"
      aria-labelledby="services-introduction-title"
    >
      <div className="services-introduction__container">
        <div className="services-introduction__featured">

          {/* =================================================
              LEFT CONTENT
          ================================================= */}

          <div className="services-introduction__content">

            <h3 id="services-introduction-title">
                Transforming enterprise ambition into differentiated capabilities and sustainable business value.
  </h3>
 <br /><h3 id="services-introduction-title">
               <br />
              Our ambition is to move enterprises from AI adoption to AI differentiation, from operational efficiency to strategic advantage, and from digital transformation to continuous business reinvention.
            </h3>


           {/*  <div className="services-introduction__line" /> */}

          
          </div>

          {/* =================================================
              RIGHT IMAGE
          ================================================= */}

          <div className="services-introduction__image">
            <img
              src="/images/services/services-introduction.jpg"
              alt="DIGITALFABRIC® services"
            />
          </div>

        </div>
      </div>
    </section>
    
  );
}