import { RiArrowRightLongLine } from "@remixicon/react";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import AirVisual from "./sub-pages/AirVisual";
import Hotspot from "./sub-pages/Hotspot";
import { useNavigate } from 'react-router-dom';


export default function Monitoring() {
    const navigate = useNavigate();

    return(
        <>
            <Navbar/>
            <div className="min-h-[100dvh] bg-background flex items-start">
                <main className="flex-1 overflow-auto max-lg:pt-40 pt-32 px-6 md:px-12">
                    <header className="mb-12 border-b border-neutral-800 pb-12">
                        <span className="block text-xs w-fit px-3 py-1 font-plusJktSans font-bold border border-neutral-600 rounded-2xl mb-4">Pantau</span>
                        <h1 className="text-6xl/18 font-plusJktSans font-bold mb-4">Pantau udara di sekitarmu</h1>
                        <p className="text-lg text-neutral-400 font-inter max-w-2xl">Lihat kualitas udara tiap provinsi, wilayah yang pernah tertutup asap, dan di mana titik api terdeteksi.</p>
                    </header>
                    <section className="pb-20"><Hotspot/></section>    
                    <section className="pb-6"><AirVisual/></section>
                    <div className="p-6 text-white pb-12 text-center max-w-3xl flex flex-col items-center mx-auto">
                        <h1 className="font-plusJktSans font-bold text-xl mb-2">Siap mencoba inovasi berupa simulasi dari kami?</h1>
                        <p className="font-inter text-md/8 font-light text-neutral-400 mb-4">Lihat bagaimana inovasi kami dapat menampilkan data suhu dan membunyikan alarm saat kebakaran muncul sebelum membesar.</p>
                        <a onClick={() => navigate('/Inovasi')} className="px-5 py-2.5 flex gap-2 w-fit cursor-pointer border border-red-400 bg-[#EF4444] font-inter font-medium text-sm rounded-lg hover:bg-[#EF4444]/80 transition-all group">Coba Sekarang <RiArrowRightLongLine className="group-hover:translate-x-1.5 transition-all"/></a>
                    </div>   
                </main>
            </div>
            <Footer/>
        </>
    )
}

