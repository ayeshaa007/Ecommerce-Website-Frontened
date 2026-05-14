import React from "react";
import "./SectionSuppliers.css";
import AE from "../../assets/flags/AE.png"
import AU from "../../assets/flags/AU.png"
import CN from "../../assets/flags/CN.png"
import DE from "../../assets/flags/DE.png"
import DK from "../../assets/flags/DK.png"
import FR from "../../assets/flags/FR.png"
import IT from "../../assets/flags/IT.png"
import RU from "../../assets/flags/RU.png"
import UK from "../../assets/flags/UK.png"
import US from "../../assets/flags/US.png"



const suppliers = [
  { flag: AE, name: "Arabic Emirates", site: "shopname.ae" },
  { flag: AU, name: "Australia",        site: "shopname.au" },
  { flag: US, name: "United States",    site: "shopname.us" },
  { flag: RU, name: "Russia",           site: "shopname.ru" },
  { flag: IT, name: "Italy",            site: "shopname.it" },
  { flag: DE, name: "Denmark",          site: "denmark.com.dk" },
  { flag: FR, name: "France",           site: "shopname.com.fr" },
  { flag: AE, name: "Arabic Emirates",  site: "shopname.ae" },
  { flag: CN, name: "China",            site: "shopname.cn" },
  { flag: UK, name: "Great Britain",    site: "shopname.co.uk" },
];

const SectionSuppliers = () => (
  <div className="sectionSuppliers">
    <h3>Suppliers by region</h3>
    <div className="supplier-grid">
      {suppliers.map((s, i) => (
        <div className="supplier-card" key={i}>
          <span className="supplier-flag"><img src={s.flag} /></span>
          <div>
            <p className="supplier-name">{s.name}</p>
            <p className="supplier-site">{s.site}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default SectionSuppliers;
