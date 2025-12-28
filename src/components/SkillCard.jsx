import { handleBoxTilt, resetTilt } from "@/helpers/cardTiltHandler";
import React, { useRef } from "react";

const SkillCard = ({ title, skills }) => {
  const cardRef = useRef(null);

  return (
    <div
      ref={cardRef}
      onMouseMove={(e) => handleBoxTilt(e, cardRef, 12)}
      onMouseLeave={(e) => resetTilt(cardRef)}
      className="
        group p-6 rounded-2xl 
        bg-white/10 backdrop-blur-xl border border-white/20 shadow-xl
        hover:bg-white/20 hover:border-purple-300/40 
        transition-transform duration-200 ease-out cursor-pointer
      "
    >
      <h2 className="text-2xl font-bold text-purple-300 mb-4 group-hover:text-purple-400 transition">
        {title}
      </h2>

      <ul className="space-y-2 text-gray-200 text-lg">
        {skills.map((skill, i) => (
          <li key={i} className="hover:text-purple-200 transition-colors">
            • {skill}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SkillCard;
