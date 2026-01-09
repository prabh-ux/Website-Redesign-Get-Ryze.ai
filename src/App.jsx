import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './HomePage/Home'
import Header from './Components/Header'
import Footer from './Components/Footer'
import { Route,Routes } from 'react-router'
import CaseStudies from './CaseStudies/CaseStudies'
import CaseStudyDetail from './CaseStudies/components/CaseStudyDetail'
import InsightsDetail from './CaseStudies/components/InsightsDetail'
import Story from './StoryPage/Story'
import ScrollToTop from './Components/ScrollToTop'
function App() {





  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900 relative overflow-hidden">
      {/* Animated background gradient orbs */}
      {/* <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-purple-500/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-violet-500/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-fuchsia-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '3s' }}></div>
      </div> */}
      <ScrollToTop/>
      <Header/>
      <Routes>
        <Route element={<Home />} path='/'/>
        <Route element={<CaseStudies />} path='/case-studies'/>
        <Route element={<CaseStudyDetail />} path='/case-studies/:params'/>
        <Route element={<InsightsDetail />} path='/blog/:params'/>
        <Route element={<Story />} path='/ourStory'/>
      </Routes>
      <Footer/>
    </div>
  )
}

export default App
