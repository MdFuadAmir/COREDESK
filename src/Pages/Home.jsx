import Bento from "../Components/Bento";
import Contact from "../Components/Contact";
import CTA from "../Components/CTA";
import FAQ from "../Components/FAQ";
import FeaturesSection from "../Components/Features";
import Hero from "../Components/Hero";
import RoleSection from "../Components/RoleSection";
import Stats from "../Components/Stats";
import Testimonials from "../Components/Testimonials";
import Workflow from "../Components/Workflow";
const Home = () => {
    return (
        <div>
            <Hero/>
            <FeaturesSection/>
            <Workflow/>
            <Bento/>
            <RoleSection/>
            <Testimonials/>
            <Stats/>
            <FAQ/>
            <CTA/>
            <Contact/> 
        </div>
    );
};

export default Home;