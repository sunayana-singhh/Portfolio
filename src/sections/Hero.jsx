import React from "react";
import { words } from "../constants/index.js";
import Button from "../components/Button.jsx"
import HeroExperience from "../components/HeroModels/HeroExperience.jsx";
import AnimatedCounter from "../components/AnimatedCounter.jsx";
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const Hero = () => {
  useGSAP(() => {
    gsap.fromTo(
      ".hero-text h1",
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.2,
        duration: 1,
        ease: "power2.inOut",
      }
    );
  });

    return (
        <section id="hero" className="relative overflow-hidden">
            <div className="absolute top-0 left-0 z-10">
                <img src="/images/bg.png" alt="background" />
            </div>

            <div className="hero-layout">
                {/* LEFT: HERO CONTENT */}
                <header className="flex flex-col justify-center md:w-full md:px-20 px-5 w-3/5">
                    <div className="flex flex-col gap-7">
                        <div className="hero-text">
                            <h1>
                                Shaping
                                <span className="slide">
                  <span className="wrapper">
                    {words.map((word) => (
                        <span
                            key={word.text}
                            className="flex items-center md:gap-3 gap-1 pb-2"
                        >
                        <img
                            src={word.imgPath}
                            alt={word.text}
                            className="xl:size-12 md:size-10 size-7 md:p-2 p-1 rounded-full bg-white-50"
                        />
                        <span>{word.text}</span>
                      </span>
                    ))}
                  </span>
                </span>
                            </h1>

                            <h1>into Real Projects</h1>
                            <h1>That Deliver Results</h1>
                        </div>

                        {/* ✅ Paragraph moved OUTSIDE <h1> */}
                        <p className="text-white-50 md:text-xl relative z-10 pointer-events-none">
                            Hi, I'm Sunayana, a developer based in Bengaluru with a passion
                            for code.
                        </p>

                        <a 
                        //smooth scroll code
                            onClick={(e) => {
                                e.preventDefault();
                                
                                const target = document.getElementById('counter');
                                
                                if(target) {
                                    const offset = window.innerHeight * 0.15;
                                    
                                    const top = target.getBoundingClientRect().top + window.scrollY - offset;
                                    
                                    window.scrollTo({ top, behavior: 'smooth' });
                                }
                            }}
                            href="#counter"
                            className="cursor-pointer"
                        >
                            <Button 
                                className="md:w-48 md:h-14 w-36 h-10 small"
                                id="button"
                                text="See my Work"
                            />
                        </a>
                    </div>
                </header>

                {/* RIGHT: 3D MODEL */}
                <div className="w-2/5 hero-3d-wrapper">
                    <HeroExperience />
                </div>
            </div>
            <AnimatedCounter />
        </section>
    );
};

export default Hero;