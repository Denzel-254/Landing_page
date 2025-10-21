import './App.css'
import Header from './Components/Header'
import Hero from './Components/Hero'
import Stats from './Components/stats'
import SectionWrapper from './Components/Sectionwrapper'

function App() {


  return (
    <>
      <Header />
      <Hero />
      <SectionWrapper className="bg-gray-300 rounded-xl my-10">
        <Stats />
      </SectionWrapper>
    </>
  )
}

export default App
