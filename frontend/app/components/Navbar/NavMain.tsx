"use client"

import React, { useState, useRef } from "react"
import "@/public/styles/hamburger.css"
import { gsap, useGSAP } from "@/app/libs/gsap"
import Link from "next/link"

const links = [
  { href: "/", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Skills" },
  { href: "#media", label: "Projects" },
  { href: "#contact", label: "Contact" },
]

const NavMain = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)
  const menuRef = useRef(null)
  const overlayRef = useRef(null)
  const contentRef = useRef(null)
  const quoteRef = useRef(null)
  const projectBoxRef = useRef(null)

  useGSAP(() => {
    const tl = gsap.timeline({
      defaults: { ease: "expo.inOut" },
      onComplete: () => setIsAnimating(false),
    })

    tl.clear()
    setIsAnimating(true)

    // Responsive dimensions
    const vw = window.innerWidth
    const vh = window.innerHeight
    const isLandscapeMobile = vw < 1024 && vh < 500
    const isMobile = vw < 768 && !isLandscapeMobile

    let menuWidth = "91.5vw"
    let menuHeight = "85vh"

    if (isLandscapeMobile) {
      menuWidth = "calc(100vw - 32px)"
      menuHeight = "calc(100vh - 32px)"
    } else if (isMobile) {
      menuWidth = "calc(100vw - 32px)"
      menuHeight = "85vh"
    }

    if (isOpen) {
      // Opening animation
      tl.set(menuRef.current, { autoAlpha: 1 })
      tl.to(menuRef.current, { display: "flex", transform: "translateY(0)", width: menuWidth, height: menuHeight, duration: 0.8 }, 0)
        .to(overlayRef.current, { autoAlpha: 1, duration: 0.8 }, 0)
        .to(contentRef.current, { opacity: 1, duration: 0.3 }, 0.3)
        .fromTo(
          menuRef.current.querySelectorAll("li"),
          { y: 32, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.08, duration: 0.6, ease: "expo.out" },
          0.5
        )
        .fromTo(
          quoteRef.current,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.6 },
          0.65
        )
        .fromTo(
          projectBoxRef.current,
          { opacity: 0, scale: 0.92 },
          { opacity: 1, scale: 1, duration: 0.5, ease: "expo.out" },
          0.55
        )
    } else {
      // Closing animation
      tl.to(menuRef.current, { transform: "translateY(-2px)", width: "54px", height: "54px", duration: 0.65, ease: "expo.inOut" }, 0)
        .to(quoteRef.current, { opacity: 0, y: 28, duration: 0.35, ease: "expo.inOut" }, 0)
        .to(contentRef.current, { opacity: 0.1, duration: 0.25, ease: "expo.inOut" }, 0)
        .to(projectBoxRef.current, { opacity: 0, scale: 0.92, duration: 0.35, ease: "expo.inOut" }, 0)
        .to(
          menuRef.current.querySelectorAll("li"),
          { y: 40, opacity: 0, stagger: 0.07, duration: 0.45, ease: "expo.inOut" },
          0
        )
        .to(overlayRef.current, { autoAlpha: 0, duration: 0.5, ease: "expo.inOut" }, 0)
        .set(menuRef.current, { display: "none", autoAlpha: 0, clearProps: "transform,width,height" }, "+=0.05")
    }
  }, [isOpen])

  const handleToggle = () => {
    if (!isAnimating) {
      setIsOpen(!isOpen)
    }
  }

  const handleLinkEnter = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const stacks = event.currentTarget.querySelectorAll(".nav-link-letter-stack")
    if (!stacks.length) return

    gsap.to(stacks, {
      yPercent: -110,
      duration: 0.5,
      ease: "expo.inOut",
      stagger: 0.02,
      overwrite: "auto",
      force3D: true,
    })
  }

  const handleLinkLeave = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const stacks = event.currentTarget.querySelectorAll(".nav-link-letter-stack")
    if (!stacks.length) return

    gsap.to(stacks, {
      yPercent: 0,
      duration: 0.5,
      ease: "expo.out",
      stagger: 0.02,
      overwrite: "auto",
      force3D: true,
    })
  }

  return (
    <>
      {/* Overlay */}
      <div
        ref={overlayRef}
        className="overlay fixed top-0 left-0 w-screen bg-[var(--color-foreground)]/10 opacity-0 z-[90]"
        onClick={handleToggle}
        style={{ pointerEvents: isOpen ? "auto" : "none", height: "100dvh", minHeight: "100vh" }}
      ></div>

      {/* Hamburger Button */}
      <div className="fixed p-3 top-4 right-4 sm:top-6 sm:right-6 lg:top-8 lg:right-16 z-[99] rounded button-glass-dark bg-[var(--color-foreground)]">
        <label className="hamburger">
          <input type="checkbox" checked={isOpen} onChange={handleToggle} />
          <svg viewBox="0 0 32 32">
            <path
              className="line line-top-bottom"
              d="M27 10 13 10C10.8 10 9 8.2 9 6 9 3.5 10.8 2 13 2 15.2 2 17 3.8 17 6L17 26C17 28.2 18.8 30 21 30 23.2 30 25 28.2 25 26 25 23.8 23.2 22 21 22L7 22"
            ></path>
            <path className="line" d="M7 16 27 16"></path>
          </svg>
        </label>
      </div>

      {/* Expanding Nav Menu */}
      <div
        ref={menuRef}
        className="navMenu scrollable hidden fixed top-4 right-4 sm:top-6 sm:right-6 lg:top-8 lg:right-16 overflow-hidden backdrop-blur-md bg-[var(--color-foreground)] shadow-lg z-[100]"
        style={{ width: "54px", height: "54px", opacity: 0, visibility: "hidden" }}
      >
        <div
          ref={contentRef}
          className="scrollable flex flex-col landscape:flex-row md:flex-row items-center h-full gap-0 landscape:gap-2 md:gap-4 lg:gap-8 opacity-0 overflow-y-auto overflow-x-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          style={{ minWidth: "100%" }}
        >
          {/* Navigation Links */}
          <div className="w-full landscape:w-[35%] md:w-[35%] lg:w-[27%] shrink-0 landscape:h-full md:h-full center my-8 landscape:my-0 md:my-0">
            <ul className="flex flex-col items-start justify-center  gap-7 sm:gap-8 landscape:gap-5 md:gap-10 lg:gap-12 landscape:h-full md:h-full text-3xl sm:text-4xl md:text-4xl lg:text-5xl xl:text-6xl px-6 sm:px-8 landscape:px-6 md:px-8 lg:px-8 py-6 sm:py-10 landscape:py-4 md:py-12 lg:py-16 font-medium text-[var(--color-background)]">
              {links.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={handleToggle}
                    onMouseEnter={handleLinkEnter}
                    onMouseLeave={handleLinkLeave}
                    className="nav-link"
                  >
                    <span className="relative inline-flex overflow-hidden leading-none" style={{ height: "1.25em" }}>
                      <span
                        className="nav-link-inner flex flex-col translate-y-0"
                        style={{ willChange: "transform", lineHeight: 1, transform: "translateY(0%)" }}
                      >
                        <span className="flex leading-none gap-[0.02em]">
                          {label.split("").map((char, idx) => (
                            <span
                              key={`grp-${href}-${idx}`}
                              className="nav-link-letter-group inline-flex overflow-hidden"
                              style={{ height: "1em", lineHeight: 1 }}
                            >
                              <span
                                className="nav-link-letter-stack flex flex-col"
                                style={{ transform: "translateY(0%)", willChange: "transform" }}
                              >
                                <span className="nav-link-letter block leading-none">{char}</span>
                                <span className="nav-link-letter block leading-none">{char}</span>
                              </span>
                            </span>
                          ))}
                        </span>
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Right-side tagline */}
          <div className="flex flex-1 flex-col landscape:flex-row md:flex-row w-full landscape:h-full md:h-full items-center justify-center text-lg text-[var(--color-background)] opacity-70">
            <div className="flex flex-col landscape:h-full md:h-full w-full landscape:justify-around md:justify-around gap-6 landscape:gap-2 md:gap-4 lg:gap-0">
              <div className="w-full center px-6 landscape:px-4 md:px-6 lg:px-0 landscape:h-full md:h-full">
                <div ref={quoteRef} className="w-full md:w-[90%] lg:w-[70%] max-w-[38ch] text-[clamp(1rem,1.5vw,1.85rem)] md:text-[clamp(1.3rem,2vw,2.4rem)] leading-relaxed opacity-0 translate-y-4">
                  "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptates aliquam voluptatum quos tempore hic, dolor blanditiis expedita iusto quod assumenda."
                </div>
              </div>
              <div className="w-full px-6 landscape:px-4 md:px-6 lg:px-0 landscape:h-full md:h-full landscape:relative md:relative pb-6 landscape:pb-0 md:pb-6 lg:pb-0">
                <div ref={projectBoxRef} className="menuProjectBox scrollable"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default NavMain
