import { Outlet } from "react-router";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import DarkMode from "../Utils/Darkmode";


const Root = () => {
    return (
        <div>
            <Navbar/>
            <Outlet/>
            <DarkMode/>
            <Footer/>
        </div>
    );
};

export default Root;