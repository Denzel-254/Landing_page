function Header() {
    return (
        <div>
            <header className="bg-orange-300 shadow-md p-4 text-center rounded-4xl my-4 mx-4 text-white font-bold  ">
                <nav>
                    <a href="#home" className="hover:text-orange-500 mx-5 ">Home</a>
                    <a href="#about" className="hover:text-orange-500 mx-5">Events</a>
                    <a href="#contact" className="hover:text-orange-500 mx-5">Blogs</a>
                </nav>
            </header>

        </div>
    )


}

export default Header