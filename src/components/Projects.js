import linkIcon from 'src/images/link.png'
import githubIcon from 'src/images/gitIcon.png'

export default function Projects({lang}) {
  const arr = [
    {
      title: lang.projects_1,
      subTitle: lang.projects_2,
      description: lang.projects_3,
      tags: [lang.projects_4,lang.projects_5,lang.projects_6],
      gitHubLink:'https://github.com/mahmoudAlAhmad3043/web-chat',
      demoLinks: "https://github.com/mahmoudAlAhmad3043/web-chat"
    },
    {
      title: lang.projects_7,
      subTitle: lang.projects_8,
      description: lang.projects_9,
      tags: [lang.projects_10,lang.projects_11],
      gitHubLink:'https://github.com/mahmoudAlAhmad3043/codeforces_helper',
      demoLinks: "https://github.com/mahmoudAlAhmad3043/codeforces_helper"
    },
    {
      title: lang.projects_12,
      subTitle: lang.projects_13,
      description: lang.projects_14,
      tags: [lang.projects_15,lang.projects_16],
      gitHubLink:'https://github.com/mahmoudAlAhmad3043/Turism_App',
      demoLinks: "https://github.com/mahmoudAlAhmad3043/Turism_App"
    },
    {
      title: lang.projects_17,
      subTitle: lang.projects_18,
      description: lang.projects_19,
      tags: [lang.projects_20,lang.projects_21],
      gitHubLink:'https://github.com/mahmoudAlAhmad3043/My-Projects/tree/main/Open_GL',
      demoLinks: "https://github.com/mahmoudAlAhmad3043/My-Projects/tree/main/Open_GL"
    },
    {
      title: lang.projects_22,
      subTitle: lang.projects_23,
      description: lang.projects_24,
      tags: [lang.projects_25,lang.projects_26],
      gitHubLink:'https://github.com/mahmoudAlAhmad3043/Leon',
      demoLinks: "https://mahmoudalahmad3043.github.io/Leon/"
    },
    {
      title: lang.projects_27,
      subTitle: lang.projects_28,
      description: lang.projects_29,
      tags: [lang.projects_30],
      gitHubLink:'https://github.com/mahmoudAlAhmad3043/portfolio',
      demoLinks: "https://mahmoudAlAhmad3043.github.io/portfolio/"
    },
  ];
  return (
    <div className="bg-projects" id="/projects">
      <div className="container w-100 d-flex flex-column align-items-center py-2">
        <div className="skills-title fs-3">{lang.projects_31}</div>
        <p className="skills-p my-3 text-center">{lang.projects_32}</p>
        <div className="d-flex mt-4 w-100 flex-wrap skills-container">
          {arr.map((value, index) => (
            <div className="project-card" key={index}>
                <div className="title">{value.title}</div>
                <div className="sub-title">{value.subTitle}</div>
                <p className="description">{value.description}</p>
                <div className="tags d-flex flex-wrap gap-2">
                  {
                    value.tags.map((tag,tagId) => (
                        <div className="tag" key={tagId}>{tag}</div>
                      )
                    )
                  }
                </div>
                <div className="d-flex justify-content-between mt-3 flex-wrap links-container">
                  <a className="project-link d-flex align-items-center justify-content-center text-decoration-none text-center rounded-4 py-1 px-3" href={value.demoLinks}>
                    <img className='me-2' src={linkIcon} alt='icon'/>
                    <span>{lang.projects_33}</span>
                  </a>
                  <a className="github-link text-decoration-none text-center rounded-4 py-1" href={value.gitHubLink}>
                    <img src={githubIcon}  alt="icon"/>
                  </a>
                </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
