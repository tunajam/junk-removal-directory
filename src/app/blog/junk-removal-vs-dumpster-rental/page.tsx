import { Metadata } from 'next';
import Link from 'next/link';
import { config } from '@/lib/config';
import AdSlot from '@/components/AdSlot';

export const metadata: Metadata = {
  title: `Junk Removal vs Dumpster Rental: Which Is Cheaper? | ${config.name}`,
  description:
    'Junk removal vs dumpster rental — which saves more money? We compare costs, convenience, and best use cases so you can pick the right option for your project.',
  alternates: { canonical: `https://${config.domain}/blog/junk-removal-vs-dumpster-rental` },
};

const COMPARISON = [
  { factor: 'Average Cost (half load)', junkRemoval: '$250 – $450', dumpsterRental: '$300 – $500' },
  { factor: 'Average Cost (full load)', junkRemoval: '$400 – $750', dumpsterRental: '$400 – $600' },
  { factor: 'Labor Included', junkRemoval: '✅ Yes', dumpsterRental: '❌ No (you load it)' },
  { factor: 'Time Required', junkRemoval: '30 min – 2 hours', dumpsterRental: '3–10 days rental' },
  { factor: 'Permits Needed', junkRemoval: 'None', dumpsterRental: 'Sometimes (street placement)' },
  { factor: 'Best For', junkRemoval: 'Quick cleanouts, heavy items', dumpsterRental: 'Ongoing projects, renovations' },
  { factor: 'Scheduling Flexibility', junkRemoval: 'Same-day available', dumpsterRental: 'Plan 1–2 days ahead' },
];

const CITY_LINKS = [
  { name: 'New York', state: 'new-york', city: 'new-york' },
  { name: 'Los Angeles', state: 'california', city: 'los-angeles' },
  { name: 'Chicago', state: 'illinois', city: 'chicago' },
  { name: 'Houston', state: 'texas', city: 'houston' },
  { name: 'Phoenix', state: 'arizona', city: 'phoenix' },
  { name: 'Miami', state: 'florida', city: 'miami' },
  { name: 'Dallas', state: 'texas', city: 'dallas' },
  { name: 'Seattle', state: 'washington', city: 'seattle' },
];

const FAQ = [
  {
    q: 'Is junk removal cheaper than renting a dumpster?',
    a: 'For small to medium jobs, junk removal is often cheaper when you factor in labor. You pay more per cubic yard, but you don\'t have to lift a finger. For large, multi-day projects like renovations, dumpster rentals usually win on price.',
  },
  {
    q: 'Can I use both junk removal and a dumpster rental?',
    a: 'Absolutely. Some homeowners rent a dumpster for ongoing renovation debris and hire junk removal for bulky items like furniture and appliances that are hard to lift into a dumpster.',
  },
  {
    q: 'How long can I keep a rental dumpster?',
    a: 'Most rental periods are 7–10 days. Extensions cost $5–$15 per extra day. If your project timeline is uncertain, ask about flexible rental terms upfront.',
  },
  {
    q: 'Do junk removal companies recycle?',
    a: 'Many do. Reputable haulers sort items for donation, recycling, and landfill. Some companies advertise eco-friendly disposal as a selling point. Ask before you book if this matters to you.',
  },
];

