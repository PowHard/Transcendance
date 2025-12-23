import React from "react";
import "../../css/landpage/creatorsSection.css";

// avatar images
import creator1 from "../../assets/admin/tboulogn.png";
import creator2 from "../../assets/admin/locagnio.png";
import creator3 from "../../assets/admin/estepere.png";
import creator4 from "../../assets/admin/ryada.png";
import creator5 from "../../assets/admin/kgiannou.png";

const creators = [
  { id: 1, src: creator1, name: "tboulogn" },
  { id: 2, src: creator2, name: "locagnio" },
  { id: 3, src: creator3, name: "estepere" },
  { id: 4, src: creator4, name: "ryada" },
  { id: 5, src: creator5, name: "kgiannou" },
];

const CreatorsSection: React.FC = () => {
  return (
    <div className="creators-section">
      <h2>VIP MEMBERS</h2>
      <div className="creators-grid">
        {creators.map((creator) => (
          <div key={creator.id} className="creator-card">
            <img src={creator.src} alt={creator.name} className="creator-avatar" />
            <p className="creator-name">{creator.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CreatorsSection;
