import { Metadata } from 'next';
import Link from 'next/link';
import { config } from '@/lib/config';
import AdSlot from '@/components/AdSlot';

export const metadata: Metadata = {
  title: `Estate Cleanout Services: What to Expect and Cost (2026) | ${config.name}`,
  description:
    'Estate cleanout services cost $1,000–$5,000+ depending on home size. Learn what to expect, how pricing works, and how to find reputable estate cleanout companies.',
  alternates: { canonical: `https://${config.domain}/blog/estate-cleanout-services` },
};

const COST_BY_SIZE = [
  { homeSize: '1-bedroom apartment', truckLoads: '½ – 1', costRange: '$400 – $800' },
  { homeSize: '2-bedroom home', truckLoads: '1 – 2', costRange: '$800 – $1,500' },
  { homeSize: '3-bedroom home', truckLoads: '2 – 3', costRange: '$1,200 – $2,500' },
  { homeSize: '4+ bedroom home', truckLoads: '3 – 5', costRange: '$2,000 – $5,000+' },
  { homeSize: 'Hoarder home', truckLoads: '4 – 8+', costRange: '$3,000 – $10,000+' },
];

const TIMELINE = [
  { phase: 'Initial walkthrough', duration: '1–2 hours', description: 'Company assesses the home, estimates volume, gives quote' },
  { phase: 'Item sorting', duration: '1–3 days', description: 'Keep, donate, sell, and dispose piles are separated' },
  { phase: 'Valuables removed', duration: 'Same day', description: 'Family takes personal items, documents, heirlooms' },
  { phase: 'Donation pickup', duration: '1–2 days', description: 'Usable items go to charities' },
  { phase: 'Junk removal', duration: '1–2 days', description: 'Crew hauls remaining items' },
  { phase: 'Broom-clean', duration: '2–4 hours', description: 'Basic sweep-out so the home is presentable' },
];

const CITY_LINKS = [
  { name: 'New York', state: 'new-york', city: 'new-york' },
  { name: 'Los Angeles', state: 'california', city: 'los-angeles' },
  { name: 'Chicago', state: 'illinois', city: 'chicago' },
  { name: 'Houston', state: 'texas', city: 'houston' },
  { name: 'Phoenix', state: 'arizona', city: 'phoenix' },
  { name: 'Atlanta', state: 'georgia', city: 'atlanta' },
  { name: 'Miami', state: 'florida', city: 'miami' },
  { name: 'Seattle', state: 'washington', city: 'seattle' },
];

const FAQ = [
  {
    q: 'How much does an estate cleanout cost?',
    a: 'Estate cleanouts typically cost $1,000–$5,000 for a standard home. A small apartment might run $400–$800, while a large home with a full basement and attic can cost $3,000–$5,000+. Hoarder situations can exceed $10,000. Get multiple quotes to compare.',
  },
  {
    q: 'How long does an estate cleanout take?',
    a: 'A small apartment can be cleared in a day. A typical 3-bedroom home takes 2–4 days when you include sorting, donating, and hauling. Larger homes or hoarder situations can take a week or more.',
  },
  {
    q: 'What\'s the difference between estate cleanout and junk removal?',
    a: 'Junk removal is a single pickup — the crew loads what you point to and leaves. Estate cleanout is a full-service process that includes sorting, donating, hauling, and sometimes cleaning. It\'s designed for clearing an entire home, usually after someone passes away or moves to assisted living.',
  },
  {
    q: 'Can I sell valuable items before the cleanout?',
    a: 'Absolutely — and you should. Go through the home first and remove anything of significant value: jewelry, antiques, collectibles, important documents. Some estate cleanout companies also offer consignment or estate sale services to help you maximize value.',
  },
  {
    q: 'Do estate cleanout companies donate items?',
    a: 'Most reputable companies do. They\'ll sort usable items — furniture, clothing, kitchenware, working electronics — and deliver them to local charities. This reduces landfill waste and can sometimes provide a tax deduction receipt.',
  },
];

