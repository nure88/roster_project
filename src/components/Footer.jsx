import { FaFacebook, FaLinkedin, FaTwitter } from "react-icons/fa";
import { MdEmail } from "react-icons/md";


const Footer = () => {
  return (
    <div className="bg-black text-white w-full mt-4">
      
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 py-10  border-b-1 border-white">
          
          <div className="text-center md:text-left">
            <h2 className="font-bold text-lg mb-2">CS — Ticket System</h2>
            <p className="text-sm">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo
              numquam unde cupiditate totam distinctio veniam recusandae quo,
              commodi omnis voluptas!
            </p>
          </div>

          <div className="text-center md:text-left space-y-1">
            <h2 className="font-semibold mb-2">Company</h2>
            <p>About Us</p>
            <p>Our Mission</p>
            <p>Contact Sales</p>
          </div>

          <div className="text-center md:text-left space-y-1">
            <h2 className="font-semibold mb-2">Services</h2>
            <p>Products & Service</p>
            <p>Customer Stories</p>
            <p>Download Apps</p>
          </div>

          <div className="text-center md:text-left space-y-1">
            <h2 className="font-semibold mb-2">Information</h2>
            <p>Privacy</p>
            <p>Terms & Conditions</p>
            <p>Join Us</p>
          </div>

          <div className="text-center md:text-left space-y-2">
            <div className="flex items-center gap-2 justify-center md:justify-start">
              <FaFacebook size={20} />
              <p>@CS - Ticket System</p>
            </div>
            <div className="flex items-center gap-2 justify-center md:justify-start">
              <FaTwitter size={20} />
              <p>@CS - Ticket System</p>
            </div>
            <div className="flex items-center gap-2 justify-center md:justify-start">
              <FaLinkedin size={20} />
              <p>@CS - Ticket System</p>
            </div>
            <div className="flex items-center gap-2 justify-center md:justify-start">
              <MdEmail size={20} />
              <p>support@cst.com</p>
            </div>
          </div>

        </div>
    
      <div className="text-center p-6 hover:shadow-md">
        <span className="text-sm">&copy;2025 CS — Ticket System. All rights reserved</span>
      </div>
    </div>
  );
};

export default Footer;
