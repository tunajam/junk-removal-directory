import { Metadata } from 'next';
import Link from 'next/link';
import { config } from '@/lib/config';
import AdSlot from '@/components/AdSlot';

export const metadata: Metadata = {
  title: `What Junk Removal Companies Won't Take (2026 Guide) | ${config.name}`,
  description:
    'Most junk removal companies refuse hazardous waste, chemicals, and certain electronics. Here\'s the full list of items haulers won\'t take — and how to dispose of them.',
  alternates: { canonical: `https://${config.domain}/blog/what-junk-removal-companies-wont-take` },
};

const REFUSED_ITEMS = [
  { category: 'Hazardous Chemicals', items: 'Paint, solvents, pesticides, pool chemicals, motor oil', whyRefused: 'EPA regulations — requires licensed hazmat disposal', alternative: 'Local HHW collection events or drop-off sites' },
  { category: 'Asbestos', items: 'Old insulation, floor tiles, siding (pre-1980 homes)', whyRefused: 'Requires certified abatement — serious health hazard', alternative: 'Licensed asbestos abatement contractor' },
  { category: 'Medical Waste', items: 'Needles, syringes, medications, biohazard materials', whyRefused: 'Biohazard regulations', alternative: 'Pharmacy take-back programs, sharps containers at hospitals' },
  { category: 'Propane Tanks', items: 'BBQ tanks, camping propane, industrial cylinders', whyRefused: 'Explosion risk during transport and at landfill', alternative: 'Propane dealers offer tank exchange/disposal' },
  { category: 'Ammunition & Firearms', items: 'Bullets, shells, guns, fireworks', whyRefused: 'Safety hazard for crew and at disposal facilities', alternative: 'Local police department collection programs' },
  { category: 'Certain Electronics', items: 'CRT monitors/TVs (some companies)', whyRefused: 'Lead content requires special recycling', alternative: 'E-waste recycling centers, Best Buy drop-off' },
];

const SOMETIMES_REFUSED = [
  { item: 'Mattresses', note: 'Some companies take them for an extra fee ($25–$50). Others refuse due to bed bug risk.' },
  { item: 'Tires', note: 'Often accepted for $10–$25 each. Some won\'t take them at all — landfills charge extra.' },
  { item: 'Refrigerators/AC Units', note: 'Require Freon removal first. Many haulers handle this, but charge $25–$50 extra.' },
  { item: 'Hot Tubs', note: 'Most companies will take them, but expect $200–$400+ for disassembly and hauling.' },
  { item: 'Concrete/Brick', note: 'Heavy materials cost more. Some haulers cap weight; others refuse large quantities.' },
  { item: 'Pianos', note: 'Accepted by most, but the weight (400–1,000 lbs) means a higher quote.' },
];

const CITY_LINKS = [
  { name: 'New York', state: 'new-york', city: 'new-york' },
  { name: 'Los Angeles', state: 'california', city: 'los-angeles' },
  { name: 'Chicago', state: 'illinois', city: 'chicago' },
  { name: 'Houston', state: 'texas', city: 'houston' },
  { name: 'Atlanta', state: 'georgia', city: 'atlanta' },
  { name: 'Denver', state: 'colorado', city: 'denver' },
  { name: 'Miami', state: 'florida', city: 'miami' },
  { name: 'Seattle', state: 'washington', city: 'seattle' },
];

const FAQ = [
  {
    q: 'Will junk removal take old paint cans?',
    a: 'Not if they contain liquid paint. Dried-out, empty cans are usually fine. To dispose of liquid paint, check your city\'s household hazardous waste (HHW) program — most offer free drop-off days several times per year.',
  },
  {
    q: 'Can junk removal companies take a refrigerator?',
    a: 'Yes, most can. Refrigerators contain Freon, which must be properly recovered. Many junk removal companies are equipped to handle this, though some charge a small surcharge ($25–$50) for the service.',
  },
  {
    q: 'What happens to items after junk removal picks them up?',
    a: 'Reputable companies sort items into three streams: donation (usable items go to charities), recycling (metals, electronics, cardboard), and landfill (everything else). Ask your hauler about their diversion rate.',
  },
  {
    q: 'Can I put hazardous waste in a dumpster rental instead?',
    a: 'No. Dumpster rental companies have the same restrictions. Hazardous materials are regulated by the EPA regardless of how you\'re disposing of them. Use your local HHW program.',
  },
];

