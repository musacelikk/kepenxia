"use client";

import { useState, useEffect, useRef } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export default function WebPage() {
  const [openFAQ, setOpenFAQ] = useState(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);
  const canvasRef = useRef(null);
  const heroRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 120;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2 + 0.5,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        opacity: Math.random() * 0.4 + 0.2
      });
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach((particle, i) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        const gradient = ctx.createRadialGradient(particle.x, particle.y, 0, particle.x, particle.y, particle.radius);
        gradient.addColorStop(0, `rgba(59, 130, 246, ${particle.opacity})`);
        gradient.addColorStop(1, `rgba(59, 130, 246, 0)`);
        ctx.fillStyle = gradient;
        ctx.fill();

        particles.slice(i + 1).forEach(p2 => {
          const dx = particle.x - p2.x;
          const dy = particle.y - p2.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 150) {
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(59, 130, 246, ${0.15 * (1 - distance / 150)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        });
      });

      requestAnimationFrame(animate);
    }

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-black">
      {/* Enhanced Particle Background */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 z-0"
        style={{ background: 'radial-gradient(ellipse at center, #0a0a1a 0%, #000000 100%)' }}
      />

      {/* Hero Section - Completely Redesigned */}
      <section 
        ref={heroRef}
        className="relative w-full min-h-screen overflow-hidden flex items-center justify-center"
        style={{
          transform: `translateY(${scrollY * 0.5}px)`,
          opacity: 1 - scrollY / 800
        }}
      >
        {/* Animated Grid Overlay */}
        <div className="absolute inset-0 z-10">
          <div className="absolute inset-0 opacity-[0.15]" style={{
            backgroundImage: `
              linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
            backgroundPosition: `${scrollY * 0.1}px ${scrollY * 0.1}px`
          }}></div>
        </div>

        {/* Dynamic Light Effect */}
        <div 
          className="absolute inset-0 z-10 opacity-30 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle 800px at ${mousePosition.x}px ${mousePosition.y}px, rgba(59, 130, 246, 0.4) 0%, rgba(16, 185, 129, 0.2) 30%, transparent 70%)`
          }}
        ></div>

        {/* Animated Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 right-1/3 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>

        <Navbar variant="fixed" />

        <div className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 border border-cyan-500/40 mb-8 backdrop-blur-xl shadow-lg shadow-cyan-500/20 animate-fadeInUp">
              <span className="text-2xl animate-bounce">🇹🇷</span>
              <span className="text-cyan-300 font-bold text-sm tracking-wider uppercase">Türkiye'nin İlk Hibrit Akıllı Kepenk Kontrol Sistemi</span>
            </div>

            {/* Main Headline - Much Larger and More Impactful */}
            <h1 className="text-7xl md:text-8xl lg:text-9xl xl:text-[12rem] font-black mb-8 leading-[0.9] tracking-tight">
              <span className="block bg-gradient-to-r from-cyan-400 via-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto] drop-shadow-[0_0_60px_rgba(59,130,246,0.5)]">
                KEPENXIA
              </span>
            </h1>

            {/* Subtitle with Better Typography */}
            <div className="mb-12 space-y-4">
              <p className="text-2xl md:text-3xl lg:text-4xl text-white/90 font-light leading-tight max-w-4xl mx-auto">
                İnternet Kesilse Bile
                <br />
                <span className="font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  Çalışan Akıllı Kepenk Sistemi
                </span>
              </p>
              <p className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto leading-relaxed font-light">
                GSM SMS teknolojisi ile kesintisiz kontrol. 
                <span className="text-cyan-400 font-semibold"> %100 Güvenilirlik</span> • 
                <span className="text-blue-400 font-semibold"> Anında Tepki</span> • 
                <span className="text-purple-400 font-semibold"> Maksimum Güvenlik</span>
              </p>
            </div>

            {/* CTA Buttons - Enhanced */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mt-12">
              <button className="group relative px-10 py-4 rounded-xl font-bold text-lg bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 text-white overflow-hidden transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-cyan-500/50">
                <span className="relative z-10 flex items-center gap-3">
                  <span>Demo İzle</span>
                  <svg className="w-6 h-6 transform group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
              <button className="px-10 py-4 rounded-xl font-semibold text-lg border-2 border-cyan-500/50 bg-cyan-500/10 backdrop-blur-xl text-cyan-300 hover:bg-cyan-500/20 hover:border-cyan-400 hover:scale-105 transition-all duration-300 shadow-lg shadow-cyan-500/20">
                Teknik Özellikler
              </button>
            </div>

            {/* Stats Bar */}
            <div className="mt-16 flex flex-wrap justify-center gap-8 md:gap-12">
              {[
                { label: "Uptime", value: "99.9%", color: "green" },
                { label: "Latency", value: "0ms", color: "cyan" },
                { label: "Güvenlik", value: "Dual-Layer", color: "blue" },
                { label: "Destek", value: "7/24", color: "purple" }
              ].map((stat, idx) => (
                <div key={idx} className="text-center group">
                  <div className={`w-3 h-3 rounded-full mb-2 mx-auto shadow-lg shadow-${stat.color}-500/50 animate-pulse bg-${stat.color}-400`}></div>
                  <div className="text-2xl md:text-3xl font-black text-white mb-1">{stat.value}</div>
                  <div className="text-xs text-white/50 uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
          <svg className="w-6 h-6 text-white/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* System Architecture - Enhanced */}
      <section className="relative w-full py-32 px-6 bg-gradient-to-b from-black via-slate-950 to-black">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <div className="inline-block px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 mb-6">
              <span className="text-cyan-300 text-xs font-bold uppercase tracking-wider">Sistem Mimarisi</span>
            </div>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-black mb-6">
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                NASIL ÇALIŞIR?
              </span>
            </h2>
            <p className="text-xl text-white/60 max-w-3xl mx-auto">
              Hibrit mimari: SMS (zorunlu) + GPRS/HTTP (opsiyonel) ile kesintisiz çalışma
            </p>
          </div>

          {/* Architecture Flow - Visual */}
          <div className="relative mb-20 p-12 rounded-3xl bg-gradient-to-br from-slate-900/80 to-black border border-cyan-500/30 backdrop-blur-2xl shadow-2xl">
            <div className="grid md:grid-cols-5 gap-8 items-center">
              {/* Edge Device */}
              <div className="text-center group">
                <div className="relative p-8 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/40 mb-4 transform group-hover:scale-110 transition-all duration-300 shadow-lg">
                  <div className="text-5xl mb-3">📡</div>
                  <h3 className="text-lg font-bold text-white mb-2">Edge Device</h3>
                  <p className="text-xs text-white/60">Arduino/ESP32<br/>+ SIM800L</p>
                </div>
              </div>

              {/* Arrow 1 */}
              <div className="hidden md:block text-center">
                <div className="text-cyan-400 text-4xl font-bold animate-pulse">⇄</div>
                <p className="text-xs text-white/50 mt-2 font-mono">SMS</p>
              </div>

              {/* User/Mobile */}
              <div className="text-center group">
                <div className="relative p-8 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/40 mb-4 transform group-hover:scale-110 transition-all duration-300 shadow-lg">
                  <div className="text-5xl mb-3">📱</div>
                  <h3 className="text-lg font-bold text-white mb-2">Kullanıcı</h3>
                  <p className="text-xs text-white/60">Mobil Uygulama<br/>SMS Komut</p>
                </div>
              </div>

              {/* Arrow 2 */}
              <div className="hidden md:block text-center">
                <div className="text-blue-400 text-4xl font-bold animate-pulse">→</div>
                <p className="text-xs text-white/50 mt-2 font-mono">GPRS/HTTP</p>
              </div>

              {/* Backend */}
              <div className="text-center group">
                <div className="relative p-8 rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/40 mb-4 transform group-hover:scale-110 transition-all duration-300 shadow-lg">
                  <div className="text-5xl mb-3">☁️</div>
                  <h3 className="text-lg font-bold text-white mb-2">Backend</h3>
                  <p className="text-xs text-white/60">NestJS + Redis<br/>+ PostgreSQL</p>
                </div>
              </div>
            </div>
          </div>

          {/* Components Grid - Enhanced */}
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Edge Bileşenleri",
                icon: "🔧",
                items: [
                  "MCU: Arduino Nano/Uno veya ESP32",
                  "SIM800L GSM Modül",
                  "2 Röle (Yukarı/Aşağı)",
                  "Limit Switch'ler",
                  "Acil Durdur"
                ],
                gradient: "from-cyan-500/20 to-blue-500/20",
                border: "border-cyan-500/30"
              },
              {
                title: "Backend Stack",
                icon: "☁️",
                items: [
                  "NestJS (REST API)",
                  "PostgreSQL (Kalıcı Kayıt)",
                  "Redis (BullMQ, Rate Limit)",
                  "FCM/OneSignal (Push)"
                ],
                gradient: "from-blue-500/20 to-purple-500/20",
                border: "border-blue-500/30"
              },
              {
                title: "Mobil Uygulama",
                icon: "📱",
                items: [
                  "iOS & Android Support",
                  "SMS-Only Mod: Doğrudan SMS",
                  "Hybrid Mod: API Entegrasyonu",
                  "Durum & Geçmiş Görüntüleme"
                ],
                gradient: "from-purple-500/20 to-pink-500/20",
                border: "border-purple-500/30"
              }
            ].map((component, idx) => (
              <div key={idx} className={`p-8 rounded-2xl bg-gradient-to-br ${component.gradient} border ${component.border} backdrop-blur-xl hover:scale-105 transition-all duration-300`}>
                <div className="text-4xl mb-4">{component.icon}</div>
                <h3 className="text-xl font-bold text-white mb-4">{component.title}</h3>
                <ul className="space-y-3">
                  {component.items.map((item, i) => (
                    <li key={i} className="flex items-start text-sm text-white/70">
                      <span className="text-cyan-400 mr-2 mt-1">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Flow Diagrams - Enhanced */}
      <section className="relative w-full py-32 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <div className="inline-block px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/30 mb-6">
              <span className="text-blue-300 text-xs font-bold uppercase tracking-wider">Akış Diyagramları</span>
            </div>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-black mb-6">
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                İŞLEYİŞ
              </span>
            </h2>
          </div>

          {/* SMS-Only Flow */}
          <div className="mb-12 p-10 rounded-3xl bg-gradient-to-br from-slate-900/80 to-black border border-cyan-500/30 backdrop-blur-2xl shadow-2xl">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center text-2xl font-bold text-white">
                A
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">SMS-Only Modu</h3>
                <p className="text-sm text-cyan-400">İnternet Yok - En Stabil</p>
              </div>
            </div>
            <div className="space-y-4">
              {[
                { step: "1", text: "Kullanıcı mobil uygulamada AÇ'a basar → telefon SMS: AC#1234 → cihaz SIM numarası", highlight: "Kullanıcı" },
                { step: "2", text: "Cihaz whitelist + PIN kontrol eder → röleyi interlock ile sürer → limit-switch ile durdurur", highlight: "Cihaz" },
                { step: "3", text: "Cihaz cevap SMS: \"AÇILDI ✅\"", highlight: "Cihaz" },
                { step: "4", text: "(Opsiyonel) Cihaz GPRS açıp HTTP POST ile backend'e event düşer", highlight: "Opsiyonel" }
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-4 p-5 rounded-xl bg-slate-800/40 border border-cyan-500/20 hover:border-cyan-400 transition-all">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-cyan-500/20 border border-cyan-500/50 flex items-center justify-center text-cyan-400 font-bold text-sm">
                    {item.step}
                  </div>
                  <p className="text-white/80 text-sm leading-relaxed flex-1">
                    <span className="text-cyan-400 font-semibold">{item.highlight}:</span> {item.text.replace(item.highlight + ":", "")}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Hybrid Flow */}
          <div className="p-10 rounded-3xl bg-gradient-to-br from-slate-900/80 to-black border border-blue-500/30 backdrop-blur-2xl shadow-2xl">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-2xl font-bold text-white">
                B
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">Uygulama → Backend → SMS Gateway → Cihaz</h3>
                <p className="text-sm text-blue-400">Log/Rapor İçin</p>
              </div>
            </div>
            <div className="space-y-4">
              {[
                { step: "1", text: "Uygulama POST /commands gönderir", highlight: "Uygulama" },
                { step: "2", text: "Redis/BullMQ: komutu rate-limit, idempotency ile kuyruğa alır", highlight: "Redis/BullMQ" },
                { step: "3", text: "SMS Gateway ile AC#1234 cihaz SIM'ine gider", highlight: "SMS Gateway" },
                { step: "4", text: "Cihaz çalıştırır → HTTP POST /events ile geri bildirir", highlight: "Cihaz" },
                { step: "5", text: "Backend events tablosuna kaydeder; mobil uygulama \"durum & geçmiş\" gösterir", highlight: "Backend" }
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-4 p-5 rounded-xl bg-slate-800/40 border border-blue-500/20 hover:border-blue-400 transition-all">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-500/20 border border-blue-500/50 flex items-center justify-center text-blue-400 font-bold text-sm">
                    {item.step}
                  </div>
                  <p className="text-white/80 text-sm leading-relaxed flex-1">
                    <span className="text-blue-400 font-semibold">{item.highlight}:</span> {item.text.replace(item.highlight + ":", "")}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Security & Reliability - Enhanced */}
      <section className="relative w-full py-32 px-6 bg-gradient-to-b from-black via-slate-950 to-black">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <div className="inline-block px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/30 mb-6">
              <span className="text-purple-300 text-xs font-bold uppercase tracking-wider">Güvenlik & Dayanıklılık</span>
            </div>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-black mb-6">
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                GÜVENLİK KATMANLARI
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Güvenlik Katmanları",
                icon: "🔐",
                items: [
                  { label: "Whitelist + PIN", desc: "Komutlar sadece tanımlı numaralardan ve doğru PIN ile kabul edilir" },
                  { label: "Rate Limit", desc: "Aynı numaradan/cihazdan 30 sn içinde 1 komut (Redis)" },
                  { label: "Interlock", desc: "AÇ ve KAPAT röleleri aynı anda enerji almaz (donanım + yazılım)" },
                  { label: "Idempotency", desc: "Duplicate komutları Redis ile engelleme" }
                ],
                gradient: "from-cyan-500/20 to-blue-500/20",
                border: "border-cyan-500/30"
              },
              {
                title: "State Machine & Fail-Safe",
                icon: "⚙️",
                items: [
                  { label: "Durumlar", desc: "IDLE → OPENING → OPEN → CLOSING → CLOSED → FAULT" },
                  { label: "Watchdog", desc: "MCU kilitlenirse reset" },
                  { label: "Max Süre", desc: "Limit switch tetiklenmezse 18 sn sonra FAULT (motor sıkışması koruması)" },
                  { label: "EEPROM Queue", desc: "GPRS yoksa event'leri kuyruğa al, ağ gelince POST et" }
                ],
                gradient: "from-blue-500/20 to-purple-500/20",
                border: "border-blue-500/30"
              }
            ].map((section, idx) => (
              <div key={idx} className={`p-8 rounded-2xl bg-gradient-to-br ${section.gradient} border ${section.border} backdrop-blur-xl`}>
                <div className="flex items-center gap-4 mb-6">
                  <div className="text-4xl">{section.icon}</div>
                  <h3 className="text-2xl font-bold text-white">{section.title}</h3>
                </div>
                <div className="space-y-4">
                  {section.items.map((item, i) => (
                    <div key={i} className="p-4 rounded-xl bg-slate-800/40 border border-white/5">
                      <div className="text-cyan-400 font-semibold text-sm mb-1">{item.label}</div>
                      <div className="text-white/70 text-xs leading-relaxed">{item.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SMS Command Set - Enhanced */}
      <section className="relative w-full py-32 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <div className="inline-block px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 mb-6">
              <span className="text-cyan-300 text-xs font-bold uppercase tracking-wider">SMS Komut Seti</span>
            </div>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-black mb-6">
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                KOMUTLAR
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Temel Komutlar",
                commands: [
                  { cmd: "AC#1234", desc: "Kepenk Aç" },
                  { cmd: "KAPAT#1234", desc: "Kepenk Kapat" },
                  { cmd: "DUR#1234", desc: "Acil Durdur" },
                  { cmd: "DURUM?", desc: "Durum Sorgula (OPEN/CLOSED/FAULT)" }
                ],
                gradient: "from-cyan-500/20 to-blue-500/20",
                border: "border-cyan-500/30"
              },
              {
                title: "Admin Komutları",
                commands: [
                  { cmd: "ADMIN ADD +905xx#1234", desc: "Whitelist'e numara ekle (sadece admin)" },
                  { cmd: "CFG PINTIME=500", desc: "Parametre güncelleme (opsiyonel)" }
                ],
                gradient: "from-blue-500/20 to-purple-500/20",
                border: "border-blue-500/30"
              }
            ].map((group, idx) => (
              <div key={idx} className={`p-8 rounded-2xl bg-gradient-to-br ${group.gradient} border ${group.border} backdrop-blur-xl`}>
                <h3 className="text-xl font-bold text-white mb-6">{group.title}</h3>
                <div className="space-y-3">
                  {group.commands.map((item, i) => (
                    <div key={i} className="p-4 rounded-xl bg-slate-800/40 border border-white/5 hover:border-cyan-400/50 transition-all">
                      <code className="text-cyan-400 font-mono text-sm block mb-2">{item.cmd}</code>
                      <p className="text-white/60 text-xs">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section - Enhanced */}
      <section className="relative w-full py-32 px-4 bg-gradient-to-b from-black via-slate-950 to-black">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/30 mb-6">
              <span className="text-purple-300 text-xs font-bold uppercase tracking-wider">Sıkça Sorulan Sorular</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-black mb-6">
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                S.S.S.
              </span>
            </h2>
          </div>

          <div className="space-y-4">
            {[
              { q: "İnternet olmadan da çalışır mı?", a: "Evet! Sistem birincil iletişim kanalı olarak GSM SMS teknolojisini kullanır. İnternet kesintisi, Wi-Fi arızası veya modem sorunları olsa bile, yetkili bir SMS komutuyla kepenklerinizi anında açıp kapatabilirsiniz." },
              { q: "Güvenlik nasıl sağlanıyor?", a: "Sistem çift katmanlı yetkilendirme kullanır: 1) Komutlar sadece tanımlanmış (Whitelist) telefon numaralarından kabul edilir. 2) Her komut için doğru PIN kodu gereklidir. Ayrıca Fail-Safe donanım mimarisi ile röleler arası Interlock koruma ve maksimum çalışma süresi (18 saniye) kuralı ile motor güvenliği garanti edilir." },
              { q: "SMS komutları nasıl çalışır?", a: "SMS komutları çok basittir. Yetkili telefon numaranızdan belirlenen PIN kodunu ve komutu (AC#1234) içeren bir SMS gönderirsiniz. Sistem komutu doğrular ve işlemi gerçekleştirir. İşlem tamamlandığında size durum bildirimi gönderilir." },
              { q: "State machine nedir?", a: "Cihaz durumları: IDLE → OPENING → OPEN → CLOSING → CLOSED → FAULT. Her durum geçişi limit switch veya maksimum süre kontrolü ile yönetilir. Motor sıkışması veya limit switch arızası durumunda otomatik olarak FAULT durumuna geçer." },
              { q: "Backend zorunlu mu?", a: "Hayır, backend opsiyoneldir. SMS-Only modu ile sistem tamamen bağımsız çalışabilir. Backend sadece log tutma, raporlama ve mobil uygulama entegrasyonu için kullanılır." },
              { q: "Rate limit nedir?", a: "Aynı telefon numarasından veya cihazdan 30 saniye içinde sadece 1 komut kabul edilir. Bu, yanlışlıkla veya kötü niyetli çoklu komut gönderimini engeller. Redis üzerinde tutulur." }
            ].map((faq, idx) => (
              <div key={idx} className="relative rounded-xl bg-gradient-to-br from-slate-900/50 to-black border border-cyan-500/20 backdrop-blur-xl overflow-hidden group hover:border-cyan-400 transition-all duration-300">
                <button
                  onClick={() => setOpenFAQ(openFAQ === idx ? null : idx)}
                  className="w-full px-8 py-5 text-left flex items-center justify-between hover:bg-slate-800/50 transition-all duration-300"
                >
                  <span className="text-white font-bold text-base pr-8">{faq.q}</span>
                  <svg
                    className={`w-6 h-6 text-cyan-400 transition-transform duration-300 flex-shrink-0 ${
                      openFAQ === idx ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openFAQ === idx && (
                  <div className="px-8 pb-5 text-white/70 leading-relaxed text-sm animate-fadeIn">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA - Enhanced */}
      <section className="relative w-full py-32 px-6 bg-gradient-to-b from-black via-slate-950 to-black">
        <div className="max-w-5xl mx-auto text-center">
          <div className="relative rounded-3xl bg-gradient-to-br from-cyan-500/20 via-blue-500/20 to-purple-500/20 backdrop-blur-2xl border border-cyan-500/40 p-16 shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-3xl blur-3xl"></div>
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
                İNTERNETE BİR ŞEY OLDU,<br />
                KEPENK AÇILMIYOR DERTİ YOK!
              </h2>
              <p className="text-xl text-white/80 mb-10 leading-relaxed">
                Kepenxia ile işinizin sürekliliğini ve güvenliğini her koşulda garanti altına alın.
              </p>
              <button className="px-12 py-5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 text-white font-bold text-xl hover:scale-110 transition-transform shadow-2xl shadow-cyan-500/50">
                HEMEN İLETİŞİME GEÇ
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      {/* WhatsApp Widget */}
      <div className="fixed bottom-6 right-6 z-30">
        <a
          href="https://wa.me/905551234567"
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-16 h-16 rounded-full items-center justify-center shadow-2xl hover:scale-110 transition-all bg-gradient-to-r from-green-500 to-emerald-500 hover:shadow-[0_0_30px_rgba(34,197,94,0.8)]"
        >
          <svg width="32" height="32" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
          </svg>
        </a>
      </div>

      <style jsx>{`
        @keyframes gradient {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
        .animate-gradient {
          animation: gradient 3s ease infinite;
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out;
        }
      `}</style>
    </div>
  );
}
