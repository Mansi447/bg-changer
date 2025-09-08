import React from "react";
import { useState } from "react";
import "./App.css";


function App() {
  const [color,setColor]=useState("olive");
  return (
    <div className="w-full h-screen " 
    style={{backgroundColor:color}}>
      <div className="h-screen flex items-center justify-center">
  <h1 className="font-bold underline text-3xl text-white text-center">
    CLICK ON BUTTONS TO SEE MAGIC :)
  </h1>
</div>
      <div className=" fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
        <div className="flex flex-wrap justiy-center gap-3 shadow-lg rounded-2xl px-3 py-2 bg-white">
          <button className="px-4 rounded-full outline-none text-white py-1" style={{backgroundColor:"red"}}
          onClick={()=>{setColor("red")}}
          >Red</button>
            <button className="px-4 rounded-full outline-none text-white py-1" style={{backgroundColor:"green"}}
               onClick={()=>{setColor("green")}}
            >Green</button>
              <button className="px-4 rounded-full outline-none text-white py-1" style={{backgroundColor:"blue"}}
                 onClick={()=>{setColor("Blue")}}
              >Blue</button>
                <button className="px-4 rounded-full outline-none text-white py-1" style={{backgroundColor:"pink"}}
                onClick={()=>{setColor("Pink")}}
                >Pink</button>
                  <button className="px-4 rounded-full outline-none text-white py-1" style={{backgroundColor:"Purple"}}
                  onClick={()=>{setColor("Purple")}}
                  >Purple</button>
                   
                    <button className="px-4 rounded-full outline-none text-white py-1" style={{backgroundColor:"black"}}
                    onClick={()=>{setColor("Black")}}
                    >Black</button>
                     <button className="px-4 rounded-full outline-none text-white py-1" style={{backgroundColor:"Yellow"}}
                    onClick={()=>{setColor("Yellow")}}
                    >Yellow</button>
                    <button className="px-4 rounded-full outline-none text-white py-1" style={{backgroundColor:"Orange"}}
                    onClick={()=>{setColor("Orange")}}
                    >Orange</button>
        </div>
      </div>
    
    </div>
  );
}

export default App;
