import {useLayoutEffect,useRef} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
export default function useReveal(options={}){const scope=useRef(null);useLayoutEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const ctx=gsap.context(()=>{gsap.from('[data-reveal]',{y:36,opacity:0,duration:.9,stagger:.1,ease:'power3.out',scrollTrigger:{trigger:scope.current,start:'top 82%',once:true},...options})},scope);return()=>ctx.revert()},[]);return scope}
