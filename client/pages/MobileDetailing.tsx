import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Check, CloudSnow, MessageSquare, Sun } from 'lucide-react';
import RelatedGuides from '../components/RelatedGuides';
import { trackBookingHandoff, trackEvent } from '../lib/analytics';
import { getSquareBookingLink } from '../lib/constants';
import { BUSINESS } from '@/shared/data/seo';
import { PHOTOS } from '@/shared/data/photos';

const textHref = 'sms:+17123056313?body=Hi%20Bryan%2C%20I%27m%20interested%20in%20mobile%20detailing.%20Here%20are%20photos%20of%20my%20vehicle%3A';
const bookingHref = getSquareBookingLink();

const faqs = [
  {
    question: 'How does mobile detailing work?',
    answer: 'You book an appointment and I come to your home or workplace in the Omaha area with everything needed to detail your vehicle on site. You hand over the keys and go about your day. There is no drive to a shop and no waiting room.',
  },
  {
    question: 'What areas do you serve for mobile detailing?',
    answer: 'Mobile detailing is available in Bellevue, Omaha, Papillion, La Vista, Ralston, Gretna, Elkhorn, Council Bluffs, and the surrounding area. If you are unsure whether your location is covered, text me and ask.',
  },
  {
    question: 'What happens with mobile detailing in the winter?',
    answer: 'Once temperatures drop too low to work with water outdoors, mobile service is not possible. Water freezes, products do not behave, and the result suffers. During the cold months, appointments move to drop-off at my Bellevue location. The same services and the same quality, just indoors where the work can be done properly.',
  },
  {
    question: 'Is mobile detailing more expensive than drop-off?',
    answer: 'Pricing is based on the service and the condition of the vehicle, not on whether I come to you or you drop off. The quote process is the same either way.',
  },
  {
    question: 'Which services can be done mobile?',
    answer: 'Interior detailing, exterior detailing, full details, and maintenance details can all be done mobile in suitable weather. Paint correction and ceramic coating are scheduled as drop-off appointments so the work happens in a controlled environment.',
  },
];

