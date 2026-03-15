import { Metadata } from 'next';
import Link from 'next/link';
import { config } from '@/lib/config';
import AdSlot from '@/components/AdSlot';

export const metadata: Metadata = {
  title: `Garage Cleanout: DIY vs Hiring a Pro (Cost & Time Comparison) | ${config.name}`,
  description:
    'Should you clean out your garage yourself or hire a pro? We compare DIY vs professional garage cleanout costs, time, and effort to help you decide.',
  alternates: { canonical: `https://${config.domain}/blog/garage-cleanout-diy-vs-pro` },
};

const COMPARISON = [
  { factor: 'Total Cost', diy: '$100 – $350', pro: '$300 – $700' },
  { factor: 'Time Required', diy: '6 – 16 hours', pro: '1 – 3 hours' },
  { factor: 'Physical Labor', diy: 'All you', pro: 'None (crew handles it)' },
  { factor: 'Dump Trips', diy: '2 – 5 trips', pro: '0 (included)' },
  { factor: 'Truck/Trailer Needed', diy: 'Yes (rental $50–$150)', pro: 'No' },
  { factor: 'Dump Fees', diy: '$30 – $80 per load', pro: 'Included in price' },
  { factor: 'Donation Coordination', diy: 'You arrange pickups', pro: 'Company handles it' },
  { factor: 'Heavy Item Handling', diy: 'Recruit friends', pro: 'Professional crew' },
];

const CITY_LINKS = [
  { name: 'New York', state: 'new-york', city: 'new-york' },
  { name: 'Los Angeles', state: 'california', city: 'los-angeles' },
  { name: 'Chicago', state: 'illinois', city: 'chicago' },
  { name: 'Houston', state: 'texas', city: 'houston' },
  { name: 'Phoenix', state: 'arizona', city: 'phoenix' },
  { name: 'Dallas', state: 'texas', city: 'dallas' },
  { name: 'Miami', state: 'florida', city: 'miami' },
  { name: 'Seattle', state: 'washington', city: 'seattle' },
];

const FAQ = [
  {
    q: 'How much does a professional garage cleanout cost?',
    a: 'A professional garage cleanout typically costs $300–$700, depending on how much stuff you have. A lightly cluttered single-car garage might run $200–$350, while a packed two-car garage can cost $500–$700. The price includes labor, hauling, and disposal fees.',
  },
  {
    q: 'How long does it take to clean out a garage?',
    a: 'DIY, expect 6–16 hours spread over a weekend (including dump runs). A professional crew can clear a two-car garage in 1–3 hours. The difference is manpower and a truck that\'s already there.',
  },
  {
    q: 'What should I do with stuff I want to keep?',
    a: 'Before anyone starts removing items, separate your keepers. Move them to a different area of the house or clearly mark them. Most junk removal crews will only take what you point to — but it\'s easier when keep items are already out of the way.',
  },
  {
    q: 'Can I just rent a dumpster for a garage cleanout?',
    a: 'You can, but it\'s often more expensive than junk removal when you factor in the rental fee ($300–$500), your loading time (6+ hours), and having a dumpster in your driveway for a week. For a one-time garage cleanout, junk removal is usually the better deal.',
  },
];

