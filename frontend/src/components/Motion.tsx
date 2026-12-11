"use client";

import {motion, useReducedMotion} from "framer-motion";
import type {ReactNode} from "react";

export function Reveal({children, className, delay=0, y=28}: {children:ReactNode; className?:string; delay?:number; y?:number}) {
  const reduce = useReducedMotion();
  return <motion.div className={className} initial={reduce?false:{opacity:0,y}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:0.18}} transition={{duration:0.75,delay,ease:[0.22,1,0.36,1]}}>{children}</motion.div>;
}

export function HeroMotion({children, className}: {children:ReactNode; className?:string}) {
  const reduce = useReducedMotion();
  return <motion.div className={className} initial={reduce?false:{opacity:0,y:34}} animate={{opacity:1,y:0}} transition={{duration:1,ease:[0.22,1,0.36,1]}}>{children}</motion.div>;
}

export function Drift({children, className, duration=8, delay=0}: {children?:ReactNode; className?:string; duration?:number; delay?:number}) {
  const reduce = useReducedMotion();
  return <motion.div className={className} animate={reduce?undefined:{y:[0,-13,0],rotate:[0,2,0]}} transition={{duration,delay,repeat:Infinity,ease:"easeInOut"}}>{children}</motion.div>;
}

export function KineticWord({children, className}: {children:ReactNode; className?:string}) {
  const reduce = useReducedMotion();
  return <motion.span className={className} initial={reduce?false:{opacity:0,y:"105%"}} animate={{opacity:1,y:0}} transition={{duration:0.9,delay:0.18,ease:[0.22,1,0.36,1]}}>{children}</motion.span>;
}
