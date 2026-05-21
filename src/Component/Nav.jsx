import React from 'react'
import navLogo from "../assets/bg-header-desktop.svg"
import Hero from './Hero.jsx'

const Nav = () => {
  return (
    <div>
      <div className="bg-cyan-600 h-fit w-fit">
        <img src={navLogo} alt="" />
      </div>

      <Hero/>
    </div>
  );
}

export default Nav