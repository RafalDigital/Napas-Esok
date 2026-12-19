import { RiHtml5Fill } from "@remixicon/react";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import FullFaq from "./sub-pages/FullFaq";
import { RiCss3Fill } from "@remixicon/react";
import { RiJavascriptFill } from "@remixicon/react";
import { RiReactjsFill } from "@remixicon/react";
import { RiTailwindCssFill } from "@remixicon/react";

export default function Faq() {
    return(
        <>
            <Navbar/>
            <div className="min-h-[100dvh] bg-background flex items-start">
                <main className="flex-1 overflow-auto max-lg:pt-40 pt-32 px-6 md:px-12">
                    <FullFaq/>
                    <div className="flex flex-col items-center pb-20">
                        <h1 className="text-2xl text-center font-plusJktSans font-bold mt-4 mb-2">Fondasi Teknologi Website</h1>
                        <p className="text-lg text-center text-neutral-400 font-inter max-w-2xl mb-6">Teknologi yang menjadi fondasi di balik website ini.</p>
                        <span className="block text-xs w-fit px-3 py-1 font-plusJktSans font-bold border border-neutral-600 rounded-2xl mb-4">Bahasa Pemograman</span>
                        <div className="flex flex-wrap justify-center gap-6">
                            <div className="px-6 py-3 bg-[#F54927] flex gap-2 rounded-lg">
                                <RiHtml5Fill/>
                                HTML 5
                            </div>
                            <div className="px-6 py-3 bg-[#264de4] flex gap-2 rounded-lg">
                                <RiCss3Fill/>
                                CSS 3
                            </div>
                            <div className="px-6 py-3 bg-[#F0DB4F] flex gap-2 rounded-lg text-neutral-600">
                                <RiJavascriptFill/>
                                JavaScript
                            </div>
                        </div>
                        <span className="block text-xs w-fit px-3 py-1 font-plusJktSans font-bold border border-neutral-600 rounded-2xl mt-6 mb-4">Framework</span>
                        <div className="flex flex-wrap justify-center gap-6">
                            <div className="px-6 py-3 bg-[#863BFF] flex gap-2 rounded-lg text-white">
                                Vite
                            </div>
                            <div className="px-6 py-3 bg-[#61DBFB] flex gap-2 rounded-lg text-neutral-600">
                                <RiReactjsFill/>
                                React JS
                            </div>
                            <div className="px-6 py-3 bg-[#06B6D4] flex gap-2 rounded-lg">
                                <RiTailwindCssFill/>
                                Tailwind CSS
                            </div>
                        </div>
                        <span className="block text-xs w-fit px-3 py-1 font-plusJktSans font-bold border border-neutral-600 rounded-2xl mt-6 mb-4">Library</span>
                        <div className="flex flex-wrap justify-center gap-6">
                            <div className="px-6 py-3 bg-[#0AE448] flex gap-2 rounded-lg text-neutral-950">
                                GSAP
                            </div>
                            <div className="px-6 py-3 bg-[#1A2947] flex gap-2 rounded-lg text-white">
                                Remix Icons
                            </div>
                            <div className="px-6 py-3 bg-[#F56565] flex gap-2 rounded-lg text-white">
                                Lucide Icons
                            </div>
                        </div>
                    </div>
                </main>
            </div>
            <Footer/>
        </>
    )
}