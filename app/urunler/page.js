"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Link from "next/link";

export default function UrunlerPage() {
  const [hoveredProduct, setHoveredProduct] = useState(null);
  const [activeTab, setActiveTab] = useState("hardware");

  const products = [
    {
      id: 1,
      name: "Kepenxia Control Unit",
      code: "KCU-2024",
      description: "GSM SMS tabanlı ana kontrol ünitesi. İnternet kesintisinde bile çalışan, çift katmanlı güvenlik ile korumalı sistem.",
      features: [
        "GSM SMS Primary Communication",
        "PIN + Whitelist Dual Security",
        "Fail-Safe Hardware Architecture",
        "Interlock Protection System",
        "18s Max Operation Time",
        "Real-time Status Notification"
      ],
      specs: {
        processor: "ARM Cortex-M4 / Arduino Nano/Uno / ESP32",
        memory: "512MB RAM (ESP32) / 2KB SRAM (Arduino)",
        connectivity: "SIM800L GSM/GPRS/4G",
        power: "12V DC, 2A",
        temperature: "-20°C to +60°C",
        relays: "2x Opto-isolated (Yukarı/Aşağı)",
        switches: "2x Limit Switch (NC)",
        emergency: "Acil Durdur Butonu"
      },
      price: "Fiyat İçin İletişime Geçin",
      gradient: "from-cyan-500 to-blue-500"
    },
    {
      id: 2,
      name: "Kepenxia Hybrid Module",
      code: "KHM-2024",
      description: "Opsiyonel GPRS/HTTP bağlantısı ile tam geçmiş kaydı ve mobil uygulama desteği. PostgreSQL veritabanı entegrasyonu.",
      features: [
        "GPRS/HTTP Connectivity",
        "PostgreSQL Database Integration",
        "Mobile App Integration",
        "Real-time Status Tracking",
        "Event History Reporting",
        "Fault Notification System"
      ],
      specs: {
        processor: "ARM Cortex-A7 / ESP32",
        memory: "1GB RAM",
        connectivity: "SIM800L GSM/GPRS/4G + WiFi (ESP32)",
        power: "12V DC, 2.5A",
        temperature: "-20°C to +60°C",
        storage: "EEPROM Queue (offline events)",
        protocol: "HTTP POST, JSON payload"
      },
      price: "Fiyat İçin İletişime Geçin",
      gradient: "from-blue-500 to-purple-500"
    },
    {
      id: 3,
      name: "Kepenxia Mobile App",
      code: "KMA-2024",
      description: "iOS ve Android uygulaması ile kepenklerinizin anlık durumunu görüntüleyin, geçmiş olayları inceleyin ve Hybrid modda uzaktan kontrol edin.",
      features: [
        "iOS & Android Support",
        "Real-time Status Display",
        "Event History List",
        "Fault Notifications",
        "User-Friendly Interface",
        "Offline Mode Support"
      ],
      specs: {
        platform: "iOS 14+ / Android 8+",
        framework: "Flutter",
        size: "~25MB",
        languages: "TR, EN",
        updates: "Auto-update",
        modes: "SMS-Only / Hybrid"
      },
      price: "Ücretsiz",
      gradient: "from-purple-500 to-pink-500"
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

      <section className="relative pt-32 pb-16 px-4 z-10">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 mb-6 backdrop-blur-md">
            <span className="text-cyan-300 font-semibold text-xs tracking-wider">PRODUCT LINEUP</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black mb-4">
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              ÜRÜNLER
            </span>
          </h1>
          <p className="text-base text-white/60 max-w-2xl mx-auto">
            Endüstriyel IoT mimarisi ile tasarlanmış, kesintisiz çalışan kepenk kontrol sistemleri
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="relative py-12 px-4 z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <div
                key={product.id}
                onMouseEnter={() => setHoveredProduct(product.id)}
                onMouseLeave={() => setHoveredProduct(null)}
                className="group relative"
              >
                <div className={`absolute -inset-1 bg-gradient-to-r ${product.gradient} rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500`}></div>
                
                <div className="relative p-6 rounded-2xl bg-gradient-to-br from-slate-900/50 to-black border border-cyan-500/20 backdrop-blur-xl hover:border-cyan-400 transition-all duration-300 h-full">
                  <div className="absolute top-4 right-4 px-2 py-1 rounded-full bg-cyan-500/20 border border-cyan-500/50">
                    <span className="text-cyan-300 text-xs font-bold">{product.code}</span>
                  </div>

                  <div className="text-4xl mb-4">{product.id === 1 ? "📡" : product.id === 2 ? "🌐" : "📱"}</div>

                  <h3 className="text-xl font-bold text-white mb-2">
                    {product.name}
                  </h3>
                  <p className="text-white/60 text-xs leading-relaxed mb-4">
                    {product.description}
                  </p>
                  
                  <ul className="space-y-2 mb-6">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-start text-white/60 text-xs">
                        <svg className="w-4 h-4 text-cyan-400 mr-2 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {hoveredProduct === product.id && (
                    <div className="mb-4 p-3 rounded-lg bg-slate-800/50 border border-cyan-500/20 animate-fadeIn">
                      <h4 className="text-white font-bold mb-2 text-xs">Teknik Özellikler</h4>
                      <div className="space-y-1.5 text-xs">
                        {Object.entries(product.specs).map(([key, value]) => (
                          <div key={key} className="flex justify-between">
                            <span className="text-white/50 capitalize">{key}:</span>
                            <span className="text-cyan-300 text-right">{value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-4 border-t border-slate-700/50">
                    <span className="text-sm font-semibold text-cyan-400">
                      {product.price}
                    </span>
                    <Link 
                      href="/iletisim"
                      className={`px-4 py-2 rounded-lg bg-gradient-to-r ${product.gradient} text-white font-semibold text-xs hover:opacity-90 transition-opacity`}
                    >
                      Detay
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Documentation Tabs */}
      <section className="relative py-16 px-4 z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                TEKNİK DOKÜMANTASYON
              </span>
            </h2>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            {[
              { id: "hardware", label: "Donanım" },
              { id: "backend", label: "Backend API" },
              { id: "database", label: "Veri Modeli" },
              { id: "firmware", label: "Firmware" }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-2 rounded-lg font-semibold text-sm transition-all ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-white"
                    : "bg-slate-800/50 border border-cyan-500/20 text-white/60 hover:border-cyan-400"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="p-8 rounded-2xl bg-gradient-to-br from-slate-900/50 to-black border border-cyan-500/20 backdrop-blur-xl">
            {activeTab === "hardware" && (
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-white mb-4">Donanım Bileşenleri</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-4 rounded-lg bg-slate-800/30 border border-cyan-500/10">
                    <h4 className="text-white font-semibold mb-2 text-sm">MCU Seçenekleri</h4>
                    <ul className="space-y-1 text-xs text-white/60">
                      <li>• Arduino Nano/Uno (ATmega328P)</li>
                      <li>• ESP32 (WiFi + Dual Core)</li>
                      <li>• STM32 (ARM Cortex-M4)</li>
                    </ul>
                  </div>
                  <div className="p-4 rounded-lg bg-slate-800/30 border border-cyan-500/10">
                    <h4 className="text-white font-semibold mb-2 text-sm">GSM Modül</h4>
                    <ul className="space-y-1 text-xs text-white/60">
                      <li>• SIM800L (GSM/GPRS)</li>
                      <li>• SIM7600 (4G/LTE)</li>
                      <li>• AT Komut Seti</li>
                    </ul>
                  </div>
                  <div className="p-4 rounded-lg bg-slate-800/30 border border-cyan-500/10">
                    <h4 className="text-white font-semibold mb-2 text-sm">Röle Sürücü</h4>
                    <ul className="space-y-1 text-xs text-white/60">
                      <li>• 2x Opto-izolasyonlu Röle</li>
                      <li>• Interlock Koruması</li>
                      <li>• Varistör + Sigorta</li>
                    </ul>
                  </div>
                  <div className="p-4 rounded-lg bg-slate-800/30 border border-cyan-500/10">
                    <h4 className="text-white font-semibold mb-2 text-sm">Güvenlik</h4>
                    <ul className="space-y-1 text-xs text-white/60">
                      <li>• Limit Switch (NC)</li>
                      <li>• Acil Durdur Butonu</li>
                      <li>• Watchdog Timer</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "backend" && (
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-white mb-4">Backend API Endpoints</h3>
                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-slate-800/30 border border-blue-500/10">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="px-2 py-1 rounded bg-green-500/20 text-green-400 text-xs font-mono">POST</span>
                      <code className="text-blue-400 font-mono text-sm">/api/commands</code>
                    </div>
                    <p className="text-white/60 text-xs mb-2">Komut gönder (APP yoluyla)</p>
                    <pre className="text-xs text-white/70 bg-black/50 p-3 rounded mt-2 overflow-x-auto">
{`{
  "deviceId": "KPNK-001",
  "cmd": "OPEN",
  "idempotencyKey": "<uuid>"
}`}
                    </pre>
                  </div>
                  <div className="p-4 rounded-lg bg-slate-800/30 border border-blue-500/10">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="px-2 py-1 rounded bg-green-500/20 text-green-400 text-xs font-mono">POST</span>
                      <code className="text-blue-400 font-mono text-sm">/api/events</code>
                    </div>
                    <p className="text-white/60 text-xs mb-2">Cihazdan gelen event'i kaydet</p>
                    <pre className="text-xs text-white/70 bg-black/50 p-3 rounded mt-2 overflow-x-auto">
{`{
  "deviceId": "KPNK-001",
  "eventType": "OPENED",
  "source": "SMS",
  "payload": {
    "by": "+905xx",
    "ts": 1731500000
  }
}`}
                    </pre>
                  </div>
                  <div className="p-4 rounded-lg bg-slate-800/30 border border-blue-500/10">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="px-2 py-1 rounded bg-cyan-500/20 text-cyan-400 text-xs font-mono">GET</span>
                      <code className="text-blue-400 font-mono text-sm">/api/events?deviceId=KPNK-001</code>
                    </div>
                    <p className="text-white/60 text-xs">Geçmiş event'leri listele</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "database" && (
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-white mb-4">Veri Modeli (PostgreSQL)</h3>
                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-slate-800/30 border border-purple-500/10">
                    <h4 className="text-white font-semibold mb-2 text-sm">devices</h4>
                    <pre className="text-xs text-white/70 bg-black/50 p-3 rounded overflow-x-auto">
{`CREATE TABLE devices (
  id TEXT PRIMARY KEY,
  sim_number TEXT UNIQUE NOT NULL,
  name TEXT,
  location TEXT,
  device_token TEXT NOT NULL,
  status TEXT,
  created_at TIMESTAMP DEFAULT now()
);`}
                    </pre>
                  </div>
                  <div className="p-4 rounded-lg bg-slate-800/30 border border-purple-500/10">
                    <h4 className="text-white font-semibold mb-2 text-sm">device_state</h4>
                    <pre className="text-xs text-white/70 bg-black/50 p-3 rounded overflow-x-auto">
{`CREATE TABLE device_state (
  device_id TEXT PRIMARY KEY REFERENCES devices(id),
  position TEXT CHECK (position IN 
    ('OPEN','CLOSED','OPENING','CLOSING','FAULT')),
  last_update TIMESTAMP DEFAULT now(),
  last_source TEXT
);`}
                    </pre>
                  </div>
                  <div className="p-4 rounded-lg bg-slate-800/30 border border-purple-500/10">
                    <h4 className="text-white font-semibold mb-2 text-sm">events</h4>
                    <pre className="text-xs text-white/70 bg-black/50 p-3 rounded overflow-x-auto">
{`CREATE TABLE events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  device_id TEXT REFERENCES devices(id),
  event_type TEXT CHECK (event_type IN 
    ('OPENED','CLOSED','STOPPED','FAULT')),
  source TEXT CHECK (source IN ('SMS','APP','HW')),
  payload JSONB,
  created_at TIMESTAMP DEFAULT now()
);`}
                    </pre>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "firmware" && (
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-white mb-4">Firmware Özellikleri</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-4 rounded-lg bg-slate-800/30 border border-cyan-500/10">
                    <h4 className="text-white font-semibold mb-2 text-sm">State Machine</h4>
                    <ul className="space-y-1 text-xs text-white/60">
                      <li>• IDLE → OPENING → OPEN</li>
                      <li>• OPEN → CLOSING → CLOSED</li>
                      <li>• FAULT (timeout/error)</li>
                    </ul>
                  </div>
                  <div className="p-4 rounded-lg bg-slate-800/30 border border-cyan-500/10">
                    <h4 className="text-white font-semibold mb-2 text-sm">Güvenlik</h4>
                    <ul className="space-y-1 text-xs text-white/60">
                      <li>• Whitelist kontrolü</li>
                      <li>• PIN doğrulama</li>
                      <li>• Interlock koruması</li>
                      <li>• Max süre (18s)</li>
                    </ul>
                  </div>
                  <div className="p-4 rounded-lg bg-slate-800/30 border border-cyan-500/10">
                    <h4 className="text-white font-semibold mb-2 text-sm">SIM800L AT Komutları</h4>
                    <pre className="text-xs text-white/70 bg-black/50 p-2 rounded mt-2">
{`AT
AT+CMGF=1
AT+CNMI=2,2,0,0,0
AT+SAPBR=3,1,"APN","..."
AT+HTTPINIT`}
                    </pre>
                  </div>
                  <div className="p-4 rounded-lg bg-slate-800/30 border border-cyan-500/10">
                    <h4 className="text-white font-semibold mb-2 text-sm">EEPROM Queue</h4>
                    <ul className="space-y-1 text-xs text-white/60">
                      <li>• Offline event saklama</li>
                      <li>• GPRS gelince POST</li>
                      <li>• Circular buffer</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-16 px-4 z-10">
        <div className="max-w-5xl mx-auto text-center">
          <div className="relative rounded-2xl bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-purple-500/10 backdrop-blur-xl border border-cyan-500/30 p-12">
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
              ÖZEL ÇÖZÜMLER İÇİN BİZİMLE İLETİŞİME GEÇİN
            </h2>
            <p className="text-base text-white/80 mb-8">
              Büyük ölçekli projeleriniz veya özel gereksinimleriniz için özel çözümler sunuyoruz.
            </p>
            <Link
              href="/iletisim"
              className="inline-block px-10 py-4 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold text-base hover:scale-105 transition-transform"
            >
              İLETİŞİME GEÇ
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
