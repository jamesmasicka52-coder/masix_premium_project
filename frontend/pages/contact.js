import axios from "axios";
import { useState } from "react";

export default function Contact(){
  const [msg,setMsg]=useState("");

  const send=async()=>{
    await axios.post("http://localhost:5000/contact",{message:msg});
    alert("Message sent");
  }

  return (
    <div>
      <h1>Contact MASIX</h1>
      <input onChange={e=>setMsg(e.target.value)} placeholder="Message"/>
      <button onClick={send}>Send</button>
      <a href="https://wa.me/254793587867">WhatsApp</a>
    </div>
  )
}