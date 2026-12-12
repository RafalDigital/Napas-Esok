import { RiTelegram2Line } from "@remixicon/react";
import { RiArrowRightLongLine } from "@remixicon/react";
import { Minimize } from "lucide-react";
import { Maximize } from "lucide-react";
import { useState } from "react";
import { useRef } from "react";


export default function Arduino() {
    const siPongiContainer = useRef(null);
    const [isSiPongiFull, setIsSiPongiFull] = useState(false);
    const [isSiPongiIntractive, setIsSiPongiIntractive] = useState(false);


    const toggleSiPongiFull = () => {
        if(!document.fullscreenElement) {
            siPongiContainer.current?.requestFullscreen()
            setIsSiPongiFull(true)
        } else {
            document.exitFullscreen();
            setIsSiPongiFull(false)
        }
    }

    return(
        <>
            <div className="w-full max-w-7xl mx-auto">
                <span className="font-inter block font-semibold text-xs text-red-300 tracking-widest mb-2">PERANGKAT ARDUINO</span>
                <h1 className="font-plusJktSans font-bold text-4xl mb-3">Simulasi sensor & alarm dini</h1>
                <p className="font-inter text-lg/8 font-light text-neutral-400 max-w-3xl">Simulasi perangkat Arduino yang membaca data suhu secara berkala, mengaktifkan alarm suara saat terdeteksi potensi kebakaran hutan, dan meneruskan peringatan ke bot Telegram..</p>

                <div ref={siPongiContainer} onMouseLeave={() => setIsSiPongiIntractive(false)} className={`bg-neutral-800/60 border border-neutral-700 ${isSiPongiFull ? 'rounded-none w-screen h-screen flex flex-col justify-center items-center bg-neutral-950 p-0 m-0 border-none' : 'rounded-lg'} overflow-clip my-6 relative`}>
                    <button title="fullscreen" onClick={toggleSiPongiFull} className="absolute z-10 right-2 top-2 p-1.5 text-xs font-medium text-white bg-neutral-700 hover:bg-neutral-600 rounded-md transition-colors flex items-center gap-1.5 cursor-pointer">
                        {isSiPongiFull ? <Minimize/> : <Maximize/>}
                    </button>
                    {!isSiPongiIntractive && (
                        <div onClick={() => setIsSiPongiIntractive(true)} className="absolute inset-0 z-10 bg-black/40 backdrop-blur-[2px] flex items-center justify-center cursor-pointer transition-opacity">
                        <span className="bg-neutral-900/90 text-white text-xs px-3 py-2 rounded-lg border border-neutral-700 shadow-md">
                            Klik untuk mengaktifkan simulasi
                        </span>
                        </div>
                    )}
                    <SipongiMap isFull={isSiPongiFull}/>
                </div>
                <HowWork/>
                <HowUse/>

            </div>
        </>
    )
}

