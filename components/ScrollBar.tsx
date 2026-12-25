'use client';
import {motion,useScroll,useSpring} from 'framer-motion';
export default function ScrollBar(){const {scrollYProgress}=useScroll();const sx=useSpring(scrollYProgress);return <motion.div className="sbar" style={{scaleX:sx}}/>}
