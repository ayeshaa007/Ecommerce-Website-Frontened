import React from "react";
import SectionMain from "../../components/SectionMain/SectionMain";
import SectionSale from "../../components/SectionSale/SectionSale";
import SectionHome from "../../components/SectionHome/SectionHome";
import ElectronicsSection from "../../components/ElectronicsSection/ElectronicsSection";
import SectionInquiry from "../../components/SectionInquiry/SectionInquiry";
import RecommendedItems from "../../components/RecommendedItems/RecommendedItems";
import SectionService from "../../components/SectionService/SectionService";
import SectionSuppliers from "../../components/SectionSuppliers/SectionSuppliers";
import SectionNewsletter from "../../components/SectionNewsletter/SectionNewsletter";
import "./Home.css";

const Home = () => (
  <div className="home">
    <SectionMain />
    <div className="home-content">
      <SectionSale />
      <SectionHome />
      <ElectronicsSection />
      <SectionInquiry />
      <RecommendedItems />
      <SectionService />
      <SectionSuppliers />
    </div>
    <SectionNewsletter />
  </div>
);

export default Home;
