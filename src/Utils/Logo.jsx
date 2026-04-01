import image1 from "../assets/logo/lightlogo.png";
import image2 from "../assets/logo/darklogo.png";
import { Link } from "react-router";

const Logo = () => {
  return (
    <Link to={"/"}>
      {/* Light Mode Logo */}
      <img
        src={image1}
        alt="logo"
        className="w-32 cursor-pointer hover:scale-110 duration-300 block dark:hidden"
      />

      {/* Dark Mode Logo */}
      <img
        src={image2}
        alt="logo"
        className="w-32 cursor-pointer hover:scale-110 duration-300 hidden dark:block"
      />
    </Link>
  );
};

export default Logo;
