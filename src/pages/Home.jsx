import React from 'react'
import Hero from '../components/Hero'
import FeatureDestination from '../components/FeatureDestination'
import ExplusiveOffers from '../components/ExplusiveOffers'
import Testimonial from '../components/Testimonial'
import NewsLetter from '../components/NewsLetter'

function Home() {
  return (
    <>
        <Hero />
        <FeatureDestination />
        <ExplusiveOffers />
        <Testimonial/>
        <NewsLetter />
    </>
  )
}

export default Home