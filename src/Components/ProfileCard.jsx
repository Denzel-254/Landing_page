import { BsBookmark } from "react-icons/bs";
import { AiFillStar } from "react-icons/ai";
import { FaCheckCircle } from "react-icons/fa";
import { FiMail } from "react-icons/fi";

function ProfileCard() {
  return (
    <div className="max-w-sm mx-auto bg-white rounded-3xl shadow-md p-4">
      <div className="rounded-2xl overflow-hidden relative">
        <img
          src="/lucy.jpg"
          alt="Profile"
          className="w-full h-64 object-cover"
        />

        <button className="absolute top-4 right-4 bg-white/70 backdrop-blur-md p-2 rounded-full shadow">
          <BsBookmark className="text-xl" />
        </button>
      </div>

      <div className="mt-4">
        <h2 className="text-xl font-semibold flex items-center gap-1">
          Lucy Wairimu
          <FaCheckCircle className="text-blue-500 text-lg" />
        </h2>

        <p className="text-gray-600 text-sm mt-1">
          I’m a Software Engineer who focuses on building softwares that solve
          real world problems.
        </p>

        <div className="flex justify-between items-center mt-4 text-sm">
          <div className="flex flex-col items-center flex-1">
            <AiFillStar className="text-orange-400 text-2xl" />
            <span className="font-semibold">4.8</span>
            <span className="text-gray-500">Rating</span>
          </div>

          <div className="w-px h-12 bg-gray-300" />

          <div className="flex flex-col items-center flex-1">
            <span className="font-semibold">$45k+</span>
            <span className="text-gray-500">Earned</span>
          </div>

          <div className="w-px h-12 bg-gray-300" />

          <div className="flex flex-col items-center flex-1">
            <span className="font-semibold">$50/hr</span>
            <span className="text-gray-500">Rate</span>
          </div>
        </div>

        <button className="w-full cursor-pointer bg-black text-white mt-5 py-3 rounded-full font-medium flex items-center justify-center gap-2">
          <FiMail className="text-lg" />
          Get In Touch
        </button>
      </div>
    </div>
  );
}

export default ProfileCard;
