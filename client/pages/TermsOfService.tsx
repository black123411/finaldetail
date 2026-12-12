import React from 'react';
import { motion } from 'motion/react';
import { Scale } from 'lucide-react';

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-zinc-50 pt-32 pb-24 font-sans">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-12"
        >
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-[2rem] bg-zinc-900 flex items-center justify-center text-white italic shadow-2xl">
              <Scale className="h-8 w-8" />
            </div>
            <div>
              <h1 className="text-4xl font-black text-zinc-900 tracking-tighter italic">Terms of Service</h1>
              <p className="text-xs text-zinc-500 font-bold uppercase tracking-widest">Last Updated: April 2026</p>
            </div>
          </div>

          <div className="bg-white rounded-[3rem] p-8 md:p-16 shadow-xl border border-zinc-100 space-y-12 leading-relaxed">
            
            <section className="space-y-4">
              <h2 className="text-2xl font-black italic tracking-tight flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                1. Service Agreement
              </h2>
              <p className="text-zinc-600 font-medium">
                By booking a service with Bryan's Showroom Quality Mobile Detailing, you agree to my standard operating procedures. Please ensure all personal belongings are removed from the vehicle prior to your appointment time.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-black italic tracking-tight flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                2. Weather Policy
              </h2>
              <p className="text-zinc-600 font-medium">
                Mobile detailing is available at 40°F and above. Below 40°F, appointments move indoors to drop-off at 1907 Arlington Cir, Bellevue, NE 68123. If weather or access means a mobile appointment cannot be done safely, I will contact you to move it to that drop-off or to another time.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-black italic tracking-tight flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                3. Liability & Inspection
              </h2>
              <p className="text-zinc-600 font-medium">
                I perform a pre-service inspection of each vehicle. Any pre-existing damage (mechanical or cosmetic) will be documented. Bryan's Showroom Quality Mobile Detailing is not responsible for damage resulting from pre-existing conditions, such as oxidized clear coat failure, loose trim pieces, or electrical issues unrelated to the detailing process.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-black italic tracking-tight flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                4. Final Walkthrough
              </h2>
              <p className="text-zinc-600 font-medium">
                You do not have to stay while I work. If you are there at the end, we look the vehicle over together. If you are not, I text you when it is done. Please raise any concerns then so I can address them before the appointment is closed.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-black italic tracking-tight flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                5. Deposits
              </h2>
              <p className="text-zinc-600 font-medium">
                Ceramic coating appointments require a deposit. Other detailing appointments do not. The booking page shows the payment requirement before you confirm.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-black italic tracking-tight flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                6. Water, Power, and Work Area
              </h2>
              <p className="text-zinc-600 font-medium">
                Every mobile appointment, including cars, SUVs, trucks, RVs, boats, and tractors, requires access to a standard electrical outlet and an outdoor water spigot or hose at the service location, along with a legal parking spot with enough room to work. If water and power are not available at your home or workplace, such as an apartment complex or office parking lot, you can use the Bellevue drop-off location at 1907 Arlington Cir, Bellevue, NE 68123.
              </p>
            </section>

          </div>

          <div className="text-center">
            <p className="text-xs text-zinc-400 font-bold uppercase tracking-widest">
              Questions regarding these terms? Call <span className="text-zinc-900">(712) 305-6313</span>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