export default function GarageCleanoutDiyVsProPost() {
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
            Garage Cleanout: DIY vs Hiring a Pro
          </h1>
          <p className="text-white/60 mt-2 text-sm">March 15, 2026 · 8 min read</p>
        </div>
      </section>

      <AdSlot position="top" className="max-w-3xl mx-auto mt-6 px-4" />

      <article className="max-w-3xl mx-auto px-4 py-12 prose prose-lg">
        <p>
          Your garage has become a storage unit. You can&apos;t park in it. You can barely walk
          through it. It&apos;s time for a cleanout — but should you tackle it yourself or hire
          someone?
        </p>
        <p>
          Both options work. The right choice depends on how much stuff you have, your physical
          ability, and what your time is worth. Let&apos;s break it down honestly.
        </p>

        <div className="not-prose bg-accent/10 border border-accent/20 rounded-xl p-6 my-8">
          <p className="font-bold text-primary text-lg mb-2">The Bottom Line</p>
          <ul className="text-sm space-y-1 text-gray-700">
            <li>💰 <strong>DIY cost:</strong> $100 – $350 (but 6–16 hours of your time)</li>
            <li>💰 <strong>Pro cost:</strong> $300 – $700 (done in 1–3 hours)</li>
            <li>⏱️ <strong>Time savings with a pro:</strong> 5–13 hours</li>
            <li>💪 <strong>Best for DIY:</strong> Light clutter, no heavy items</li>
            <li>🚚 <strong>Best for pros:</strong> Full garages, heavy items, no truck</li>
          </ul>
        </div>

        <h2>Cost Comparison: DIY vs Professional</h2>

        <div className="not-prose overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-primary/5">
                <th className="text-left p-3 border border-gray-200 font-semibold">Factor</th>
                <th className="text-left p-3 border border-gray-200 font-semibold">DIY</th>
                <th className="text-left p-3 border border-gray-200 font-semibold">Professional</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON.map((row) => (
                <tr key={row.factor}>
                  <td className="p-3 border border-gray-200 font-medium">{row.factor}</td>
                  <td className="p-3 border border-gray-200 text-gray-600">{row.diy}</td>
                  <td className="p-3 border border-gray-200 text-gray-600">{row.pro}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2>The DIY Garage Cleanout</h2>
        <h3>What It Actually Takes</h3>
        <p>
          People underestimate DIY garage cleanouts. Here&apos;s the real process:
        </p>
        <ol>
          <li><strong>Sort everything</strong> (2–4 hours). Pull items out, decide keep/donate/trash for each one. This is the slowest part because every box is a decision.</li>
          <li><strong>Load your vehicle</strong> (1–2 hours). Unless you own a truck or trailer, you&apos;ll need to rent one. Most sedans and SUVs can only handle small loads.</li>
          <li><strong>Drive to the dump</strong> (1–2 hours per trip). Most garages require 2–5 dump trips. Each trip is 30–60 minutes round-trip plus waiting in line.</li>
          <li><strong>Coordinate donations</strong> (1–3 hours). Schedule a charity pickup or drive usable items to Goodwill/Salvation Army yourself.</li>
          <li><strong>Sweep and organize what remains</strong> (1–2 hours). The final cleanup.</li>
        </ol>
        <p>
          Total: 6–16 hours depending on how packed your garage is. That&apos;s an entire weekend.
        </p>

        <h3>DIY Costs Add Up</h3>
        <ul>
          <li><strong>Truck or trailer rental:</strong> $50–$150 for a half-day</li>
          <li><strong>Dump fees:</strong> $30–$80 per load (most garages = 2–4 loads)</li>
          <li><strong>Gas:</strong> $15–$30 for multiple trips</li>
          <li><strong>Supplies:</strong> Trash bags, gloves, maybe a hand truck ($20–$40)</li>
          <li><strong>Your time:</strong> At $30/hour, 10 hours = $300 in opportunity cost</li>
        </ul>
        <p>
          When you add it all up, DIY costs $100–$350 in cash — but $400–$800 when you include
          your time.
        </p>

        <h3>When DIY Makes Sense</h3>
        <ul>
          <li>You have a truck or trailer already</li>
          <li>The garage is only lightly cluttered</li>
          <li>No heavy items (workbenches, safes, exercise equipment)</li>
          <li>You enjoy the process and want to sort carefully</li>
          <li>You&apos;re on a very tight budget</li>
        </ul>

        <h2>Hiring a Professional</h2>
        <h3>What the Experience Is Like</h3>
        <p>
          Here&apos;s what happens when you hire a junk removal company for a garage cleanout:
        </p>
        <ol>
          <li><strong>You book online or by phone</strong> (5 minutes)</li>
          <li><strong>A crew arrives with a truck</strong> (same-day or next-day)</li>
          <li><strong>They give you an on-site quote</strong> (5 minutes)</li>
          <li><strong>You point at what goes</strong> (they don&apos;t touch what you want to keep)</li>
          <li><strong>They load everything and drive away</strong> (30 min – 2 hours)</li>
          <li><strong>You pay after the job is done</strong></li>
        </ol>
        <p>
          Total time from your end: about 30 minutes of decisions. The crew handles everything
          else.{' '}
          <Link href="/blog/how-to-prepare-for-junk-removal" className="text-accent-dark hover:underline">
            Here&apos;s how to prepare for the appointment →
          </Link>
        </p>

        <h3>When to Hire a Pro</h3>
        <ul>
          <li>
            <strong>You don&apos;t have a truck.</strong> Renting one, loading it, driving to the
            dump, unloading, and repeating 3 times isn&apos;t worth $200 in savings.
          </li>
          <li>
            <strong>Heavy items.</strong> Workbenches, old appliances, exercise equipment, lumber
            piles — a two-person crew handles these safely.
          </li>
          <li>
            <strong>Your time is valuable.</strong> If you earn $40+/hour, spending 10 hours on a
            garage cleanout is expensive.
          </li>
          <li>
            <strong>Physical limitations.</strong> Bad back, knee problems, or just not up for a
            full day of heavy lifting.
          </li>
          <li>
            <strong>You want it done fast.</strong> A crew can clear a full two-car garage in 2
            hours. DIY takes a full weekend.
          </li>
        </ul>

        <h2>Real-World Example</h2>
        <p>
          Let&apos;s say you have a packed two-car garage with old furniture, boxes, a broken
          treadmill, paint cans, and general clutter:
        </p>
        <ul>
          <li>
            <strong>DIY route:</strong> Rent a truck ($100), make 3 dump trips ($180 in fees), spend
            12 hours sorting and hauling. Cash cost: ~$300. Time cost: your entire Saturday and half
            of Sunday.
          </li>
          <li>
            <strong>Pro route:</strong> Crew arrives Monday morning, gives you a $500 quote, clears
            everything in 90 minutes. You leave for work and come home to an empty garage.
          </li>
        </ul>
        <p>
          The price difference is $200. The experience difference is enormous.{' '}
          <Link href="/blog/how-much-does-junk-removal-cost" className="text-accent-dark hover:underline">
            See full junk removal pricing →
          </Link>
        </p>

        <h2>Tips for Either Approach</h2>
        <ul>
          <li>
            <strong>Sort before you start removing.</strong> Whether DIY or pro, separate keep/donate/trash
            first. It speeds up everything.
          </li>
          <li>
            <strong>Don&apos;t forget hazardous items.</strong> Paint, chemicals, and propane tanks
            need special disposal.{' '}
            <Link href="/blog/what-junk-removal-companies-wont-take" className="text-accent-dark hover:underline">
              See what haulers won&apos;t take →
            </Link>
          </li>
          <li>
            <strong>Sell valuable items first.</strong> List anything worth $50+ on Facebook
            Marketplace or Craigslist a week before your cleanout.
          </li>
          <li>
            <strong>Get multiple quotes.</strong> If hiring a pro, compare at least 3 companies.
            Prices vary significantly.
          </li>
        </ul>

        <h2>Find Garage Cleanout Services Near You</h2>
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
          <h2 className="text-xl font-bold text-primary mb-2">Ready to Reclaim Your Garage?</h2>
          <p className="text-gray-600 mb-4">
            Compare prices from top-rated junk removal companies in your area. Fast, free quotes.
          </p>
          <Link
            href="/"
            className="inline-block bg-accent text-primary font-semibold px-6 py-3 rounded-lg hover:bg-accent-dark transition-colors"
          >
            Get Free Quotes →
          </Link>
        </div>
      </section>
    </>
  );
}