export default function MobileDetailing() {
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Mobile Car Detailing in Omaha & Bellevue',
    description: 'Mobile car detailing across the Omaha area. Interior, exterior, and full details performed at your home or workplace. Drop-off is available in Bellevue during winter.',
    provider: {
      '@type': 'AutomotiveBusiness',
      '@id': 'https://bryansdetailingomaha.com/#business',
      name: BUSINESS.name,
      telephone: BUSINESS.telephone,
      address: {
        '@type': 'PostalAddress',
        ...BUSINESS.address,
      },
    },
    areaServed: BUSINESS.areaServed.map((name) => ({ '@type': 'Place', name })),
    url: 'https://bryansdetailingomaha.com/mobile-detailing',
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };

  return (
    <div className="min-h-screen bg-white text-slate-950">
      <Helmet>
        <meta property="og:image" content={`https://bryansdetailingomaha.com${PHOTOS.detailWork}`} />
        <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <section className="border-b border-slate-200 bg-white">
        <div className="container mx-auto grid gap-10 px-4 py-14 lg:grid-cols-[1fr_.95fr] lg:items-center lg:py-20">
          <div className="max-w-3xl">
            <p className="font-black text-blue-700">Owner-operated mobile service</p>
            <h1 className="mt-4 text-5xl font-black leading-[.98] tracking-tight sm:text-6xl">Mobile Car Detailing in Omaha &amp; Bellevue</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">I bring the detail work to your driveway. Book an appointment and I come to your home or workplace in the Omaha area. You hand over the keys and get on with your day while your vehicle is detailed on site.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={bookingHref} onClick={(event) => trackBookingHandoff(event, { location: 'mobile_hero' })} className="inline-flex min-h-14 items-center justify-center gap-2 bg-blue-600 px-7 font-black text-white hover:bg-blue-700">Book Your Appointment <ArrowRight className="h-5 w-5" /></a>
              <a href={textHref} onClick={() => trackEvent('click_text_quote', { location: 'mobile_hero' })} className="inline-flex min-h-14 items-center justify-center gap-2 border border-slate-300 px-7 font-black text-slate-900 hover:border-blue-600 hover:text-blue-700"><MessageSquare className="h-5 w-5" /> Text for a Quote</a>
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-500">Mobile appointments depend on weather. In winter, service moves to drop-off in Bellevue.</p>
          </div>
          <img src={PHOTOS.detailWork} alt="Mobile car detailing work in progress in the Omaha area" className="aspect-[4/3] w-full object-cover" />
        </div>
      </section>

      <section className="border-b border-slate-200 bg-slate-950 text-white">
        <div className="container mx-auto grid px-4 md:grid-cols-4">
          {['I come to your home or work', 'Interior, exterior, and full details', 'One visit, with the result checked before I leave', 'Winter drop-off option in Bellevue'].map((item) => (
            <div key={item} className="flex min-h-20 items-center gap-3 border-b border-slate-800 py-4 last:border-b-0 md:border-b-0 md:border-r md:px-5 first:pl-0 last:border-r-0">
              <Check className="h-5 w-5 shrink-0 text-blue-400" />
              <span className="text-sm font-black">{item}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="border-b border-slate-200 py-14 lg:py-20">
        <div className="container mx-auto grid gap-10 px-4 lg:grid-cols-[.78fr_1.22fr]">
          <div>
            <h2 className="text-4xl font-black tracking-tight">How mobile detailing works</h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">Three steps. No waiting room and no arranging a ride.</p>
          </div>
          <div className="grid gap-px bg-slate-200 sm:grid-cols-3">
            {[
              ['1. Book', 'Choose your service and pick a time online. Texting photos of your vehicle first gets you the most accurate recommendation.'],
              ['2. I come to you', 'I arrive with everything needed and detail your vehicle in your driveway or parking spot while you go about your day.'],
              ['3. Walkaround', 'We do a final walkaround together so you can see the result before I leave.'],
            ].map(([title, body]) => (
              <div key={title} className="bg-white p-6">
                <h3 className="text-lg font-black">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-slate-50 py-14 lg:py-20">
        <div className="container mx-auto grid gap-10 px-4 lg:grid-cols-[1fr_.95fr] lg:items-center">
          <div>
            <p className="flex items-center gap-2 font-black text-blue-800"><CloudSnow className="h-5 w-5" /> Nebraska winters are real</p>
            <h2 className="mt-4 text-4xl font-black tracking-tight">Mobile in the warm months. Drop-off in the cold.</h2>
            <div className="mt-4 space-y-4 text-lg leading-8 text-slate-600">
              <p>Once temperatures drop too low to work with water outdoors, mobile detailing is not possible. Water freezes, products do not behave the way they should, and I will not sell a detail I cannot do properly.</p>
              <p>During the cold months, appointments move to <strong className="text-slate-900">drop-off at my Bellevue location</strong>. Same services, same quality, indoors, where the work can be done regardless of the weather.</p>
              <p>If you book mobile and a cold snap hits, I will contact you to switch the appointment to drop-off.</p>
            </div>
            <div className="mt-8">
              <Link to="/book" className="inline-flex min-h-14 items-center justify-center gap-2 bg-slate-950 px-7 font-black text-white hover:bg-slate-800">Book Your Appointment <ArrowRight className="h-5 w-5" /></Link>
            </div>
          </div>
          <div className="grid gap-4">
            <div className="border border-slate-200 bg-white p-6">
              <h3 className="flex items-center gap-2 text-lg font-black"><Sun className="h-5 w-5 text-blue-700" /> Mobile season</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">Spring through fall, I come to homes and workplaces across the Omaha area. Interior details, exterior details, full details, and maintenance visits.</p>
            </div>
            <div className="border border-slate-200 bg-white p-6">
              <h3 className="flex items-center gap-2 text-lg font-black"><CloudSnow className="h-5 w-5 text-blue-700" /> Winter drop-off</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">When it is too cold for mobile work, drop your vehicle at my Bellevue location. Paint correction and ceramic coating are drop-off appointments year round.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 py-14 lg:py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-black tracking-tight">Mobile service areas</h2>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">Mobile detailing is available throughout the Omaha metro. Not sure if your spot is covered? Text me and ask.</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {BUSINESS.areaServed.map((area) => (
              <span key={area} className="border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700">{area}</span>
            ))}
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              { to: '/services/category/interior-detailing', label: 'Interior Detailing' },
              { to: '/services/category/exterior-detailing', label: 'Exterior Detailing' },
              { to: '/services/category/full-detailing', label: 'Full Detail Packages' },
            ].map((item) => (
              <Link key={item.to} to={item.to} className="group flex items-center justify-between border border-slate-300 p-5 hover:border-blue-600">
                <span className="font-black group-hover:text-blue-700">{item.label}</span>
                <ArrowRight className="h-5 w-5 text-slate-400 group-hover:text-blue-700" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="container mx-auto grid gap-10 px-4 lg:grid-cols-[.78fr_1.22fr]">
          <div>
            <h2 className="text-4xl font-black tracking-tight">Mobile detailing questions</h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">Straight answers, including the winter question people ask most often.</p>
          </div>
          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {faqs.map((item) => (
              <div key={item.question} className="py-5">
                <h3 className="text-lg font-black">{item.question}</h3>
                <p className="mt-2 leading-7 text-slate-600">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <RelatedGuides topic="local" heading="Mobile detailing guides" intro="Compare mobile and drop-off, see what a detail costs, and plan around Nebraska weather." />

      <section className="bg-slate-950 py-14 text-white lg:py-20">
        <div className="container mx-auto flex flex-col justify-between gap-7 px-4 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl font-black tracking-tight">Ready to book your mobile detail?</h2>
            <p className="mt-3 max-w-2xl leading-7 text-slate-300">Pick a time online, or text photos of your vehicle first for the fastest recommendation.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link to="/book" onClick={() => trackEvent('begin_booking', { location: 'mobile_closing' })} className="inline-flex min-h-14 items-center justify-center gap-2 bg-blue-600 px-7 font-black text-white hover:bg-blue-700">Book Your Appointment <ArrowRight className="h-5 w-5" /></Link>
            <a href={textHref} onClick={() => trackEvent('click_text_quote', { location: 'mobile_closing' })} className="inline-flex min-h-14 items-center justify-center gap-2 border border-slate-600 px-7 font-black text-white hover:border-blue-400"><MessageSquare className="h-5 w-5" /> Text for a Quote</a>
          </div>
        </div>
      </section>
    </div>
  );
}
