import { useState } from "react";

function Toggler() {
  const [isOn, setIsOn] = useState(false);

  const toggleLight = () => {
    setIsOn(!isOn);
  };

  return (
    <div
      className={`h-screen flex flex-col items-center justify-center ${
        isOn ? "bg-white" : "bg-black"
      }`}
    >
      <p className="text-xl mb-4 text-gray-500">
        Status: {isOn ? "It is Bright" : "It is Dark"}
      </p>

      <button
        onClick={toggleLight}
        className="px-6 py-3 rounded-lg cursor-pointer bg-blue-500 text-white font-semibold"
      >
        {isOn ? "Turn Off" : "Turn On"}
      </button>
    </div>
  );
}

export default Toggler;
