'use client'
import Link from 'next/link'
import React, { useState } from 'react'

const Nav = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
  return (
    <nav className="navbar navbar-expand-lg py-0 fixed-top">
      <div className="container h-100">
        <div className="navbar-custom h-100 d-flex justify-content-between align-items-center w-100">
          <div className="menu">
            <img src="hamburger.svg" onClick={() => setIsMenuOpen(!isMenuOpen)}/>
          </div>
          <div className="logo">
            <img src="logo.svg"/>
          </div>
          <div className="nav-list">
            <ul className="list-unstyled d-flex align-items-center flex-md-row justify-content-center gap-3 m-0 text-white">
              <li><Link className="nav-link" href='/dashboard'>HOME</Link></li>
              <li><Link className="nav-link" href='/dashboard/headphones'>HEADPHONES</Link></li>
              <li><Link className="nav-link" href='/dashboard/speakers'>SPEAKERS</Link></li>
              <li><Link className="nav-link" href='/dashboard/earphones'>EARPHONES</Link></li>
            </ul>
          </div>
          <div className="cart">
            <img src="carts.svg"/>
          </div>
        </div>
        <div className={`responsive-nav-list h-100 w-100 py-4 ${isMenuOpen ? "d-flex justify-content-center align-items-center" : "d-none"}`}>
          <ul className="list-unstyled d-flex flex-column align-items-center justify-content-center gap-3 m-0 text-white">
            <li><Link className="nav-link" href='/dashboard'>HOME</Link></li>
            <li><Link className="nav-link" href='/dashboard/headphones'>HEADPHONES</Link></li>
            <li><Link className="nav-link" href='/dashboard/speakers'>SPEAKERS</Link></li>
            <li><Link className="nav-link" href='/dashboard/earphones'>EARPHONES</Link></li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Nav