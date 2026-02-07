'use client';

import { Navbar } from "@/components/Navbar";
import { LightningModal } from "@/components/LightningModal";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Shield, Zap, Globe, Coins } from "lucide-react";

export default function Home() {
  const [isLightningOpen, setIsLightningOpen] = useState(false);

  return (
    <div className="relative overflow-hidden">
      <Navbar />

      <LightningModal
        isOpen={isLightningOpen}
        onClose={() => setIsLightningOpen(false)}
        amount={100} // Support with 100 sats
      />

      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-blue-600/10 blur-[100px] rounded-full" />
      </div>

      <main className="pt-32 pb-20 px-6 max-w-7xl mx-auto flex flex-col items-center">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-semibold tracking-wide backdrop-blur-sm">
            <Zap size={16} />
            <span>The Future of Autonomous Innovation</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
            เชื่อมโลก <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-600">Web3</span> เข้ากับ<br />
            เทคโนโลยีที่ <span className="text-emerald-400">รักษาโลก</span>
          </h1>

          <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-400 leading-relaxed">
            ร่วมเป็นส่วนหนึ่งของวิสัยทัศน์โลกใหม่ กับระบบนิเวศ DarumaKlang ที่ผสมผสานเทคโนโลยีไร้คนขับ (Autonomous)
            เข้ากับความปลอดภัยของ Blockchain เพื่อสร้างนวัตกรรมที่เป็นมิตรต่อสิ่งแวดล้อมอย่างยั่งยืน
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button className="px-8 py-4 bg-white text-slate-950 rounded-2xl font-bold text-lg hover:bg-slate-200 transition-colors flex items-center gap-2 group">
              เริ่มต้นใช้งาน
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => setIsLightningOpen(true)}
              className="px-8 py-4 bg-orange-500/10 border border-orange-500/20 text-orange-500 rounded-2xl font-bold text-lg hover:bg-orange-500/20 transition-all flex items-center gap-2 group shadow-lg shadow-orange-500/5"
            >
              <Coins className="group-hover:rotate-12 transition-transform" />
              สนับสนุนโครงการ
            </button>
          </div>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-32 w-full">
          <FeatureCard
            icon={<Shield className="text-cyan-400" size={32} />}
            title="ความปลอดภัยสูงสุด"
            description="ใช้โปรโตคอลการสื่อสารที่ปลอดภัยและระบบ Failsafe ขั้นสูงเพื่อปกป้องทุกการดำเนินการ"
          />
          <FeatureCard
            icon={<Globe className="text-emerald-400" size={32} />}
            title="เพื่อสิ่งแวดล้อม"
            description="มุ่งเน้นการสร้าง Robot และระบบ IoT ที่ลดมลพิษและส่งเสริมความยั่งยืนของธรรมชาติ"
          />
          <FeatureCard
            icon={<Zap className="text-blue-500" size={32} />}
            title="ประสิทธิภาพเหนือระดับ"
            description="จัดการทรัพยากรด้วยระบบ AI และเทคโนโลยี Web3 ล่าสุด เพื่อความรวดเร็วและแม่นยำ"
          />
        </div>
      </main>

      {/* Footer / Copyright */}
      <footer className="py-12 border-t border-white/5 text-center text-slate-500 text-sm">
        <p>© 2026 DarumaKlang. All Rights Reserved. Moving Towards a Greener Tech Era.</p>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="p-8 rounded-3xl bg-slate-900/40 border border-white/5 backdrop-blur-md hover:border-cyan-500/30 transition-all duration-300 group"
    >
      <div className="mb-6 p-4 rounded-2xl bg-slate-950 w-fit group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors">{title}</h3>
      <p className="text-slate-400 leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
}

