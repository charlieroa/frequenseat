import About from "@/containers/About";
import Footer from "@/containers/Footer";
import Hero from "@/containers/Hero";
import Loader from "@/containers/Loader";
import Navbar from "@/containers/Navbar";
import Numbers from "@/containers/Numbers";
import Partner from "@/containers/Partner";
import Head from "next/head";

import Image from "next/image";

import icon from "@/assets/img/hero/icon.svg"
import lottie from "@/assets/lotties/Frequent_ICONO.json"


import { useEffect, useRef, useState } from "react";

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { ScrollToPlugin } from "gsap/dist/ScrollToPlugin";

import { ReactLenis, useLenis } from 'lenis/react'

import SplitType from 'split-type'
import { Player } from "@lottiefiles/react-lottie-player";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

export default function Home() {

  const [showLLoader, setShowLLoader] = useState(false)
  const [showIcon, setShowIcon] = useState(false)

  const rootRef = useRef();

  // Smooth Scroll
  const lenisRef = useRef();

  useEffect(() => {
    function update(time) {
      lenisRef.current?.lenis?.raf(time * 1000)
    }

    gsap.ticker.add(update)

    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(update)
    }
  })

  useLenis(() => {
    // called every scroll
    ScrollTrigger.update()
  })


  useEffect(() => {
    let ctx = gsap.context(() => {

      const mm = gsap.matchMedia();

      document.querySelectorAll('.scrolltoAbout').forEach((item) => {
        item.addEventListener('click', () => {
          gsap.to(window, { duration: 1, scrollTo: "#about" });
        })
      })

      document.querySelectorAll('.scrolltoPartner').forEach((item) => {
        item.addEventListener('click', () => {
          gsap.to(window, { duration: 1, scrollTo: { y: "#partner-with-us", offsetY: 100 } });
        })
      })

      document.querySelectorAll('.scrolltoContact').forEach((item) => {
        item.addEventListener('click', () => {
          gsap.to(window, { duration: 1, scrollTo: "#contact" });
        })
      })

      // Words Up

      SplitType.create('.wordsUpHero', { types: 'words' })
      SplitType.create('.wordsUp', { types: 'words' })

      const org_html = document.querySelectorAll(".word");

      org_html.forEach((word) => {
        const new_html = "<span class='word-text'>" + word.innerHTML + "</span>";
        word.innerHTML = new_html
      })

      const wordsUp = gsap.utils.toArray(".wordsUp");

      wordsUp.forEach((container) => {
        const words = container.querySelectorAll('.word-text')

        gsap.to(words, {
          y: 0,
          opacity: 1,
          stagger: 0.05,
          delay: 0.5,
          duration: .1,
          ease: "power1.out",
          scrollTrigger: {
            trigger: container,
            start: "50% bottom",
            // markers: true
          }
        })

      })

      // Loader

      const wordsUpHero = document.querySelector(".wordsUpHero");
      const wordsHero = wordsUpHero.querySelectorAll('.word-text')

      var tlLoader = gsap.timeline()

      setShowLLoader(true)

      tlLoader.to(".loader-wrapper", {
        duration: 1.5,
        ease: "power2.out",
        yPercent: -100,
        delay: 11,
        onComplete: () => {
          document.querySelector("body").classList.add("scroll-active")
        },
      }, ">")

      setTimeout(function () {
        setShowLLoader(false)
        // setShowIcon(true)
      }, 11500);

      tlLoader.to(wordsHero, {
        y: 0,
        opacity: 1,
        stagger: 0.05,
        delay: 0,
        duration: .1,
        ease: "power1.out",
      }, "<20%")

      // tlLoader.to(".navbar-wrapper", {
      //   opacity: 1,
      //   duration: 1,
      //   delay: 1,
      // }, ">")

      tlLoader.to(".hero-description", {
        opacity: 1,
        y: 0,
        duration: 1,
        delay: 0,
      }, ">")

      // Slide In - Scroll

      const slideInEl = gsap.utils.toArray(".gsapSlideInScroll")

      slideInEl.forEach((item) => {
        gsap.to(item, {
          opacity: 1,
          y: 0,
          duration: 2,
          delay: 0.5,
          ease: "power4.out",
          scrollTrigger: {
            trigger: item,
            start: "50% bottom",
            // markers: true
          }
        })
      })

      // Fade In - Scroll

      const fadeInEl = gsap.utils.toArray(".gsapFadeInScroll")

      fadeInEl.forEach((item) => {
        gsap.to(item, {
          opacity: 1,
          duration: 2,
          delay: 0.5,
          ease: "power4.out",
          scrollTrigger: {
            trigger: item,
            start: "50% bottom",
            // markers: true
          }
        })
      })

      // Hide Navbar 

      gsap.to(['.navbar-wrapper'], {
        opacity: 0,
        scrollTrigger: {
          trigger: ".footer-wrapper",
          start: "top bottom", // the default values
          end: "top 75%",
          scrub: true,
          // markers: true,
        },
      })

      mm.add("(max-width: 1030px)", () => {
        gsap.to([".float-icon-wrapper"], {
          opacity: 0,
          scrollTrigger: {
            trigger: ".footer-wrapper",
            start: "top bottom", // the default values
            end: "top 75%",
            scrub: true,
            // markers: true,
          },
        })
      });


      // Navbar Items color 

      ScrollTrigger.create({
        trigger: ".hero-wrapper .hero-content",
        start: "top 5%", // the default values
        end: "bottom top",
        // markers: true,
        onEnter: () => {
          console.log("enter")
          const btn = document.querySelectorAll(".links-wrapper button")

          btn.forEach((item) => {
            item.style.color = "black"
          })
        },

        onLeave: () => {
          const btn = document.querySelectorAll(".links-wrapper button")

          btn.forEach((item) => {
            item.style.color = "#BEB4AB"
          })
        },

        onEnterBack: () => {
          const btn = document.querySelectorAll(".links-wrapper button")

          btn.forEach((item) => {
            item.style.color = "black"
          })
        },

        onLeaveBack: () => {
          const btn = document.querySelectorAll(".links-wrapper button")

          btn.forEach((item) => {
            item.style.color = "#BEB4AB"
          })
        },
      });


      ScrollTrigger.create({
        trigger: ".partner-wrapper",
        start: "top 5%", // the default values
        end: "bottom top",
        // markers: true,
        onEnter: () => {
          console.log("enter")
          const btn = document.querySelectorAll(".links-wrapper button")

          btn.forEach((item) => {
            item.style.color = "black"
          })
        },

        onLeave: () => {
          const btn = document.querySelectorAll(".links-wrapper button")

          btn.forEach((item) => {
            item.style.color = "#BEB4AB"
          })
        },

        onEnterBack: () => {
          const btn = document.querySelectorAll(".links-wrapper button")

          btn.forEach((item) => {
            item.style.color = "black"
          })
        },

        onLeaveBack: () => {
          const btn = document.querySelectorAll(".links-wrapper button")

          btn.forEach((item) => {
            item.style.color = "#BEB4AB"
          })
        },
      });




      const footerInputs = document.querySelectorAll(".input-wrapper")


      ScrollTrigger.create({
        trigger: '.footer-wrapper form',
        start: "bottom bottom",
        end: 'bottom bottom',
        // markers: true,
        onEnter: () => {

          setTimeout(function () {
            footerInputs.forEach((item) => {
              item.classList.add("active")
            })
          }, 500);


        }
      });


      //Parallax sections

      gsap.to(".panel-one", {
        y: "400px",

        ease: "none",
        scrollTrigger: {
          trigger: '.panel-one',
          start: "bottom bottom",
          end: 'bottom top',
          scrub: true,
          // markers: true
        }
      })


    }, rootRef);
    return () => ctx.revert();
  }, [])


  useEffect(() => {
    const elemento = document.querySelector(".float-icon-wrapper");

    elemento.addEventListener("mouseover", () => {
      console.log("El mouse está sobre el elemento");
      setShowIcon(true)
    });

    elemento.addEventListener("mouseout", () => {
      console.log("El mouse salió del elemento");
      setShowIcon(false)
    });
  }, [])

  return (
    <>
      <Head>
        <title>Frequent Seat</title>
        <meta name="description" content="Music is our meeting place and we have a seat waiting for you." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <ReactLenis root ref={lenisRef} autoRaf={false}>
        <div ref={rootRef}>
          <main>

            <h1 className="sr-only">Frequent Seat</h1>
            <h2 className="sr-only">Music is our meeting place and we have a seat waiting for you.</h2>


            <Loader showLLoader={showLLoader} />


            <Navbar />

            <a href="https://open.spotify.com/playlist/6HSgPZdMx8ZCQ6iugg1LSC?si=kJSzlXo6SFeOoQyWExQvDw" target="_blank" rel="noopener noreferrer">
              <div className="float-icon-wrapper">
                {
                  showIcon ?
                    <Player
                      autoplay={true}
                      keepLastFrame={true}
                      src={lottie}
                      speed={1}
                    />
                    :
                    <Image src={icon} alt="Frequent Seat Icon" />
                }

                {/* <Image src={icon} alt="Frequent Seat Icon" /> */}
              </div>
            </a>

            <div className="panel-one">
              <Hero />
              <About />
              <Numbers />
            </div>


            <div className="panel-two">
              <Partner />
              <Footer />
            </div>

          </main>

        </div>
      </ReactLenis>
    </>
  );
}
