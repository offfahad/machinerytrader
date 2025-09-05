import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { fetchEquipment } from "../services/api";
import EquipmentGrid from "../components/EquipmentGrid";

const ResultsPage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [equipment, setEquipment] = useState([]);

  useEffect(() => {
    const loadEquipment = async () => {
      const eq = await fetchEquipment(state);
      setEquipment(eq);
    };
    loadEquipment();
  }, [state]);

  const handleSelectEquipment = (eq) => {
    navigate(`/equipment/${eq.id}`, { state: { equipment: eq } });
  };
  return (
    <div>
      <div className="pt-8 px-8">
        <EquipmentGrid
          equipment={equipment}
          onSelectEquipment={handleSelectEquipment}
        />
      </div>
    </div>
  );
};

export default ResultsPage;
