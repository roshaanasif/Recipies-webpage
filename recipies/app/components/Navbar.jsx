

function Navbar() {
    return (
   <nav className="w-full flex justify-between items-center bg-linear-to-r from-amber-500 to-orange-500 px-10 py-4 shadow-md">

  <h1 className="text-2xl font-bold text-white tracking-wide">
    Recipes Center
  </h1>

  <div className="flex gap-8 text-white font-medium">
    <a href="#" className="hover:text-black transition duration-300">
      Home
    </a>

    <a href="#" className="hover:text-black transition duration-300">
      About
    </a>

    <a href="#" className="hover:text-black transition duration-300">
      Services
    </a>

    <a href="#" className="hover:text-black transition duration-300">
      Team
    </a>

    {/* <button className="bg-black text-white px-4 py-1 rounded-md hover:bg-white hover:text-black transition duration-300">
      Login
    </button> */}
  </div>

</nav>

    )
} 

export default Navbar;