import { ChevronDown } from "lucide-react";
import { X } from "lucide-react";
import { Search } from "lucide-react";
import { useRef } from "react";
import { useState } from "react";


const faqsData = [
  {
    id: 1,
    title: "Apa tujuan utama dibuatnya website Nafas Esok?",
    content:
      "Website Nafas Esok dibuat sebagai media edukasi dan pusat informasi mengenai kebakaran hutan dan lahan (karhutla). Melalui website ini, kami ingin meningkatkan kesadaran masyarakat serta menyediakan informasi pemantauan karhutla yang dapat diakses dengan mudah.",
    category: "Tentang Website",
  },
  {
    id: 2,
    title: "Dari mana sumber data yang ditampilkan pada peta pemantauan Nafas Esok?",
    content:
      "Data yang ditampilkan pada peta pemantauan Nafas Esok bersumber dari SiPongi dan IQAir. Kedua sumber tersebut digunakan untuk menyajikan informasi terkait pemantauan karhutla dan kualitas udara.",
    category: "Peta Pemantauan",
  },
  {
    id: 3,
    title: "Apakah data pada peta pemantauan Nafas Esok diperbarui secara real-time?",
    content:
      "Data yang menjadi sumber peta pemantauan berasal dari SiPongi dan IQAir yang menyediakan pembaruan informasi secara berkala dan mendekati real-time. Namun, data tersebut tidak selalu mencerminkan kondisi di lapangan secara akurat karena adanya keterbatasan dalam proses pemantauan.",
    category: "Peta Pemantauan",
  },
  {
    id: 4,
    title: "Mengapa informasi pada peta terkadang berbeda dengan kondisi di lapangan?",
    content:
      "Perbedaan tersebut dapat terjadi karena data pemantauan memiliki keterbatasan, baik dari segi teknologi, cakupan wilayah, maupun waktu pembaruan. Oleh karena itu, informasi yang ditampilkan pada peta tidak selalu menggambarkan kondisi lapangan secara langsung.",
    category: "Peta Pemantauan",
  },
  {
    id: 5,
    title: "Apakah peta pemantauan Nafas Esok dapat dijadikan acuan resmi dalam penanganan karhutla?",
    content:
      "Tidak. Peta pemantauan pada website Nafas Esok hanya berfungsi sebagai media informasi dan edukasi. Informasi yang ditampilkan tidak dimaksudkan sebagai pengganti sistem pemantauan resmi maupun laporan dari pihak berwenang.",
    category: "Peta Pemantauan",
  },
  {
    id: 6,
    title: "Apakah prototype alat pendeteksi karhutla Nafas Esok sudah dapat digunakan secara langsung?",
    content:
      "Belum. Alat pendeteksi karhutla yang diperkenalkan oleh Nafas Esok masih berada dalam tahap prototype dan pengembangan. Oleh karena itu, alat tersebut belum dapat digunakan sebagai perangkat pendeteksi karhutla secara langsung di lapangan.",
    category: "Inovasi",
  },
  {
    id: 7,
    title: "Apakah hasil deteksi dari prototype alat merupakan data kebakaran yang sebenarnya?",
    content:
      "Tidak. Hasil yang ditampilkan oleh prototype saat ini masih berupa simulasi menggunakan data yang telah ditentukan dan dikonfigurasi di dalam kode program. Dengan demikian, hasil tersebut belum berasal dari pengukuran kondisi lingkungan secara langsung.",
    category: "Inovasi",
  },
  {
    id: 8,
    title: "Apakah informasi dan data yang ditampilkan di Nafas Esok dapat dijadikan referensi pembelajaran?",
    content:
      "Ya. Informasi dan data yang tersedia di website Nafas Esok dapat dimanfaatkan sebagai referensi awal untuk pembelajaran dan menambah wawasan mengenai karhutla. Namun, pengguna tetap disarankan untuk memperhatikan sumber informasi serta keterbatasan data yang disajikan.",
    category: "Tentang Website",
  },
  {
    id: 9,
    title: "Bagaimana cara memberikan masukan atau menghubungi tim Nafas Esok?",
    content:
      "Apabila memiliki pertanyaan, saran, kritik, atau ingin memberikan masukan terkait website Nafas Esok, kamu dapat menghubungi kami melalui akun Instagram resmi @napasesok.",
    category: "Tentang Website",
  },
];

export default function FullFaq() {
    const [searchValue, setSearchValue] = useState("");
    const inputRef = useRef("")
    const keyword = searchValue.trim().toLocaleLowerCase();

    const filteredFaqs = faqsData.filter((faq) => {
        const question = faq.title.toLocaleLowerCase();
        const answer = faq.content.toLocaleLowerCase();

        return (
            question.includes(keyword) || answer.includes(keyword)
        )
    })

    const clearInput = () => {
        setSearchValue("");
        inputRef.current.focus();
    }

    const searchInput = () => {
        inputRef.current.focus();
    }

    return(
        <>
            <header className="mb-12 border-b border-neutral-800 pb-12 flex flex-col gap-2 items-center">
                <span className="block text-xs w-fit px-3 py-1 font-plusJktSans font-bold border border-neutral-600 rounded-2xl mb-4">Frequently Asked Questions</span>
                <h1 className="text-6xl/18 font-plusJktSans font-bold mb-4">Pertanyaan yang Sering Diajukan</h1>
                <p className="text-lg text-center text-neutral-400 font-inter max-w-2xl">Temukan jawaban dari pertanyaan seputar Nafas Esok di sini.</p>
                <div className="mt-6 w-1/2 max-md:w-full flex items-center gap-4 py-4 px-5 bg-neutral-800/60 border border-neutral-700 rounded-lg text-white">
                    <Search onClick={searchInput} className="cursor-pointer transition-all hover:text-neutral-500"/>
                    <input ref={inputRef} value={searchValue} onChange={(e) => {setSearchValue(e.target.value)}} className="w-full flex-1 border-0 outline-0 ring-0 focus:border-0 focus:outline-0 focus:ring-0" type="text" placeholder="Cari pertanyaan atau jawaban..." />
                    <button onClick={clearInput} className="cursor-pointer transition-all hover:text-neutral-500"><X/></button>
                </div>
            </header>
            <div className="w-full max-w-5xl mx-auto pb-10">
                {filteredFaqs.map((faq) => (
                    <AccordionCard title={faq.title} content={faq.content}/>
                ))}
            </div>
        </>
    )
}

function AccordionCard({ title, content, defaultOpen = false }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="py-4 border-b border-neutral-700 transition-colors duration-200 ">
      <h1 className="font-plusJktSans font-medium text-lg">
        <button type="button" onClick={() => setIsOpen(!isOpen)} aria-expanded={isOpen} className="flex w-full items-center justify-between text-left cursor-pointer focus:outline-none">
          <span>{title}</span>
          <ChevronDown className={`${isOpen ? "rotate-180" : "rotate-0"} transition-all`} size={12}/>
        </button>
      </h1>

      <div className={`grid transition-all duration-300 ease-out ${isOpen ? "grid-rows-[1fr] opacity-100 mt-5" : "grid-rows-[0fr] opacity-0 mt-0"}`}>
        <div className="overflow-hidden text-neutral-400">
            {content}
        </div>
      </div>
    </div>
  );
}