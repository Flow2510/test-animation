import { useRef } from 'react'
import './App.scss'
import DualWrapper from './components/dualwrapper/dualwrapper'
import Header from './components/header/header'
import Hero from './components/hero/hero'
import Intro from './components/intro/intro'
import Gallery from './components/gallery/gallery'
import ScrollDriven from './components/scrolldriven/scrolldriven'
import HoverGallery from './components/hovergallery/hovergallery'
import Carousel from './components/carousel/carousel'

function App() {
  const sectionBref = useRef(null)

  return (
    <>
      <Header />
      <Hero />
      <DualWrapper sectionBref={sectionBref}/>
      <Intro sectionBref={sectionBref} />
      <Gallery />
      <ScrollDriven />
      <HoverGallery />
      <Carousel />
    </>
  )
}

export default App
