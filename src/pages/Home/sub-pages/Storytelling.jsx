import { useRef } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from 'react-router-dom';

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP)

import KalimantanMap from "../../../assets/vectors/KalimantanMap";
import { ArrowDown } from "lucide-react";
import { BookOpen } from "lucide-react";
import { MoveRight } from "lucide-react";
import { Quote } from "lucide-react";
import { Radar } from "lucide-react";
import { ShieldCheck } from "lucide-react";

export default function StoryTelling() {
  const mainContainer = useRef(null);

  const dampakText = splitTextByWord('Asap karhutla tidak berhenti di lokasi api. Ia terbawa angin, masuk ke paru-paru, membuat anak-anak sulit belajar, menunda penerbangan, dan menekan ekonomi warga. Satwa kehilangan rumah, hutan melepas karbon yang tersimpan puluhan tahun, dan kabut menyeberangi batas negara. Yang tampak sebagai langit abu-abu adalah kerugian yang kita tanggung bersama.');

  useGSAP(() => {

    const matchMedia = gsap.matchMedia(mainContainer.current)

    matchMedia.add({
      isDesktop: "(min-width: 1024px)",
      isTablet: "(min-width: 768px) and (max-width: 1023px)",
      isMobile: "(max-width: 767px)"
    }, (context) => {
      const { isDesktop, isTablet } = context.conditions

      const mapHeroX = isDesktop ? '24vw' : '0vw'
      const mapHeroY = isDesktop ? '0vh' : isTablet ? '-18vh' : '-18vh'
      const mapHeroOpacity = 1
      const mapStoryX = isDesktop ? '-21vw' : '0vw'
      const mapStoryY = isDesktop ? '0vh' : isTablet ? '-18vh' : '-18vh'
      const mapStoryScale = isDesktop ? 0.95 : isTablet ? 1 : 1
      const mapIntroScale = isDesktop ? 1: isTablet ? 1 : 1
      const mapTop = isDesktop ? '' : isTablet ? '' : '8vw'

      gsap.set('.kalimantan-map path', { fill: 'rgba(255,255,255,0)', stroke: 'rgba(255,255,255,0.6)' })

      const introTl = gsap.timeline()

      introTl
        .from('.hero-glow', { opacity: 0, duration: 1.4 })
        .from('.hero-item', {
          opacity: 0,
          y: 30,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out"
        }, '<')
        .fromTo('.kalimantan-map',
          { x: mapHeroX, y: mapHeroY, opacity: 0, scale: 0.9 },
          { opacity: mapHeroOpacity, scale: mapIntroScale, duration: 1.2, top: mapTop },
          '<0.3'
        )

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.story-stage',
          start: 'top top',
          end: '+=4000',
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onLeaveBack: () => {
            gsap.set('.kalimantan-map', { opacity: mapHeroOpacity, x: mapHeroX, y: mapHeroY, scale: 1 });
            gsap.set('.kalimantan-map path', { fill: 'rgba(255,255,255,0)', stroke: 'rgba(255,255,255,0.6)' });
          }
        }
      });

      tl.to({}, { duration: 0.3 })
        .to('.hero-content', { opacity: 0, y: -40 })
        .to('.hero-glow', { opacity: 0 }, '<')
        .to('.kalimantan-map', { x: mapStoryX, y: mapStoryY, scale: mapStoryScale, opacity: 1, duration: 1, }, '<')

        .to('.kalimantan-map path', { fill: '#16A34A' })
        .to('.blue-dot', { attr: {r:400}}, '<')
        .to('.story-glow-1', { opacity: 0.55 }, '<')
        .to('.story-glow-2', { opacity: 0.45 }, '<')
        .fromTo('.step-awal', { opacity: 0, y: 30 }, { opacity: 1, y: 0 }, '<')
        .to({}, { duration: 1 })

        .to('.step-awal', { opacity: 0, y: -30 })
        .to('.brown-dot', { attr: {r:400}},)
        .to('.story-glow-1', { left: '-10%', top: '-15%', backgroundColor: '#C49A5A' }, '<')
        .to('.story-glow-2', { left: '65%', top: '60%', backgroundColor: '#C49A5A' }, '<')
        .fromTo('.step-kemarau', { opacity: 0, y: 30 }, { opacity: 1, y: 0 }, '<')
        .to({}, { duration: 1 })

        .to('.step-kemarau', { opacity: 0, y: -30 })
        .to('.red-dot', { attr: {r:400}},)
        .to('.story-glow-1', { left: '-8%', top: '0%', backgroundColor: '#EF4444' }, '<')
        .to('.story-glow-2', { left: '64%', top: '50%', backgroundColor: '#EF4444' }, '<')
        .fromTo('.step-api', { opacity: 0, y: 30 }, { opacity: 1, y: 0 }, '<')
        .to({}, { duration: 1 })

        .to('.step-api', { opacity: 0, y: -30 })
        .to('.dead-dot', { attr: {r:400}},)
        .to('.story-glow-1', { opacity: 0 }, '<')
        .to('.story-glow-2', { opacity: 0 }, '<')
        .fromTo('.smoke', { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 0.8, stagger: 0.1 }, '<')
        .fromTo('.step-asap', { opacity: 0, y: 30 }, { opacity: 1, y: 0 }, '<')
        .to({}, { duration: 1 })

        .to('.step-asap', { opacity: 0 })
        .to('.kalimantan-map', { opacity: 0 }, '<')

      gsap.fromTo('.dampak-word',{opacity: 0.4}, {
        opacity: 1,
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.dampak-section',
          start: 'top top',
          end: '+=1500',
          pin: true,
          scrub: true,
        }
      })

      gsap.from('.quote-item', {
        opacity: 0,
        y: 40,
        duration: 1,
        stagger: 0.15,
        scrollTrigger: {
          trigger: '.quote-section',
          start: 'top 65%',
        }
      });

      gsap.from('.solusi-item', {
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.12,
        scrollTrigger: {
          trigger: '.solusi-section',
          start: 'top 70%',
        }
      })
    })

    return () => matchMedia.revert();
  }, { scope: mainContainer })

  return(
    <>
      <div ref={mainContainer} id="StoryTelling" className="w-full text-zinc-50">

        <section className="story-stage relative w-full h-dvh">

          <div className="hero-glow w-[400px] h-[400px] rounded-full bg-redglow absolute blur-[150px] -top-10 -left-56 pointer-events-none"></div>
          <div className="hero-glow w-[400px] h-[400px] rounded-full bg-redglow absolute blur-[150px] -bottom-10 -right-44 pointer-events-none"></div>

          <div className="story-glow-1 opacity-0 absolute left-[68%] top-[-8%] w-[70vw] h-[70vw] md:w-[50vw] md:h-[50vw] lg:w-[36vw] lg:h-[36vw] rounded-full bg-blue-600 blur-[140px] pointer-events-none"></div>
          <div className="story-glow-2 opacity-0 absolute left-[-12%] top-[58%] w-[70vw] h-[70vw] md:w-[50vw] md:h-[50vw] lg:w-[36vw] lg:h-[36vw] rounded-full bg-blue-600 blur-[140px] pointer-events-none"></div>

          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="kalimantan-map relative w-[62vw] md:w-[50vw] lg:w-[36vw] max-w-[34rem] [&_svg]:h-auto">
              <KalimantanMap/>
              <div className="smoke opacity-0 absolute -left-[20%] top-[20%] w-full aspect-square rounded-full bg-neutral-600/80 blur-[90px]"></div>
              <div className="smoke opacity-0 absolute left-[20%] top-0 w-full aspect-square rounded-full bg-neutral-600/40 blur-[90px]"></div>
              <div className="smoke opacity-0 absolute left-[30%] top-[0%] w-[90%] aspect-square rounded-full bg-neutral-400 blur-[90px]"></div>
            </div>
          </div>

          <div className="hero-content absolute inset-0 z-20">
            <div className="max-w-7xl mx-auto h-screen flex items-end lg:items-center px-6 md:px-12 pb-[8vh] lg:pb-0">
              <div className="flex flex-col items-center lg:items-start text-center lg:text-left gap-4 lg:gap-5 w-full max-w-2xl mx-auto lg:mx-0">
                <h1 className="font-plusJktSans font-extrabold text-3xl sm:text-4xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight">
                  <span className="hero-item block text-red-500">Asap Hari Ini,</span>
                  <span className="hero-item block text-red-300">Taruhan Esok Pagi</span>
                </h1>
                <p className="hero-item font-inter font-medium text-sm md:text-xl lg:text-2xl text-neutral-400 max-w-md">Saat hutan dan lahan terbakar, dampaknya merembet ke kualitas udara dan masa depan bersama.</p>
                <div className="hero-item w-full flex flex-col md:flex-row md:justify-center lg:justify-start gap-3 md:gap-4 mt-2">
                  <a href="#dampak" className="w-full md:w-fit text-center px-6 py-3 rounded-lg border border-red-400 bg-red-500 font-plusJktSans font-semibold hover:bg-red-500/80 transition-all">Pelajari Dampaknya</a>
                  <Link to="/Pantau" className="w-full md:w-fit text-center px-6 py-3 rounded-lg border border-red-400/70 bg-red-500/10 text-red-300 font-plusJktSans font-semibold hover:bg-red-500/20 transition-all">Lihat Kualitas Udara</Link>
                </div>
                <div className="hero-item flex items-center gap-2 mt-6 lg:mt-10 text-neutral-500">
                  <span className="text-xs">Gulir ke bawah</span>
                  <ArrowDown className="w-4 h-4 animate-bounce"/>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute inset-0 z-10 pointer-events-none mt-36">
            <div className="max-w-7xl mx-auto h-screen flex flex-col max-lg:justify-end max-lg:items-center lg:justify-center lg:items-end px-6 md:px-12 pb-[10vh] lg:pb-0">
              <div className="relative w-full md:max-w-xl lg:max-w-none lg:w-[46%] h-[20rem] md:h-[22rem]">

                <div className="step-awal opacity-0 absolute inset-0 flex flex-col justify-start lg:justify-center items-center lg:items-start text-center lg:text-left gap-4">
                  <span className="w-fit px-3 py-1 rounded-full bg-blue-500 text-xs font-plusJktSans font-bold uppercase tracking-widest">Awal Mula</span>
                  <p className="font-inter font-medium text-base md:text-xl lg:text-2xl">Di bawah hutan Kalimantan, ada tanah yang menyimpan air ribuan tahun. Namanya gambut. Selama ia basah, api tak punya tempat berpijak. Lalu kanal-kanal digali untuk membuka lahan, dan airnya perlahan pergi.</p>
                </div>

                <div className="step-kemarau opacity-0 absolute inset-0 flex flex-col justify-start lg:justify-center items-center lg:items-start text-center lg:text-left gap-4">
                  <span className="w-fit px-3 py-1 rounded-full bg-neutral-100 text-neutral-900 text-xs font-plusJktSans font-bold uppercase tracking-widest">Kemarau</span>
                  <p className="font-inter font-medium text-base md:text-xl lg:text-2xl">Saat kemarau datang dan gambut yang kering menjadi bahan bakar. Satu api kecil cukup. Ia tidak selalu terlihat menyala: api merambat di bawah permukaan, membara berhari-hari, dan sulit dipadamkan.</p>
                </div>

                <div className="step-api opacity-0 absolute inset-0 flex flex-col justify-start lg:justify-center items-center lg:items-start text-center lg:text-left gap-4">
                  <span className="w-fit px-3 py-1 rounded-full bg-red-500 text-xs font-plusJktSans font-bold uppercase tracking-widest">Api Menyebar</span>
                  <p className="font-inter font-medium text-base md:text-xl lg:text-2xl">Api bisa dilokalisir, tetapi asapnya tidak. Ia naik, lalu angin membawanya melewati hutan, sungai, dan batas desa. Langit yang tadinya biru mulai memucat.</p>
                </div>

                <div className="step-asap opacity-0 absolute inset-0 flex flex-col justify-start lg:justify-center items-center lg:items-start text-center lg:text-left gap-4">
                  <span className="w-fit px-3 py-1 rounded-full bg-[#B08D57] text-xs font-plusJktSans font-bold uppercase tracking-widest">Asap Menyelimuti</span>
                  <p className="font-inter font-medium text-base md:text-xl lg:text-2xl">Pada akhirnya asap menyelimuti dan terbawa sampai ke tempat orang tinggal. Jendela ditutup rapat. Masker dipakai ke sekolah. Pagi hari, anak-anak menatap langit yang tak lagi biru.</p>
                </div>

              </div>
              <span className="block md:hidden top-0 opacity-0 font-inter font-light text-xl text-neutral-400">#KARHUTLA</span>
            </div>
          </div>
        </section>

        <section id="dampak" className="dampak-section relative w-full h-dvh flex items-center">
          <div className="w-[420px] h-[420px] rounded-full bg-redglow absolute blur-[150px] -bottom-24 -right-40 pointer-events-none"></div>
          <div className="relative max-w-7xl mx-auto w-full px-6 md:px-12">
            <div className="max-w-4xl">
              <span className="block w-fit max-md:mx-auto mb-4 md:mb-6 px-3 py-1 rounded-full bg-red-500 text-xs font-plusJktSans font-bold uppercase tracking-widest">Dampak</span>
              <p className="font-plusJktSans font-bold text-xl md:text-3xl leading-snug max-md:text-justify">
                {dampakText.map((word, i) => (
                  <span key={i} className="dampak-word opacity-40">{word} </span>
                ))}
              </p>
            </div>
          </div>
        </section>

        <section className="quote-section relative w-full min-h-[80dvh] flex items-center justify-center px-6 py-24">
          <div className="w-[620px] h-[420px] rounded-full bg-redglow absolute blur-[150px] -left-20 pointer-events-none"></div>
          <div className="relative flex flex-col items-center gap-4 md:gap-6 text-center">
            <Quote className="quote-item w-8 h-8 md:w-10 md:h-10 text-red-300"/>
            <h2 className="quote-item font-plusJktSans font-bold text-2xl md:text-4xl lg:text-5xl max-w-xs md:max-w-xl lg:max-w-2xl">Setiap Napas Adalah Hak, Bukan Risiko</h2>
          </div>
        </section>

        <section className="solusi-section relative w-full px-6 md:px-12 pt-16 pb-28">
          {/* <div className="w-[420px] h-[420px] rounded-full bg-redglow absolute blur-[150px] -right-24 top-0 pointer-events-none z-0"></div> */}
          <div className="relative max-w-5xl mx-auto">
            <div className="text-center mb-8 md:mb-12">
              <h2 className="solusi-item font-plusJktSans font-bold text-2xl md:text-4xl">Solusi untuk Lingkungan Kita</h2>
              <p className="solusi-item font-inter text-sm md:text-lg text-neutral-400 mt-3 max-w-xs md:max-w-none mx-auto">Dari melihat, memahami, sampai bertindak, semuanya dalam satu tempat.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-4 md:gap-5">
              <SolusiCard icon={<Radar className="w-5 h-5"/>} title="Pantau" desc="Lihat titik api, kualitas udara, dan arah angin pada peta interaktif." linkText="Mulai Memantau" linkTo="/Pantau"/>
              <SolusiCard icon={<BookOpen className="w-5 h-5"/>} title="Pahami" desc="Kenali penyebab karhutla dan dampaknya bagi kita semua." linkText="Pelajari" linkTo="/Edukasi"/>
              <SolusiCard icon={<ShieldCheck className="w-5 h-5"/>} title="Inovasi" desc="Uji simulasi perangkat Arduino pemantau suhu, alarm kebakaran hutan, dan alert ke bot Telegram." linkText="Mulai Simulasi" linkTo="/Inovasi"/>
            </div>
          </div>
        </section>

      </div>
    </>
  )
}

function SolusiCard({ icon, title, desc, linkText, linkTo }) {
  const navigate = useNavigate();

  return(
    <Link onClick={() => navigate(linkTo)} className="solusi-item group flex flex-col gap-3 md:gap-4 p-5 md:p-6 rounded-2xl border border-white/10 bg-white/5 hover:border-red-500/40 transition-colors">
      <div className="flex items-center gap-3">
        <div className="p-2 md:p-2.5 rounded-lg bg-red-500">{icon}</div>
        <h3 className="font-plusJktSans font-semibold text-xl md:text-2xl">{title}</h3>
      </div>
      <p className="font-inter text-sm text-neutral-400">{desc}</p>
      <span className="mt-auto flex items-center gap-2 text-sm font-semibold text-red-300">{linkText} <MoveRight className="w-4 h-4 group-hover:translate-x-1 transition-transform"/></span>
    </Link>
  )
}

function splitTextByWord(text) {
  const splited = text.split(' ');
  return splited;
}