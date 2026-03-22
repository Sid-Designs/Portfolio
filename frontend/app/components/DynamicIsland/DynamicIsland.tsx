"use client"

import React, { useRef } from 'react'
import { gsap, useGSAP } from '@/app/libs/gsap';

const DynamicIsland = () => {
    const profileCntRef = useRef(null);
    const profileCapsuleRef = useRef(null);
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

        tl.to(profileCntRef.current, {
            y: 800,
            duration: 1.75,
            ease: "expo.inOut",
            onComplete: () => {
                gsap.set(profileCapsuleRef.current, { display: "flex" });
                gsap.set(profileCntRef.current, { height: "fit-content", backgroundColor: "transparent" });
                gsap.fromTo(profileCntRef.current, { y: 800 }, { y: 0, duration: 1.75, ease: "expo.inOut" });
            }
        });

    });
    return (
        <div ref={profileCntRef} className='center bg-whitesmoke fixed h-full bottom-0 w-full z-[999]'>
            <div className='center m-4 gap-2'>
                <div ref={profileCapsuleRef} className='hidden center px-4 py-4 bg-white/90 rounded-4xl min-w-[150px] min-h-[50px] button-glass'>
                    <div>Projects</div>
                </div>
                <div>
                    <div
                        ref={profileRef}
                        className='center bg-white/90 rounded-4xl min-w-[60px] min-h-[60px] w-[200px] h-[200px] glass-effect dynamicProfile'
                    />
                </div>
            </div>
        </div>
    )
}

export default DynamicIsland