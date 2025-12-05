function MenuItems({ title, description, image, price }) {
  return (
    <div className="max-w-xs overflow-hidden  rounded-lg shadow-sm bg-gray-800">
      <div className="px-4 py-2">
        <h1 className="text-xl font-bold text-gray-800 uppercase dark:text-white">
          {title}
        </h1>

        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          {description}
        </p>
      </div>

      <img className="object-cover w-full h-58 mt-2" src={image} alt={title} />

      <div className="flex items-center justify-between px-4 py-2 bg-gray-900">
        <h1 className="text-lg font-bold text-white">Ksh {price}</h1>

        <button className="px-2 py-1 text-xs font-semibold cursor-pointer text-white uppercase transition-colors duration-300 transform bg-blue-700 rounded hover:bg-gray-200 focus:bg-gray-400 focus:outline-none">
          Order Now
        </button>
      </div>
    </div>
  );
}

export default MenuItems;