export default function EstateCleanoutServicesPost() {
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
            Estate Cleanout Services: What to Expect and Cost
          </h1>
          <p className="text-white/60 mt-2 text-sm">March 15, 2026 · 10 min read</p>
        </div>
      </section>

      <AdSlot position="top" className="max-w-3xl mx-auto mt-6 px-4" />

      <article className="max-w-3xl mx-auto px-4 py-12 prose prose-lg">
        <p>
          Clearing out an entire home is one of the hardest jobs most people will ever face — both
          physically and emotionally. Whether it&apos;s after a loved one passes, a move to assisted
          living, or a foreclosure, the sheer volume of stuff in a lived-in home is staggering.
        </p>
        <p>
          Estate cleanout services exist to handle the heavy lifting. Here&apos;s what the process
          actually looks like, what it costs, and how to find a company you can trust.
        </p>

        <div className="not-prose bg-accent/10 border border-accent/20 rounded-xl p-6 my-8">
          <p className="font-bold text-primary text-lg mb-2">Quick Cost Overview</p>
          <ul className="text-sm space-y-1 text-gray-700">
            <li>🏠 <strong>Small apartment:</strong> $400 – $800</li>
            <li>🏡 <strong>Average 3-bed home:</strong> $1,200 – $2,500</li>
            <li>🏘️ <strong>Large home (4+ bed):</strong> $2,000 – $5,000+</li>
            <li>📦 <strong>Hoarder situation:</strong> $3,000 – $10,000+</li>
          </ul>
        </div>

        <h2>What Is an Estate Cleanout?</h2>
        <p>
          An estate cleanout is more than just junk removal. It&apos;s a complete clearing of a home
          — every room, every closet, the garage, basement, attic, and yard. The goal is to leave
          the property empty and broom-clean, ready for sale, rental, or new occupants.
        </p>
        <p>
          Full-service estate cleanout companies handle:
        </p>
        <ul>
          <li>Sorting items into keep, donate, sell, and dispose categories</li>
          <li>Hauling all unwanted items</li>
          <li>Coordinating donations to local charities</li>
          <li>Basic cleaning after removal</li>
          <li>Sometimes: estate sales, consignment, or auction services</li>
        </ul>

        <h2>Estate Cleanout Cost by Home Size</h2>

        <div className="not-prose overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-primary/5">
                <th className="text-left p-3 border border-gray-200 font-semibold">Home Size</th>
                <th className="text-left p-3 border border-gray-200 font-semibold">Truck Loads</th>
                <th className="text-left p-3 border border-gray-200 font-semibold">Cost Range</th>
              </tr>
            </thead>
            <tbody>
              {COST_BY_SIZE.map((row) => (
                <tr key={row.homeSize}>
                  <td className="p-3 border border-gray-200 font-medium">{row.homeSize}</td>
                  <td className="p-3 border border-gray-200 text-gray-600">{row.truckLoads}</td>
                  <td className="p-3 border border-gray-200 text-accent-dark font-semibold">{row.costRange}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p>
          These ranges reflect full-service cleanouts including sorting and hauling.{' '}
          <Link href="/blog/how-much-does-junk-removal-cost" className="text-accent-dark hover:underline">
            See general junk removal pricing →
          </Link>
        </p>

        <h2>What Affects the Price</h2>
        <ul>
          <li><strong>Volume of items:</strong> The #1 factor. More stuff = more truck loads = higher cost.</li>
          <li><strong>Accessibility:</strong> Walk-up apartments, narrow staircases, and homes without elevator access add labor time.</li>
          <li><strong>Sorting requirements:</strong> If the family wants items carefully sorted vs. &ldquo;take everything,&rdquo; sorting adds time and cost.</li>
          <li><strong>Hazardous materials:</strong> Old paint, chemicals, or asbestos require special handling.</li>
          <li><strong>Location:</strong> Coastal and urban areas cost more than rural or Midwest locations.</li>
          <li><strong>Condition:</strong> Hoarder situations, pest issues, or heavy soiling increase the price significantly.</li>
        </ul>

        <h2>The Estate Cleanout Process</h2>

        <div className="not-prose overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-primary/5">
                <th className="text-left p-3 border border-gray-200 font-semibold">Phase</th>
                <th className="text-left p-3 border border-gray-200 font-semibold">Duration</th>
                <th className="text-left p-3 border border-gray-200 font-semibold">What Happens</th>
              </tr>
            </thead>
            <tbody>
              {TIMELINE.map((row) => (
                <tr key={row.phase}>
                  <td className="p-3 border border-gray-200 font-medium">{row.phase}</td>
                  <td className="p-3 border border-gray-200 text-gray-600">{row.duration}</td>
                  <td className="p-3 border border-gray-200 text-gray-600">{row.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2>Before You Hire: What to Do First</h2>
        <p>
          Before any cleanout company sets foot in the home, the family should:
        </p>
        <ol>
          <li>
            <strong>Remove valuables and personal documents.</strong> Walk through the home and take
            anything of sentimental or financial value: jewelry, photo albums, financial records,
            legal documents, heirlooms.
          </li>
          <li>
            <strong>Check for hidden items.</strong> People stash cash, jewelry, and important
            papers in surprising places — inside books, taped under drawers, in coat pockets, in
            freezers. Do a thorough sweep.
          </li>
          <li>
            <strong>Decide on an estate sale.</strong> If there are antiques, collectibles, or
            high-value furniture, an estate sale before the cleanout can offset costs significantly.
          </li>
          <li>
            <strong>Get 3+ cleanout quotes.</strong> Prices vary widely.{' '}
            <Link href="/" className="text-accent-dark hover:underline">Compare companies in your area →</Link>
          </li>
        </ol>

        <h2>How to Choose an Estate Cleanout Company</h2>
        <p>Not all companies are equal. Here&apos;s what to look for:</p>
        <ul>
          <li><strong>Licensed and insured.</strong> Non-negotiable. Ask for proof.</li>
          <li><strong>Transparent pricing.</strong> Get a written quote. Be wary of companies that won&apos;t give a number until they start.</li>
          <li><strong>Donation practices.</strong> Good companies donate usable items. Ask where donations go and whether they provide tax receipts.</li>
          <li><strong>Reviews and references.</strong> Check Google reviews. Ask for references from past estate cleanout clients specifically.</li>
          <li><strong>Sensitivity.</strong> Estate cleanouts are emotional. The best companies understand this and treat clients with patience and respect.</li>
        </ul>

        <h2>Estate Cleanout vs DIY</h2>
        <p>
          Can you clean out a home yourself? Sure. But here&apos;s what that actually involves:
        </p>
        <ul>
          <li>Multiple trips to the dump (dump fees: $30–$80 per load)</li>
          <li>Renting a truck or dumpster ($300–$600)</li>
          <li>20–60+ hours of physical labor</li>
          <li>Coordinating donation pickups</li>
          <li>Dealing with hazardous materials yourself</li>
        </ul>
        <p>
          For a small apartment, DIY can make sense. For a full home — especially during an already
          stressful time — hiring professionals is usually worth every dollar.
        </p>

        <h2>Find Estate Cleanout Services Near You</h2>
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
          <h2 className="text-xl font-bold text-primary mb-2">Need an Estate Cleanout?</h2>
          <p className="text-gray-600 mb-4">
            Compare trusted estate cleanout companies near you. Free quotes, compassionate service.
          </p>
          <Link
            href="/"
            className="inline-block bg-accent text-primary font-semibold px-6 py-3 rounded-lg hover:bg-accent-dark transition-colors"
          >
            Find Companies Near You →
          </Link>
        </div>
      </section>
    </>
  );
}
