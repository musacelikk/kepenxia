"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function DestekPage() {
  const [openFAQ, setOpenFAQ] = useState(null);

  const supportCategories = [
    {
      id: 1,
      title: "Kurulum Desteği",
      description: "Sistem kurulumu ve ilk yapılandırma konusunda profesyonel yardım alın.",
      icon: "🔧"
    },
    {
      id: 2,
      title: "Teknik Destek",
      description: "Sistem sorunları ve teknik problemler için 7/24 destek hizmeti.",
      icon: "📞"
    },
    {
      id: 3,
      title: "Yazılım Güncellemeleri",
      description: "Mobil uygulama ve sistem yazılımı güncellemeleri hakkında bilgi.",
      icon: "🔄"
    },
    {
      id: 4,
      title: "Garanti ve Bakım",
      description: "Garanti kapsamı ve periyodik bakım hizmetleri hakkında bilgi.",
      icon: "🛡️"
    }
  ];

  const faqs = [
    {
      id: 1,
      question: "Teknik destek nasıl alabilirim?",
      answer: "Teknik destek için 7/24 destek hattımızı arayabilir, e-posta gönderebilir veya canlı destek sistemimizden yararlanabilirsiniz. Ortalama yanıt süremiz 2 saat içindedir. SMS tabanlı sistemimiz sayesinde uzaktan müdahale edebiliriz."
    },
    {
      id: 2,
      question: "Garanti kapsamı nedir?",
      answer: "Tüm Kepenxia ürünleri 2 yıl garanti kapsamındadır. Garanti süresi içinde ücretsiz onarım ve değişim hizmeti sunuyoruz. Ayrıca 5 yıl uzatılmış garanti seçeneklerimiz de mevcuttur."
    },
    {
      id: 3,
      question: "Uzaktan destek alabilir miyim?",
      answer: "Evet, sisteminize uzaktan erişim sağlayarak çoğu sorunu anında çözebiliyoruz. Hybrid modda çalışan sistemlerde güvenli bağlantı protokolleri kullanarak sisteminize erişir ve sorunları çözeriz. SMS tabanlı sistemimiz sayesinde temel kontrolleri de uzaktan yapabiliriz."
    },
    {
      id: 4,
      question: "Kurulum desteği ücretsiz mi?",
      answer: "Tam paket sistem satın alan müşterilerimize kurulum desteği ücretsizdir. Kurulum sürecinde profesyonel ekibimiz sisteminizi yapılandırır ve test eder. Diğer durumlarda kurulum hizmeti ücretlidir. Detaylı bilgi için iletişime geçebilirsiniz."
    },
    {
      id: 5,
      question: "SMS komutları nasıl çalışır?",
      answer: "SMS komutları çok basittir. Yetkili telefon numaranızdan belirlenen PIN kodunu ve komutu (AC#1234) içeren bir SMS gönderirsiniz. Sistem komutu doğrular ve işlemi gerçekleştirir. İşlem tamamlandığında size durum bildirimi gönderilir."
    },
    {
      id: 6,
      question: "Whitelist nasıl yönetilir?",
      answer: "Whitelist (yetkili telefon numaraları listesi) mobil uygulama veya web panel üzerinden yönetilebilir. Yeni numara eklemek, mevcut numaraları düzenlemek veya silmek için destek ekibimizle iletişime geçebilirsiniz."
    }
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-black page-transition">
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-slate-950 to-black"></div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `
              linear-gradient(rgba(59, 130, 246, 0.05) 1px, transparent 1px),
              linear-gradient(90deg, rgba(59, 130, 246, 0.05) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px'
          }}></div>
        </div>
      </div>

      <Navbar variant="fixed" />

      <section className="relative w-full min-h-[50vh] overflow-hidden flex items-center z-10">
        <div className="relative z-20 w-full max-w-7xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 mb-6 backdrop-blur-md">
            <span className="text-cyan-300 font-semibold text-xs tracking-wider">SUPPORT CENTER</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black mb-4">
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              DESTEK
            </span>
          </h1>
          <p className="text-base text-white/60 max-w-2xl mx-auto">
            Size yardımcı olmak için buradayız. Sorularınız için 7/24 destek hizmetimizden yararlanabilirsiniz.
          </p>
        </div>
      </section>

      <section className="relative py-16 px-4 z-10">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black text-center text-white mb-12">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              DESTEK KATEGORİLERİ
            </span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {supportCategories.map((category) => (
              <div
                key={category.id}
                className="group relative"
              >
                <div className="relative rounded-xl bg-gradient-to-br from-slate-900/50 to-black border border-cyan-500/20 p-6 hover:border-cyan-400 transition-all duration-300 backdrop-blur-xl text-center">
                  <div className="text-3xl mb-3">{category.icon}</div>
                  <h3 className="text-base font-bold text-white mb-2">
                    {category.title}
                  </h3>
                  <p className="text-white/60 text-xs leading-relaxed">
                    {category.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-16 px-4 z-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black text-center mb-12">
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              S.S.S.
            </span>
          </h2>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <div
                key={faq.id}
                className="relative rounded-xl bg-gradient-to-br from-slate-900/50 to-black border border-cyan-500/20 backdrop-blur-xl overflow-hidden group hover:border-cyan-400 transition-all duration-300"
              >
                <button
                  onClick={() => setOpenFAQ(openFAQ === faq.id ? null : faq.id)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-slate-800/50 transition-all duration-300"
                >
                  <span className="text-white font-semibold text-sm pr-8">{faq.question}</span>
                  <svg
                    className={`w-5 h-5 text-cyan-400 transition-transform duration-300 flex-shrink-0 ${
                      openFAQ === faq.id ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {openFAQ === faq.id && (
                  <div className="px-6 pb-4 text-white/70 leading-relaxed text-sm animate-fadeIn">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-16 px-4 z-10">
        <div className="max-w-5xl mx-auto text-center">
          <div className="relative rounded-2xl bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-purple-500/10 backdrop-blur-xl border border-cyan-500/30 p-12">
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
              HALA YARDIMA İHTİYACINIZ VAR MI?
            </h2>
            <p className="text-base text-white/80 mb-8">
              Bizimle iletişime geçin, size yardımcı olmaktan mutluluk duyarız.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/iletisim"
                className="inline-block px-8 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold text-base hover:scale-105 transition-transform"
              >
                İLETİŞİME GEÇ
              </Link>
              <a
                href="tel:+905551234567"
                className="inline-block px-8 py-3 rounded-lg border border-cyan-500/50 bg-cyan-500/10 backdrop-blur-md text-cyan-300 font-semibold text-base hover:bg-cyan-500/20 transition-colors"
              >
                +90 (555) 123 45 67
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
