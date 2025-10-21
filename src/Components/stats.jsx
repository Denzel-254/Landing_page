function Stats() {
    return (
        <div className="grid grid-cols-1 divide-y divide-orange-500 md:grid-cols-3 md:divide-y-0 md:divide-x divide-orange-300 gap-6 text-center my-10 mx-auto md:w-3/4 bg-gray-800/50 py-10 rounded-xl md:backdrop-blur-5xl">
            <div className="text-center text-orange-300 font-bold ">
                <span className="text-4xl">50K +</span>
                <br />
                Events Booked
            </div>
            <div className="text-center text-orange-300 font-bold  ">
                <span className="text-4xl">30K +</span>
                <br />
                Active Users
            </div>
            <div className="text-center text-orange-300 font-bold  ">
                <span className="text-4xl">100 +</span>
                <br />
                Events Covered
            </div>
        </div>
    );
}

export default Stats;