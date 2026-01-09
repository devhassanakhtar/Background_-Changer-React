import { useState } from "react"

const colorNames = [ "black", "Orange", "DodgerBlue", "MediumSeaGreen", "Gray", "SlateBlue", "Violet"];

const Buttons = () => {


    const [color, setColor] = useState("Tomato");

 const divStyle = {backgroundColor: color};

  return (
    <div className="h-screen" style={divStyle}>
        <h1 className="text-center text-white font-bold text-5xl py-8">Change Background Color</h1>
        <div className="flex gap-4 justify-center items-center">
            {colorNames.map((colorName)=>(
            <button 
            className="text-xl text-white border px-8 rounded-4xl active:scale-98 cursor-pointer hover:scale-97 transition-all py-2"
            style={{backgroundColor: colorName}}
                onClick={() => setColor(colorName)} 
                key={colorName}>
                     {colorName}
            </button>
        ))}
        </div>
        
    </div>

  )
}

export default Buttons
