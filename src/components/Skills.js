import skill1 from "src/images/code-solid.png";
import skill2 from "src/images/backend.png"
import skill3 from "src/images/framework-icon.png"
import skill4 from "src/images/tools-icon.png"
import skill5 from "src/images/architechture.png"
import skill6 from "src/images/creative-thinking.png"
import { useIsMobile } from 'src/utils/index'

export default function Skills({lang}) {
  const t = !useIsMobile(768)
  const arr = [
    {
      title: lang.skills_1,
      description: lang.skills_2,
      icon: skill1
    },
    {
      title: lang.skills_3,
      description: lang.skills_4,
      icon: skill2
    },
    {
      title: lang.skills_5,
      description: lang.skills_6,
      icon: skill3
    },
    {
      title: lang.skills_7,
      description: lang.skills_8,
      icon: skill4
    },
    {
      title: lang.skills_9,
      description: lang.skills_10,
      icon: skill5
    },
    {
      title: lang.skills_11,
      description: lang.skills_12,
      icon: skill6
    }
  ];
  return (
    <div className="bg-skills" id="/skills">
      <div className="container w-100 d-flex flex-column align-items-center py-2">
        <div className="skills-title fs-3">{lang.skills_13}</div>
        <p className="skills-p my-3 text-center">{lang.skills_14}</p>
        <div className="d-flex mt-4 w-100 flex-wrap skills-container">
          {arr.map((value, index) => (
            t ? 
            <div className="skill-card p-4 text-center" key={index}>
              <div className="icon">
                <img src={value.icon} alt="icon"/>
              </div>
              <div className="title mt-4 mb-3">{value.title}</div>
              <p>{value.description}</p>
            </div> 
            : 
            <div className="skill-card-mobile p-3 mx-3 w-100" key={index}>
              <div className="icon">
                <img src={value.icon} alt="icon"/>
              </div>
              <div>
                <div className="title">{value.title}</div>
                <p className="mb-0">{value.description}</p>
              </div>
            </div> 
          ))}
        </div>
      </div>
    </div>
  );
}
