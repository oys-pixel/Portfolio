import { useState } from "react";
import { Button } from "@mui/material";
import { categories } from "./ExperienceData";
import "./Exp.css";
import ExpBubbles from "../../Includes/ExpBubbles";

const Experience = () => {
  const uniqueTypes = [...new Set(categories.map((c) => c.type))];
  const [selectedType, setSelectedType] = useState(uniqueTypes[0]);
  const filteredData = categories.filter((c) => c.type === selectedType);

  return (
    <div className="ovs-exp position-relative">
      <ExpBubbles />
      <div className="container px-0">
        <div className="d-flex flex-wrap exp-btn justify-content-center gap-2 mb-4">
          {uniqueTypes.map((type, index) => (
            <Button
              key={index}
              className={`rounded-top border-0 ${
                selectedType === type ? "exp-tabs" : "tabs"
              }`}
              onClick={() => setSelectedType(type)}
            >
              {type}
            </Button>
          ))}
        </div>
        <div className="row m-0 justify-content-center">
          {filteredData.map((item) => (
            <div key={item.id} className="col-md-6 col-lg-4">
              <div className="info p-3 ">
                <h3 className="mb-3">{item.for}</h3>
                <p className="mb-0">{item.dec}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Experience;
