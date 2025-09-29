
import { useState } from "react";
import { MdOutlineMenu } from "react-icons/md";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-purple-100 shadow-md border-b border-gray-100">
      <nav className="px-8 py-4 flex justify-between items-center">
      
        <h1 className="font-bold text-xl flex items-center">CS — Ticket System</h1>

        
        <div className="hidden md:flex items-center gap-6">
          {["Home", "FAQ", "Changelog", "Blog", "Download", "Contact"].map((item) => (
            <a
              key={item}
              href="#"
              className="text-gray-600 hover:bg-green-400 p-2 h-7 rounded hover:text-white flex items-center"
            >
              {item}
            </a>
          ))}
          <button className="bg-purple-500 h-[40px] w-[150px] flex items-center justify-center text-white px-3 py-1 rounded-md hover:shadow-lg hover:shadow-gray-500">
            + New Ticket
          </button>
        </div>

       
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            <MdOutlineMenu className="text-2xl text-gray-700" />
          </button>
        </div>
      </nav>

     
      <div
        className={`md:hidden bg-purple-50 overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-[300px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col items-start gap-4 px-8 py-4">
          {["Home", "FAQ", "Changelog", "Blog", "Download", "Contact"].map((item) => (
            <a
              key={item}
              href="#"
              className="text-gray-600 hover:bg-purple-400 hover:text-white w-full px-2 py-1 rounded-md"
            >
              {item}
            </a>
          ))}
          <button className="bg-gradient-to-tr from-[#632EE3] to-[#9F62F2] text-white px-3 py-1 rounded-md w-full text-center">
            + New Ticket
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