export default function JunkRemovalVsDumpsterRentalPost() {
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
            Junk Removal vs Dumpster Rental: Which Is Cheaper?
          </h1>
          <p className="text-white/60 mt-2 text-sm">March 15, 2026 · 9 min read</p>
        </div>
      </section>

      <AdSlot position="top" className="max-w-3xl mx-auto mt-6 px-4" />

      <article className="max-w-3xl mx-auto px-4 py-12 prose prose-lg">
        <p>
          You&apos;ve got a pile of junk and two options: hire a crew to haul it away, or rent a
          dumpster and do it yourself. Both work. But which one actually saves you money?
        </p>
        <p>
          The answer depends on your project size, timeline, and how much physical labor you&apos;re
          willing to do. Here&apos;s the real breakdown.
        </p>

        <div className="not-prose bg-accent/10 border border-accent/20 rounded-xl p-6 my-8">
          <p className="font-bold text-primary text-lg mb-2">The Short Answer</p>
          <ul className="text-sm space-y-1 text-gray-700">
            <li>🏠 <strong>Quick home cleanout?</strong> Junk removal is usually cheaper (labor included)</li>
            <li>🔨 <strong>Multi-day renovation?</strong> Dumpster rental wins on cost</li>
            <li>💪 <strong>Heavy items?</strong> Junk removal — don&apos;t throw out your back</li>
            <li>⏱️ <strong>Need it gone today?</strong> Junk removal offers same-day service</li>
          </ul>
        </div>

        <h2>Cost Comparison: Junk Removal vs Dumpster Rental</h2>
        <p>
          Let&apos;s put real numbers side by side. These are 2026 national averages:
        </p>

        <div className="not-prose overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-primary/5">
                <th className="text-left p-3 border border-gray-200 font-semibold">Factor</th>
                <th className="text-left p-3 border border-gray-200 font-semibold">Junk Removal</th>
                <th className="text-left p-3 border border-gray-200 font-semibold">Dumpster Rental</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON.map((row) => (
                <tr key={row.factor}>
                  <td className="p-3 border border-gray-200 font-medium">{row.factor}</td>
                  <td className="p-3 border border-gray-200 text-gray-600">{row.junkRemoval}</td>
                  <td className="p-3 border border-gray-200 text-gray-600">{row.dumpsterRental}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p>
          On the surface, prices look similar. But junk removal includes two crew members loading
          everything for you. With a dumpster, you&apos;re the crew.
        </p>

        <h2>When Junk Removal Is the Better Deal</h2>
        <p>
          Junk removal makes more financial sense in these scenarios:
        </p>
        <ul>
          <li>
            <strong>One-time cleanouts.</strong> Garage, attic, basement — if you need everything
            gone in one shot, a crew can clear it in an hour or two. A dumpster sits in your
            driveway for a week while you slowly fill it.
          </li>
          <li>
            <strong>Heavy or bulky items.</strong> Moving a 300-pound couch into a dumpster by
            yourself is a recipe for a hospital visit. Junk removal crews handle this daily.
          </li>
          <li>
            <strong>No driveway or tight spaces.</strong> Dumpsters need a flat, accessible spot. If
            you&apos;re in an apartment or townhouse, junk removal is your only realistic option.
          </li>
          <li>
            <strong>Time is money.</strong> If your hourly rate at work is $40+, spending 8 hours
            loading a dumpster &ldquo;costs&rdquo; you $320 in lost time — more than the price
            difference.
          </li>
        </ul>

        <h2>When a Dumpster Rental Wins</h2>
        <p>Dumpsters are the better choice when:</p>
        <ul>
          <li>
            <strong>You&apos;re doing a renovation.</strong> Debris accumulates over days or weeks.
            Having a dumpster on-site lets you toss materials as you go.
          </li>
          <li>
            <strong>The volume is massive.</strong> Full home demolition, major landscaping, or
            commercial cleanouts — dumpsters handle huge volumes at a lower per-yard cost.
          </li>
          <li>
            <strong>You have free labor.</strong> If you&apos;ve got friends, family, or a crew
            already on-site, the loading part is covered.
          </li>
          <li>
            <strong>You want to sort as you go.</strong> A dumpster lets you take your time deciding
            what stays and what goes.
          </li>
        </ul>

        <h2>The Hidden Costs People Forget</h2>
        <h3>Dumpster Rental Hidden Costs</h3>
        <ul>
          <li><strong>Overage fees:</strong> Go over the weight limit and you&apos;ll pay $40–$100 per extra ton.</li>
          <li><strong>Permit fees:</strong> Placing a dumpster on the street can require a $25–$100 city permit.</li>
          <li><strong>Extension fees:</strong> Need it longer than 7 days? That&apos;s $5–$15/day extra.</li>
          <li><strong>Prohibited items:</strong> Tires, mattresses, paint, and electronics often can&apos;t go in. You&apos;ll still need to dispose of those separately.</li>
          <li><strong>Your time and energy:</strong> The biggest hidden cost. Loading a dumpster is hard, sweaty work.</li>
        </ul>

        <h3>Junk Removal Hidden Costs</h3>
        <ul>
          <li><strong>Minimum charges:</strong> Even for one item, expect a $75–$125 minimum.</li>
          <li><strong>Stair/access fees:</strong> Items above or below ground level may cost $25–$75 extra.</li>
          <li><strong>Weekend/same-day surcharges:</strong> Rush service adds 10–25%.</li>
        </ul>

        <h2>Real-World Scenario Comparison</h2>
        <p>
          Let&apos;s say you&apos;re cleaning out a two-car garage with old furniture, boxes, and
          miscellaneous junk:
        </p>
        <ul>
          <li>
            <strong>Junk removal:</strong> A crew shows up, loads everything in 90 minutes. Total
            cost: ~$400–$550. You drink coffee while they work.
          </li>
          <li>
            <strong>Dumpster rental:</strong> 15-yard dumpster delivered ($350–$450). You spend 6–8
            hours over a weekend loading it. Add $50 for a permit if it&apos;s on the street. Total:
            ~$400–$500 plus your entire Saturday.
          </li>
        </ul>
        <p>
          The dollar cost is similar, but the experience is completely different.{' '}
          <Link href="/blog/how-much-does-junk-removal-cost" className="text-accent-dark hover:underline">
            See our full junk removal cost breakdown →
          </Link>
        </p>

        <h2>How to Decide</h2>
        <p>Ask yourself three questions:</p>
        <ol>
          <li><strong>Is this a one-time job or an ongoing project?</strong> One-time = junk removal. Ongoing = dumpster.</li>
          <li><strong>Can I physically load it myself?</strong> If not, junk removal is your answer.</li>
          <li><strong>What&apos;s my time worth?</strong> If saving 6 hours is worth $150 to you, hire a crew.</li>
        </ol>

        <h2>Find Junk Removal Companies Near You</h2>
        <p>
          Ready to compare prices? Browse top-rated haulers in your area:
        </p>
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
          <h2 className="text-xl font-bold text-primary mb-2">Skip the Dumpster — Hire a Pro</h2>
          <p className="text-gray-600 mb-4">
            Compare prices from top-rated junk removal companies near you — free, fast, no obligation.
          </p>
          <Link
            href="/"
            className="inline-block bg-accent text-primary font-semibold px-6 py-3 rounded-lg hover:bg-accent-dark transition-colors"
          >
            Compare Prices Now →
          </Link>
        </div>
      </section>
    </>
  );
}
