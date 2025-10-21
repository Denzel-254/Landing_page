function Hero() {
    return (
        <div className="container ml-4 md:ml-10">
            <div className="flex justify-center my-6 mx-5 md:text-left">
                <img src="/src/assets/two.jpg" width="400px" height="400px" alt="" className="rounded-bl-6xl rounded-tr-6xl md:absolute md:top-0 md:right-0 md:rounded-none md:h-150 md:-z-1 md:w-1/2" />
            </div>
            <div>
                <h1 className="text-6xl font-bold text-orange-300 my-4 mx-4 md:w-150 mt-15">Welcome to TechVerse and book your Events with us</h1>
                <p className="text-xl text-gray-200 my-4 mx-4 md:my-7 md:w-100">Your Gateway to Tech Events. Never miss any event again. We assure you the best experience.</p>
                <button className="bg-orange-300 text-white animate-pulse px-6 py-3 rounded-full hover:bg-orange-500 my-6 mx-4 cursor-pointer">Book Now</button>
            </div>
        </div>
    )
}

export default Hero