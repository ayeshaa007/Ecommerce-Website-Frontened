import React from "react";
import SectionGrid from "../SectionGrid/SectionGrid";
import hs_bg from "../../assets/backgrounds/hs_bg.png"

const homeItems = [
  { name: "Soft chairs",     price: "From USD 19",  img: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=80&h=80&fit=crop" },
  { name: "Sofa & chair",    price: "From USD 19",  img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=80&h=80&fit=crop" },
  { name: "Kitchen dishes",  price: "From USD 19",  img: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=80&h=80&fit=crop" },
  { name: "Smart watches",   price: "From USD 19",  img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=80&h=80&fit=crop" },
  { name: "Kitchen mixer",   price: "From USD 100", img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=80&h=80&fit=crop" },
  { name: "Blenders",        price: "From USD 39",  img: "https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=80&h=80&fit=crop" },
  { name: "Home appliance",  price: "From USD 19",  img: "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=80&h=80&fit=crop" },
  { name: "Coffee maker",    price: "From USD 10",  img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=80&h=80&fit=crop" },
];

const SectionHome = () => (
  <SectionGrid
    title="Home and outdoor"
    bgImage= {hs_bg}
    items={homeItems}
  />
);

export default SectionHome;
