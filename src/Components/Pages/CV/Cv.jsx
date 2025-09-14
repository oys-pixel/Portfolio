import React from "react";
import "./Cv.css";
import { FiUser } from "react-icons/fi";
import { SlGraduation } from "react-icons/sl";
import Bubbles from "../../Includes/CvBubble";
import { IoColorPaletteOutline } from "react-icons/io5";
import { GrLanguage } from "react-icons/gr";
import WorkIcon from "@mui/icons-material/Work";
import { useNavigate } from "react-router-dom";
import { MyNewImage } from "../../Assets/Others/loadImg";
import img from "../../../Images/ovs.jpg";

const Cv = () => {
  const navigate = useNavigate();
  const Degrees = [
    {
      id: 1,
      type: "Social Media Management",
      Degree: "National Certificate in Digital Marketing (NAVTTC)",
      time: "June 2023",
    },
    {
      id: 2,
      type: "Web Designing",
      Degree: "Diploma in Information Technology (INFOSYS)",
      time: "September 2019",
    },
    {
      id: 3,
      type: "BB Information And Technology",
      Degree: "BBIT 5th Semester (From Virtual University)",
      time: "Present",
    },
    {
      id: 4,
      type: "Management",
      Degree: "National Certificate in Front Desk Management (NAVTTC)",
      time: "September 2024",
    },
  ];
  const Skills = [
    { id: 1, type: "Project Booster", level: 98 },
    { id: 3, type: "Digital Marketing", level: 89 },
    { id: 2, type: "Web Designing", level: 93 },
    { id: 6, type: "Video Editing", level: 88 },
    { id: 10, type: "Social Media Management", level: 90 },
    { id: 11, type: "HTML", level: 95 },
    { id: 12, type: "CSS", level: 90 },
    { id: 13, type: "JavaScript", level: 85 },
    { id: 4, type: "jQuery", level: 76 },
    { id: 5, type: "React.js", level: 92 },
    { id: 7, type: "Banner Design", level: 75 },
    { id: 8, type: "UI/UX Design", level: 82 },
    { id: 9, type: "Brochure Design", level: 85 },
  ];
  return (
    <div className="ovs-cv">
      <Bubbles />
      <div className="cv-cover">
        <div className="row bx">
          <div className="col-lg-9 col-md-12 col-sm-12">
            <div className="profile mb-4">
              <span className="d-flex align-items-center position-absolute justify-content-center">
                <FiUser />
                Profile
              </span>
              <p>
                As a Multimedia Specialist, I bring together creativity and
                technology to craft impactful digital experiences. My expertise
                spans across graphic design, video editing, UI/UX design,
                allowing me to produce visually engaging content that connects
                with audiences. I create promotional graphics, branding kits,
                and social media campaigns that strengthen brand identity and
                boost engagement. With strong proficiency in industry-standard
                tools, I deliver everything from cinematic video edits to
                professional presentations and interactive visuals. I also offer
                audio editing, voice-over synchronization, and sound design,
                ensuring complete multimedia solutions. Whether it’s enhancing a
                brand’s online presence, designing user-friendly interfaces, or
                producing creative storytelling visuals, I help clients
                transform their vision into polished digital assets. My focus
                lies in blending artistry with strategy, delivering content that
                not only looks great but also drives results.
              </p>
            </div>
            <div className="profile mb-4">
              <span className="d-flex align-items-center position-absolute justify-content-center">
                <SlGraduation />
                Education
              </span>
              <div className="info-c d-flex  align-items-center justify-content-between flex-wrap">
                {Degrees.map((item) => {
                  return (
                    <div className="ovs-edu  position-relative" key={item.id}>
                      <article className="position-absolute">
                        {item.type}
                      </article>
                      <p>{item.time}</p>
                      <p>{item.Degree}</p>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="ovs-others row">
              <div className="col-lg-6 col-md-12 mb-4">
                <div className="profile">
                  <span className="d-flex align-items-center position-absolute justify-content-center">
                    <GrLanguage />
                    Languages
                  </span>
                  <div className="d-flex align-items-center justify-content-between flex-wrap">
                    <div className="box ">English</div>
                    <div className="box ">Urdu</div>
                    <div className="box ">Arabic</div>
                    <div className="box ">Spanish</div>
                  </div>
                </div>
              </div>
              <div className="col-lg-6 col-md-12 mb-4">
                <div className="profile">
                  <span className="d-flex justify-content-center position-absolute align-items-center">
                    <IoColorPaletteOutline />
                    Hobbies
                  </span>
                  <div className="d-flex align-items-center justify-content-between flex-wrap">
                    <div className="box ">Reading</div>
                    <div className="box ">Cooking</div>
                    <div className="box ">Foodie</div>
                    <div className="box ">Traveling</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="profile">
              <span className="d-flex justify-content-center position-absolute align-items-center">
                <WorkIcon />
                Experience
              </span>
              <button className="box" onClick={() => navigate("/projects")}>
                Go to Experience tab
              </button>
            </div>
          </div>

          <div className="col-lg-3 col-md-12 col-sm-12 crop">
            <div className="text-center user">
              <h1>OYS DINA</h1>
              <p className="text-center">Multimedia Specialist</p>
            </div>
            <div className="grow vstack text-center ">
              {Skills.map((item) => {
                return (
                  <>
                    <p>{item.type} </p>
                    <span>
                      <i style={{ width: item.level + "%" }}></i>
                    </span>
                  </>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cv;
