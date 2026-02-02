import Doctors from "../components/Doctors";
import Hero from "../components/Hero";
import Services from "../components/Services";
import WhoWeAre from "../components/WhoWeAre";
import SymptomTreatments from "../components/SymptomTreatments";
import BangalorePresence from "../components/BangalorePresence";
import RecoveryStories from "../components/RecoveryStories";
import LatestBlogsSection from "../components/LatestBlogsSection";
import GetInTouchSection from "../components/GetInTouchSection";

function Home() {
    return (
        <>
            <Hero />
            <WhoWeAre />
            <Services />
            <SymptomTreatments />
            <Doctors />
            <BangalorePresence />
            <RecoveryStories />
            <LatestBlogsSection />
            <GetInTouchSection />
        </>
    )
}
export default Home;