export default function WhatJunkRemovalWontTakePost() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <section className="bg-primary text-white py-12 px-4">
        <div className="max-w-3xl mx-auto">
          <p className="text-accent text-sm font-medium mb-2">
            <Link href="/blog" className="hover:underline">← Blog</Link>
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold">
            What Junk Removal Companies Won&apos;t Take
          </h1>
          <p className="text-white/60 mt-2 text-sm">March 15, 2026 · 8 min read</p>
        </div>
      </section>

      <AdSlot position="top" className="max-w-3xl mx-auto mt-6 px-4" />

      <article className="max-w-3xl mx-auto px-4 py-12 prose prose-lg">
        <p>
          Junk removal companies will take almost anything — old furniture, appliances, yard waste,
          construction debris. But there&apos;s a short list of items that virtually every hauler
          will refuse.
        </p>
        <p>
          Knowing what&apos;s off-limits before you book saves you time, money, and an awkward
          conversation with the crew standing in your driveway.
        </p>

        <div className="not-prose bg-accent/10 border border-accent/20 rounded-xl p-6 my-8">
          <p className="font-bold text-primary text-lg mb-2">The Quick List</p>
          <p className="text-sm text-gray-700 mb-2">Items almost no junk removal company will take:</p>
          <ul className="text-sm space-y-1 text-gray-700">
            <li>🚫 Hazardous chemicals (paint, solvents, pesticides)</li>
            <li>🚫 Asbestos-containing materials</li>
            <li>🚫 Medical waste (needles, biohazards)</li>
            <li>🚫 Propane tanks and compressed gas cylinders</li>
            <li>🚫 Ammunition, firearms, explosives</li>
            <li>🚫 Some electronics with lead (old CRT TVs)</li>
          </ul>
        </div>

        <h2>Items Junk Removal Companies Always Refuse</h2>
        <p>
          These items are universally refused due to safety regulations, EPA requirements, or
          liability concerns:
        </p>

        <div className="not-prose overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-primary/5">
                <th className="text-left p-3 border border-gray-200 font-semibold">Category</th>
                <th className="text-left p-3 border border-gray-200 font-semibold">Examples</th>
                <th className="text-left p-3 border border-gray-200 font-semibold">How to Dispose</th>
              </tr>
            </thead>
            <tbody>
              {REFUSED_ITEMS.map((row) => (
                <tr key={row.category}>
                  <td className="p-3 border border-gray-200 font-medium">{row.category}</td>
                  <td className="p-3 border border-gray-200 text-gray-600">{row.items}</td>
                  <td className="p-3 border border-gray-200 text-gray-600">{row.alternative}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2>Items That Depend on the Company</h2>
        <p>
          These items fall into a gray area. Some haulers take them with a surcharge; others won&apos;t
          touch them. Always ask when you book.
        </p>

        {SOMETIMES_REFUSED.map((item) => (
          <div key={item.item}>
            <h3>{item.item}</h3>
            <p>{item.note}</p>
          </div>
        ))}

        <h2>How to Find Out What Your Local Hauler Accepts</h2>
        <p>
          Policies vary by company and location. Here&apos;s how to avoid surprises:
        </p>
        <ol>
          <li>
            <strong>Call or text before booking.</strong> Describe exactly what you have. Be specific
            — &ldquo;old paint&rdquo; isn&apos;t the same as &ldquo;empty paint cans.&rdquo;
          </li>
          <li>
            <strong>Send photos.</strong> Most companies can give you a yes/no in minutes if they
            can see the items.
          </li>
          <li>
            <strong>Ask about surcharges.</strong> Items like mattresses, tires, and refrigerators
            are often accepted for an extra fee. Know the price upfront.
          </li>
          <li>
            <strong>Get multiple quotes.</strong> One company&apos;s &ldquo;no&rdquo; is another
            company&apos;s &ldquo;sure, $25 extra.&rdquo;{' '}
            <Link href="/" className="text-accent-dark hover:underline">Compare haulers in your city →</Link>
          </li>
        </ol>

        <h2>What About Eco-Friendly Disposal?</h2>
        <p>
          If you care about where your stuff ends up, look for companies that prioritize donation and
          recycling.{' '}
          <Link href="/blog/eco-friendly-junk-disposal" className="text-accent-dark hover:underline">
            Read our guide to eco-friendly junk disposal →
          </Link>
        </p>
        <p>
          Many haulers partner with local charities to donate usable furniture, clothing, and
          appliances. Some advertise their landfill diversion rates — 60%+ is a good benchmark.
        </p>

        <h2>How to Dispose of Refused Items</h2>
        <p>For the stuff haulers won&apos;t take, here are your best options:</p>
        <ul>
          <li>
            <strong>Household Hazardous Waste (HHW) events:</strong> Most cities offer free
            collection days 2–4 times per year. Search &ldquo;[your city] household hazardous waste&rdquo;
            for dates.
          </li>
          <li>
            <strong>Retailer take-back programs:</strong> Best Buy accepts electronics. Home Depot
            takes rechargeable batteries. AutoZone takes motor oil.
          </li>
          <li>
            <strong>Pharmacy drug disposal:</strong> Walgreens, CVS, and most hospitals accept unused
            medications.
          </li>
          <li>
            <strong>Specialized contractors:</strong> For asbestos, lead paint, or large quantities of
            hazmat, hire a licensed abatement company.
          </li>
        </ul>

        <h2>Find Haulers in Your Area</h2>
        <div className="not-prose grid grid-cols-2 sm:grid-cols-4 gap-3">
          {CITY_LINKS.map((c) => (
            <Link
              key={c.city}
              href={`/${c.state}/${c.city}`}
              className="block text-center p-3 bg-primary/5 rounded-lg hover:bg-primary/10 transition-colors text-primary font-medium text-sm"
            >
              {c.name}
            </Link>
          ))}
        </div>

        <h2>Frequently Asked Questions</h2>
        {FAQ.map((f) => (
          <div key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
      </article>

      <AdSlot position="sidebar" className="max-w-3xl mx-auto px-4 mb-8" />

      <section className="max-w-3xl mx-auto px-4 pb-12">
        <div className="bg-primary/5 border border-primary/10 rounded-xl p-8 text-center">
          <h2 className="text-xl font-bold text-primary mb-2">Not Sure What They&apos;ll Take?</h2>
          <p className="text-gray-600 mb-4">
            Find haulers near you and ask them directly. Compare prices, read reviews, book online.
          </p>
          <Link
            href="/"
            className="inline-block bg-accent text-primary font-semibold px-6 py-3 rounded-lg hover:bg-accent-dark transition-colors"
          >
            Find Haulers Near You →
          </Link>
        </div>
      </section>
    </>
  );
}
