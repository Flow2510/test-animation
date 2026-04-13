import { useRef } from 'react'
import './App.scss'
import DualWrapper from './components/dualwrapper/dualwrapper'
import Header from './components/header/header'
import Hero from './components/hero/hero'
import Intro from './components/intro/intro'
import Gallery from './components/gallery/gallery'
import ScrollDriven from './components/scrolldriven/scrolldriven'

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
      <section style={{ height: "100vh", position: "relative", background: "white"}}>

      </section>
    </>
  )
}

export default App
