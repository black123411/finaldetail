import { CheckCircle2, Shield, Star, Crown, MessageSquare } from 'lucide-react';
import { Button } from '../components/ui/button';
import RelatedGuides from '../components/RelatedGuides';

const membershipTextLink = (plan: string) =>
  `sms:+17123056313?body=${encodeURIComponent(`Hi Bryan, I'm interested in the ${plan} maintenance visit. Can you confirm availability, the price, and whether it should repeat?`)}`;

export default function Membership() {
  return (
    <div className="min-h-screen bg-zinc-50 py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-zinc-900">Maintenance Visits</h1>
          <p className="text-lg text-zinc-600">
            These visits are for vehicles I have already detailed. Nothing is billed automatically. Sedans start at $119, small SUVs at $139, trucks at $159, and XL vehicles at $179. Book the next visit when you want it.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {/* Monthly Plan */}
          <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-zinc-200 flex flex-col relative transition-transform hover:-translate-y-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-zinc-900 text-white rounded-2xl flex items-center justify-center">
                <Star className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-zinc-900">One visit</h2>
                <p className="text-xs text-zinc-500 uppercase tracking-widest font-bold">When you want it</p>
              </div>
            </div>
            
            <p className="text-sm text-zinc-600 mb-8 leading-relaxed">One maintenance visit for a vehicle that is already in good shape. Book the next one when you want it.</p>
            
            <div className="mb-8 p-4 bg-zinc-50 rounded-2xl border border-zinc-100">
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-black text-zinc-900">$119</span>
                <span className="text-zinc-500 text-sm font-medium">sedan</span>
              </div>
              <p className="text-[10px] text-zinc-400 mt-1 uppercase font-bold tracking-tighter">Per visit. SUV $139, truck $159, XL $179</p>
            </div>

            <div className="space-y-4 mb-8 flex-grow">
              {[
                "One maintenance visit",
                "Book the next visit when you want it",
                "Add-ons discussed before work",
                "Nothing is charged automatically"
              ].map((feature, i) => (
                <div key={i} className="flex items-center gap-3 text-sm text-zinc-700">
                  <CheckCircle2 className="h-4 w-4 text-zinc-900" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            <Button className="w-full h-12 rounded-xl" asChild>
              <a href={membershipTextLink('a single maintenance visit')}><MessageSquare className="mr-2 h-4 w-4" /> Ask About a Visit</a>
            </Button>
          </div>

          {/* Bi-Weekly Plan */}
          <div className="bg-zinc-900 text-white rounded-[2rem] p-8 shadow-2xl border border-zinc-800 flex flex-col relative scale-105 z-10">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-[10px] font-black tracking-[0.2em] uppercase">
              Every two weeks
            </div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-white text-zinc-950 rounded-2xl flex items-center justify-center">
                <Crown className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold">Every two weeks</h2>
                <p className="text-xs text-blue-400 uppercase tracking-widest font-bold">Same per-visit price</p>
              </div>
            </div>
            
            <p className="text-sm text-zinc-400 mb-8 leading-relaxed">Two maintenance visits a month, at the same per-visit prices. I confirm the dates before each visit. There is no club fee.</p>
            
            <div className="mb-8 p-4 bg-zinc-800/50 rounded-2xl border border-zinc-700">
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-black text-white">$119</span>
                <span className="text-zinc-400 text-sm font-medium">per sedan visit</span>
              </div>
              <p className="text-[10px] text-zinc-500 mt-1 uppercase font-bold tracking-tighter">Twice a month. Dates confirmed first</p>
            </div>

            <div className="space-y-4 mb-8 flex-grow">
              {[
                "Two maintenance visits a month",
                "Same prices as a single visit",
                "Dates confirmed before each visit",
                "No club fee and nothing billed automatically",
                "Mobile at 40°F and above, or Bellevue drop-off"
              ].map((feature, i) => (
                <div key={i} className="flex items-center gap-3 text-sm text-zinc-300">
                  <CheckCircle2 className="h-4 w-4 text-blue-600" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            <Button className="w-full h-12 rounded-xl bg-white text-zinc-950 hover:bg-zinc-200 shadow-xl shadow-zinc-950/50" asChild>
              <a href={membershipTextLink('visits every two weeks')}><MessageSquare className="mr-2 h-4 w-4" /> Ask About Every Two Weeks</a>
            </Button>
          </div>

          {/* Quarterly Plan */}
          <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-zinc-200 flex flex-col relative transition-transform hover:-translate-y-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-zinc-100 text-zinc-900 rounded-2xl flex items-center justify-center">
                <Shield className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-zinc-900">Seasonal</h2>
                <p className="text-xs text-zinc-500 uppercase tracking-widest font-bold">About four times a year</p>
              </div>
            </div>
            
            <p className="text-sm text-zinc-600 mb-8 leading-relaxed">About four times a year. This is a full detail, not the $119 maintenance visit. Signature Full Detail starts at $279.</p>
            
            <div className="mb-8 p-4 bg-zinc-50 rounded-2xl border border-zinc-100">
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-black text-zinc-900">$279</span>
                <span className="text-zinc-500 text-sm font-medium">full detail, sedan</span>
              </div>
              <p className="text-[10px] text-zinc-400 mt-1 uppercase font-bold tracking-tighter">Quoted before the first visit</p>
            </div>

            <div className="space-y-4 mb-8 flex-grow">
              {[
                "About four full details a year",
                "Signature Full Detail starts at $279",
                "Not the $119 maintenance visit",
                "I quote the vehicle before the first visit"
              ].map((feature, i) => (
                <div key={i} className="flex items-center gap-3 text-sm text-zinc-700">
                  <CheckCircle2 className="h-4 w-4 text-zinc-900" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            <Button className="w-full h-12 rounded-xl" asChild>
              <a href={membershipTextLink('a seasonal full detail')}><MessageSquare className="mr-2 h-4 w-4" /> Ask About Seasonal</a>
            </Button>
          </div>
        </div>

        {/* Requirements */}
        <div className="max-w-3xl mx-auto mt-16 bg-white p-8 rounded-2xl border border-zinc-200 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="h-6 w-6 text-zinc-900" />
            <h3 className="text-xl font-bold text-zinc-900">Before starting a maintenance plan</h3>
          </div>
          <p className="text-zinc-600 mb-4">
            Maintenance pricing is for a vehicle I have already detailed. If it needs a full detail first, I will say so before scheduling a maintenance visit.
          </p>
          <p className="text-zinc-600">
            Nothing is billed automatically. Before a visit repeats, I confirm the price, the date, and what is included.
          </p>
        </div>
        {/* SEO Content Block */}
        <div className="max-w-3xl mx-auto mt-16 bg-zinc-50 p-8 rounded-2xl border border-zinc-200">
          <h2 className="text-2xl font-black text-zinc-900 mb-4">Why maintenance is cheaper than starting over</h2>
          <p className="text-zinc-600 leading-relaxed mb-4">
            A little upkeep keeps salt, spills, pet hair, road film, and everyday mess from turning into another restoration job.
          </p>
          <p className="text-zinc-600 leading-relaxed">
            One visit, or a visit every two weeks, keeps salt, spills, and road film from turning into another restoration. What I do each visit depends on the vehicle that day.
          </p>
        </div>
      </div>
      <RelatedGuides
        topic="maintenance"
        heading="Build a practical maintenance plan"
        intro="Learn how often to detail, how winter driving affects upkeep, and when longer-lasting paint protection makes sense."
      />
    </div>
  );
}
