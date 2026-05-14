import React from "react";
import SectionGrid from "../SectionGrid/SectionGrid";
import es_bg from "../../assets/backgrounds/es_bg.png"

const electronicsItems = [
  { name: "Smart watches",  price: "From USD 19",  img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=80&h=80&fit=crop" },
  { name: "Cameras",        price: "From USD 89",  img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=80&h=80&fit=crop" },
  { name: "Headphones",     price: "From USD 10",  img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=80&h=80&fit=crop" },
  { name: "Smart watches",  price: "From USD 90",  img: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=80&h=80&fit=crop" },
  { name: "Gaming set",     price: "From USD 35",  img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=80&h=80&fit=crop" },
  { name: "Laptops & PC",   price: "From USD 340", img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=80&h=80&fit=crop" },
  { name: "Smartphones",    price: "From USD 19",  img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=80&h=80&fit=crop" },
  { name: "Electric kettle",price: "From USD 240", img: "https://images.unsplash.com/photo-1544986581-efac8246137e?w=80&h=80&fit=crop" },
];

const ElectronicsSection = () => (
  <SectionGrid
    title="Consumer electronics and gadgets"
    bgImage={es_bg}
    items={electronicsItems}
  />
);

export default ElectronicsSection;
