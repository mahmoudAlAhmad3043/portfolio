import { useIsMobile } from 'src/utils/index'

export default function Footer({lang}) {
  const t = !useIsMobile(768)
  return (
    <div className="bg-footer p-3">
      <div className={(t ? "justify-content-between" : "justify-content-center") + " container w-100 d-flex flex-wrap text-center align-items-center py-2 gap-2 footer-container"}>
        <div>{lang.footer_1}</div>
        <div className="navbar-nav flex-row justify-content-center column-gap-2 flex-wrap">
            <a className="nav-item nav-link" href="#/home">{lang.footer_2}</a>
            <a className="nav-item nav-link" href="#/about">{lang.footer_3}</a>
            <a className="nav-item nav-link" href="#/skills">{lang.footer_4}</a>
            <a className="nav-item nav-link" href="#/projects">{lang.footer_5}</a>
            <a className="nav-item nav-link" href="#/contact">{lang.footer_6}</a>
          </div>
      </div>
    </div>
  );
}
