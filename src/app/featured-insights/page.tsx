import Header from "../../components/Header/Header";
import PageHeader from "../../components/PageHeader/PageHeader";
import FeaturedInsightsIntro from "../../components/FeaturedInsights/FeaturedInsightsIntro";
import FeaturedInsightCategories from "../../components/FeaturedInsights/FeaturedInsightCategories";
import CapabilityCards2 from "../../components/CapabilityCards2/CapabilityCards2";


import SuccessSecret from "../../components/FeaturedInsights/ThoughtLeadership/SuccessSecret";
import DigitalCards  from "../../components/FeaturedInsights/ThoughtLeadership/DgitalCards";

import DigitalTransformationRoadmap from "../../components/FeaturedInsights/ThoughtLeadership/DigitalTransformationRoadmap";

import AnecdotalPerspective from "../../components/FeaturedInsights/ThoughtLeadership/AnecdotalPerspective";

import RedesignedITApproach from "../../components/FeaturedInsights/ThoughtLeadership/RedesignedITApproach";

import NewAgeTechIntro from "../../components/KnowledgeShareHero/NewAgeTech/NewAgeTechIntro";

import NewAgeTechnologyPerspective from "../../components/KnowledgeShareHero/NewAgeTech/NewAgeTechnologyPerspective";

import Footer from "../../components/Footer/Footer";

export default function FeaturedInsightsPage() {
  return (
    <main>
      <Header />

      <PageHeader
        title="FEATURED INSIGHTS"
        description={`Since 2020, we have been given enough time for soul searching and exploring our own approach to things that were deemed perfect so far…..
and now we are here with a new way to doing things.`}
        backgroundImage="/images/why-digital-fabric-hero-image-3.jpg"
       
      />

      <FeaturedInsightsIntro />

      <FeaturedInsightCategories />

        <PageHeader
              title="THOUGHT LEADERSHIP"
              description="BIZ TECH"
              backgroundImage="/images/why-digital-fabric-hero-image-3.jpg"
              
            />
      
            {/* Research & Market Study Page Sections */}
            <section id="services-content">
              {/* Research & Market Study sections will be added here */}
      
      
      
             < AnecdotalPerspective />
          
      
            <SuccessSecret/>
      
            <DigitalCards/>
      
      
      
      <DigitalTransformationRoadmap />
      
      <RedesignedITApproach/>

          <PageHeader
        title=" NEW AGE TECHNOLOGIES"
        description="It is important to understand the technology in the right perspective."
       backgroundImage="/images/why-digital-fabric-hero-image-2.jpg"
      />

      <NewAgeTechIntro />

      <NewAgeTechnologyPerspective />
      
            </section>
      



      <CapabilityCards2
        cards={[
          {
            title: "Mindset matters™",
            link: "/featured-insights/mindset-matters",
          },
          
          {
            title: "Tech Handouts",
            link: "/featured-insights/tech-handouts",
          },

          {
            title: "Articles & Papers",
            link: "/featured-insights/articles-papers",
          },
        ]}
      />

    

      <Footer />
    </main>
  );
}