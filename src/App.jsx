import React from 'react'
import Navbar from './components/Navbar'
import Banner from './components/Banner'
import SC from './components/SC'
import OBS from './components/OBS'
import Banner2 from './components/Banner2'
import OP from './components/OP'
import NPC from './components/NPC'
import WTS from './components/WTS'
import Footer from './components/Footer'

const App = () => {
  return (
    <div className='app-container'>
      <Navbar/>
      <Banner/>
      <SC />
      <OBS />
      <Banner2/>
      <OP />
      <NPC />
      <WTS />
      <Footer />
    </div>
  )
}

export default App
