import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import FullFaq from "./sub-pages/FullFaq";

export default function Faq() {
    return(
        <>
            <Navbar/>
            <div className="min-h-[100dvh] bg-background flex items-start">
                <main className="flex-1 overflow-auto max-lg:pt-40 pt-32 px-6 md:px-12">
                    <FullFaq/>
                </main>
            </div>
            <Footer/>
        </>
    )
}