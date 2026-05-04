import { motion } from "framer-motion";

export default function Home(){
  return (
    <div style={{background:"#0a0a0a",color:"white",height:"100vh",padding:"40px"}}>
      <motion.h1 initial={{opacity:0,y:50}} animate={{opacity:1,y:0}}>
        MASIX Premium Platform
      </motion.h1>
      <p>AI Integration | Web | Mobile | UI/UX</p>
    </div>
  )
}