import { useNavigate } from "react-router-dom";

import BubbleBackground from "../../Includes/Stars";
import { Button } from "@mui/material";

const TopSection = () => {
  const navigate = useNavigate();
  return (
    <div className="ovs-bg-1">
      <BubbleBackground />
      <div className="container">
        <div className="row intro-row">
          <div className="col-lg-6 col-md-12 intro-a">
            <h1>
              MY SKILL SET
              <span>
                <p>Graphic Designer</p>
                <p>Video Editor</p>
                <p>Web Developer</p>
                <p>Social Media Manager</p>
              </span>
            </h1>
            <p>I Turn visions into interactive realities.</p>
            <Button className="switch" onClick={() => navigate("/projects")}>
              Watch Experience
            </Button>
          </div>
          <div className="col-lg-6 col-md-12 intro-b">
            <h3>My Intro:</h3>
            <p>
              As a Multimedia Specialist, I merge creativity with technology to
              deliver impactful digital experiences. Skilled in graphic design,
              video editing, and UI/UX design, I create branding kits,
              promotional graphics, and social campaigns that boost engagement.
              From cinematic edits to interactive visuals and audio design, I
              provide complete multimedia solutions that blend artistry with
              strategy, helping brands stand out and connect with their
              audience.
            </p>
            <Button className="switch" onClick={() => navigate("/cv")}>
              Open Cv
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopSection;
