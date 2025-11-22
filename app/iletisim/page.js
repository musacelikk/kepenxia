"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function IletisimPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus("success");
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
      });
      
      setTimeout(() => {
        setSubmitStatus(null);
      }, 5000);
    }, 1500);
  };

  const contactMethods = [
    {
      id: 1,
      title: "Telefon",
      value: "+90 (555) 123 45 67",
      icon: "📞",
      link: "tel:+905551234567"
    },
    {
      id: 2,
      title: "E-posta",
      value: "info@kepenxia.com",
      icon: "✉️",
      link: "mailto:info@kepenxia.com"
    },
    {
      id: 3,
      title: "Adres",
      value: "İstanbul, Türkiye",
      icon: "📍",
      link: null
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
            <span className="text-cyan-300 font-semibold text-xs tracking-wider">CONTACT US</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black mb-4">
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              İLETİŞİM
            </span>
          </h1>
          <p className="text-base text-white/60 max-w-2xl mx-auto">
            Sorularınız, önerileriniz veya destek talepleriniz için bizimle iletişime geçin.
          </p>
        </div>
      </section>

      <section className="relative py-16 px-4 z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
            {contactMethods.map((method) => (
              <div
                key={method.id}
                className="group relative"
              >
                <div className="relative rounded-xl bg-gradient-to-br from-slate-900/50 to-black border border-cyan-500/20 p-6 hover:border-cyan-400 transition-all duration-300 backdrop-blur-xl text-center">
                  <div className="text-3xl mb-3">{method.icon}</div>
                  <h3 className="text-base font-bold text-white mb-2">
                    {method.title}
                  </h3>
                  {method.link ? (
                    <a
                      href={method.link}
                      className="text-white/60 hover:text-cyan-400 transition-colors text-sm"
                    >
                      {method.value}
                    </a>
                  ) : (
                    <p className="text-white/60 text-sm">
                      {method.value}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="relative rounded-2xl bg-gradient-to-br from-slate-900/50 to-black border border-cyan-500/20 backdrop-blur-xl p-8 md:p-10">
              <h2 className="text-3xl md:text-4xl font-black text-white mb-8 text-center">
                <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  MESAJ GÖNDER
                </span>
              </h2>

              {submitStatus === "success" && (
                <div className="mb-6 p-4 rounded-lg bg-emerald-500/20 border border-emerald-500/50 text-emerald-400 text-center text-sm">
                  ✓ Mesajınız başarıyla gönderildi! En kısa sürede size dönüş yapacağız.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-white mb-2 text-xs font-bold">
                      Ad Soyad *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-slate-800/50 border border-cyan-500/30 text-white placeholder-white/50 focus:outline-none focus:border-cyan-500 transition-colors backdrop-blur-sm text-sm"
                      placeholder="Adınız ve Soyadınız"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-white mb-2 text-xs font-bold">
                      E-posta *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-slate-800/50 border border-cyan-500/30 text-white placeholder-white/50 focus:outline-none focus:border-cyan-500 transition-colors backdrop-blur-sm text-sm"
                      placeholder="ornek@email.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="phone" className="block text-white mb-2 text-xs font-bold">
                      Telefon
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg bg-slate-800/50 border border-cyan-500/30 text-white placeholder-white/50 focus:outline-none focus:border-cyan-500 transition-colors backdrop-blur-sm text-sm"
                      placeholder="+90 (555) 123 45 67"
                    />
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-white mb-2 text-xs font-bold">
                      Konu *
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-slate-800/50 border border-cyan-500/30 text-white placeholder-white/50 focus:outline-none focus:border-cyan-500 transition-colors backdrop-blur-sm text-sm"
                      placeholder="Mesaj konusu"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-white mb-2 text-xs font-bold">
                    Mesajınız *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 rounded-lg bg-slate-800/50 border border-cyan-500/30 text-white placeholder-white/50 focus:outline-none focus:border-cyan-500 transition-colors resize-none backdrop-blur-sm text-sm"
                    placeholder="Mesajınızı buraya yazın..."
                  />
                </div>

                <div className="text-center">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-10 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold text-base hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? "GÖNDERİLİYOR..." : "MESAJ GÖNDER"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
