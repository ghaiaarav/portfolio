import GlobeButton from "@/components/GlobeButton";
import HomeSkinViewerLazy from "@/components/HomeSkinViewerLazy";
import McButton from "@/components/McButton";
import SplashText from "@/components/SplashText";
import TitleLogo from "@/components/TitleLogo";
import { getPortfolio } from "@/lib/portfolio";

export default function MainMenu() {
  const { splashTexts, resume } = getPortfolio();

  return (
    <main className="main-menu">
      <div className="menu-column">
        <div className="logo-area">
          <TitleLogo>
            <SplashText texts={splashTexts} />
          </TitleLogo>
        </div>

        <div className="menu-buttons">
          <McButton href="/projects" labelDefault="Projects" labelHover="Software & Math Builds" />
          <McButton href="/experience" labelDefault="Experience & Research" labelHover="Work, Labs & Papers" />
          <McButton href="/activities" labelDefault="Extracurriculars" labelHover="Clubs & Activities" />
          <div className="menu-buttons__row menu-buttons__row--split">
            <GlobeButton href={resume.url} />
            <McButton href="/options" labelDefault="Options..." labelHover="About" size="half" />
            <McButton
              href="https://www.youtube.com/watch?v=xvFZjo5PgG0"
              labelDefault="Surprise Me!"
              labelHover="Click if you dare"
              size="half"
              external
            />
          </div>
        </div>
      </div>
      <HomeSkinViewerLazy />
    </main>
  );
}
