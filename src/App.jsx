import React from "react"
import { Outlet } from "react-router-dom"
import Navbar from "./components/Navbar/Navbar"
import Footer from "./components/Footer/Footer"
import ScrollToTop from "./scrollToTop"
function App() {
  return (
    <>
    <ScrollToTop/>
    <div className="theme-clue min-h-screen">
      <Navbar/>
      <div className="theme-white">
        <Outlet/>
      </div>
      <Footer/>
    </div>
    </>
  )
}

export default App
