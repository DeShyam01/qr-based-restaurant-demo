import "../../styles/SeasonalSpecial.css"

import Hero from '../../components/Hero/Hero.jsx';
import HotMenu from '../../components/HotMenu/HotMenu.jsx';
import About from '../../components/About/About.jsx';


export default function Home() {
  return (
    <>
      <Hero />
      <HotMenu />
      <About />
    </>
  )
}