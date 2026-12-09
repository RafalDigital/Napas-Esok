import { RiArrowRightLongLine } from "@remixicon/react";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import Arduino from "./sub-pages/Arduino";
import { useNavigate } from 'react-router-dom';


export default function Simulation() {
    const navigate = useNavigate();

    return(
        <>
            <Navbar/>
            <div className="min-h-[100dvh] bg-background flex items-start">
                <main className="flex-1 overflow-auto max-lg:pt-40 pt-32 px-6 md:px-12">
                    <header className="mb-12 border-b border-neutral-800 pb-12">
                        <span className="block text-xs w-fit px-3 py-1 font-plusJktSans font-bold border border-neutral-600 rounded-2xl mb-4">Inovasi</span>
                        <h1 className="text-6xl/18 font-plusJktSans font-bold mb-4">Simulasi deteksi dini karhutla</h1>
                        <p className="text-lg text-neutral-400 font-inter max-w-2xl">Simulasi perangkat Arduino yang memantau data suhu, membunyikan alarm saat kebakaran terdeteksi, dan mengirim peringatan ke bot Telegram.</p>
                    </header>
                    <section className="pb-20"><Arduino/></section>    
                </main>
            </div>
            <Footer/>
        </>
    )
}

