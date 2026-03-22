"use client"

import React, { useRef } from 'react'
import { gsap, useGSAP } from '@/app/libs/gsap';

const DynamicProfile = () => {
    const profileRef = useRef(null);

    useGSAP(() => {
        const tl = gsap.timeline({ delay: 1 });

        // Step 1: Intro resize animation
        tl.fromTo(profileRef.current, 
            {
                width: "200px",
                height: "200px",
            }, 
            {
                width: "60px",
                height: "60px",
                duration: 1.75,
                ease: "expo.inOut",
            }
        );

        // Step 2: Move down after resize completes
        tl.to(profileRef.current, {
            y: 100, // move down by 100px
            duration: 1.2,
            ease: "power2.out",
        });

        // Step 3 (optional): Add bounce or fade effect
        tl.to(profileRef.current, {
            y: 80, // slight bounce back up
            duration: 0.6,
            ease: "bounce.out",
        });
    });

    return (
        <div 
            ref={profileRef} 
            className='center bg-white/90 rounded-4xl min-w-[60px] min-h-[60px] w-[200px] h-[200px] glass-effect dynamicProfile' 
        />
    )
}

export default DynamicProfile
