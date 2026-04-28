import { LuWallet } from "react-icons/lu";
import { MdOutlineLocalGroceryStore } from "react-icons/md";
import { Link} from "react-router-dom";

const Navbar = () => {



  return (
    <nav className="w-full flex items-center gap-8 text-gray-500 px-8 border py-4 border-b-gray-300 ">
      <Link className="flex gap-2 items-center hover:text-black" to="/" >
        <LuWallet />
        Wallet Dashboard
      </Link>
      <Link className="flex gap-2 items-center hover:text-black" to="/checkout" >
        <MdOutlineLocalGroceryStore />
        Checkout
      </Link>
    </nav>
  );
};

export default Navbar;
