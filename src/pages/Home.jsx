import React from 'react'
import Header from '../components/Header'
import SpecailityMenu from '../components/SpecailityMenu'
import TopDoctors from '../components/TopDoctors'
import Banner from '../components/Banner'

const Home = () => {
  return (
    <div>
      <Header/>
      <SpecailityMenu/>
      <TopDoctors/>
      <Banner/>
    </div>
  )
}

export default Home