function SipongiMap({ isFull }) {

  return (
    <div className={`relative w-full overflow-hidden ${isFull ? 'h-full' : 'md:h-[calc(100vh-150px)] md:min-h-[400px] max-md:aspect-video'}`}> 
      <iframe
        src="https://wokwi.com/projects/481486342390309889"
        className="absolute inset-0 size-full border-0"
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
};

function HowWork() {
    return(
        <>
            <div className="w-full max-w-7xl mx-auto mt-20">
                <h1 className="font-plusJktSans font-bold text-4xl mb-3">Bagaimana cara kerjanya?</h1>
                <p className="font-inter text-lg/8 font-light text-neutral-400 max-w-3xl">Sistem kami tidk hanya bersifat reaktif menunggu api muncul, tetapi bekerja dengan konsep Preventif dan Responsif 3 Tingkat (Aman, Waspada, Bahaya):</p>
                <div className="flex max-md:flex-col gap-6 mt-8">
                    <div className="p-6 bg-neutral-800/60 border border-neutral-700 rounded-lg text-white">
                        <p className="font-inter text-sm font-light text-neutral-400">PERTAMA</p>
                        <h1 className="font-plusJktSans font-bold text-xl mt-2">Deteksi Multi-Sensor: Kami meggabungkan sensor Kelembapan Tanah dan DHT22 untuk mendeteksi kekeringan lahan sejak dini, dipadukan dengan sensor Asap MQ-2 dan Infrared Flame Sensor untuk mendeteksi percikan api dalam hitungan milidetik.</h1>
                    </div>
                    <div className="p-6 bg-neutral-800/60 border border-neutral-700 rounded-lg text-white">
                        <p className="font-inter text-sm font-light text-neutral-400">KEDUA</p>
                        <h1 className="font-plusJktSans font-bold text-xl mt-2">Eksekusi Otomatis Lokal: Begitu kondisi bahaya terdeteksi, sistem langsung menyalakan alarm lokal (Buzzer, LED, LCD) sekaligus mengaktifkan Relay mesin pompa air secara otomatis tanpa menunggu perintah manusia.</h1>
                    </div>
                    <div className="p-6 bg-neutral-800/60 border border-neutral-700 rounded-lg text-white">
                        <p className="font-inter text-sm font-light text-neutral-400">KETIGA</p>
                        <h1 className="font-plusJktSans font-bold text-xl mt-2">Kontrol Dua Arah & Keamanan Berlapis (Hybrid Access): Perangkat terhubung via Wi-Fi ke Bot Telegram dengan pembagian hak akses, masyarakat umum bisa memantau status hutan secara terbuka, sementara kendali tombol pompa air hanya dikunci untuk Admin Petugas Terdaftar.</h1>
                    </div>
                </div>
            </div>
        </>
    )
}

function HowUse() {
    return(
        <>
            <div className="w-full max-w-7xl mx-auto mt-20">
                <h1 className="font-plusJktSans text-center font-bold text-4xl mb-3">Bagaimana cara mencoba simulasinya?</h1>
                <div className="flex max-md:flex-col gap-6 mt-8">
                    <div className="p-6 bg-neutral-800/60 border border-neutral-700 rounded-lg text-white">
                        <p className="font-inter text-sm font-light text-neutral-400">STEP 1</p>
                        <h1 className="font-plusJktSans font-bold text-lg mt-2">Ikuti Bot Telegram yang telah disediakan untuk menerima notifikasi (<a href="https://t.me/alarm_hutan_01_bot" className="cursor-pointer text-neutral-500 transition-all hover:text-neutral-300 font-inter font-medium"> @alarm_hutan_01_bot</a> ).</h1>
                    </div>
                    <div className="p-6 bg-neutral-800/60 border border-neutral-700 rounded-lg text-white">
                        <p className="font-inter text-sm font-light text-neutral-400">STEP 2</p>
                        <h1 className="font-plusJktSans font-bold text-lg mt-2">Buka simulasi Arduino kami di dalam kotak tersebut.</h1>
                    </div>
                    <div className="p-6 bg-neutral-800/60 border border-neutral-700 rounded-lg text-white">
                        <p className="font-inter text-sm font-light text-neutral-400">STEP 3</p>
                        <h1 className="font-plusJktSans font-bold text-lg mt-2">Jalankan simulasi dengan menekan tombol mulai (Play)</h1>
                    </div>
                </div>
                <div className="flex max-md:flex-col gap-6 mt-6">
                    <div className="p-6 flex-1 bg-neutral-800/60 border border-neutral-700 rounded-lg text-white">
                        <p className="font-inter text-sm font-light text-neutral-400">STEP 4</p>
                        <h1 className="font-plusJktSans font-bold text-lg mt-2">Tunggu hingga simulasi menjalankan seluruh proses.</h1>
                    </div>
                    <div className="p-6 flex-3 bg-neutral-800/60 border border-neutral-700 rounded-lg text-white">
                        <p className="font-inter text-sm font-light text-neutral-400">STEP 5</p>
                        <h1 className="font-plusJktSans font-bold text-lg mt-2">Terima notifikasi otomatis melalui Telegram. Bot akan mengirimkan pemberitahuan ketika kondisi simulasi memenuhi skenario deteksi. Pada simulasi ini, sistem juga akan mengaktifkan pompa secara otomatis sebagai bagian dari demonstrasi mekanisme penanganan dini.</h1>
                    </div>
                </div>
            </div>
        </>
    )
}