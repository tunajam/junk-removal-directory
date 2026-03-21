import { Metadata } from 'next';
import Link from 'next/link';
import Script from 'next/script';
import { config } from '@/lib/config';
import AdSlot from '@/components/AdSlot';

const title = 'How Much Does Junk Removal Cost in 2026?';
const description = 'Complete junk removal pricing guide — costs by item type, full vs partial truck loads, minimum fees, hidden charges, and tips to save money on your next cleanout.';

export const metadata: Metadata = {
  title: `${title} | ${config.name}`,
  description,
  openGraph: { title, description, type: 'article' },
};

const faqData = [
  { q: 'How much does it cost to remove a single item?', a: 'Single item pickup typically costs $60–$150 depending on size and weight. A couch or mattress averages $75–$125, while a refrigerator or other appliance runs $100–$175 due to special handling and disposal fees.' },
  { q: 'What does a full truckload of junk removal cost?', a: 'A full truckload averages $400–$800 depending on your location and the type of items. Most junk removal trucks hold 10–15 cubic yards, roughly equivalent to 6–8 pickup truck loads.' },
  { q: 'Are there hidden fees in junk removal?', a: 'Common hidden fees include: stairs/carry-out fees ($25–$75 per flight), same-day or weekend surcharges (10–20%), hazardous material disposal fees ($25–$50 per item), and minimum load charges ($75–$150 even for small jobs).' },
  { q: 'Is junk removal cheaper than renting a dumpster?', a: 'For small to medium jobs, junk removal is often comparable or cheaper when you factor in your time and labor. For large multi-day projects like renovations, a dumpster rental ($300–$600/week) usually wins on cost.' },
  { q: 'How can I save money on junk removal?', a: 'Get at least three quotes, consolidate items into one trip, move items to ground level before the crew arrives, schedule mid-week for lower rates, and separate recyclables and donations to reduce the load.' },
];

export default function JunkRemovalCostGuide() {
  return (
    <>
      <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqData.map(f => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      })}} />

      <section className="bg-primary text-white py-12 px-4">
        <div className="max-w-3xl mx-auto">
          <p className="text-accent text-sm font-medium mb-2">
            <Link href="/guides" className="hover:underline">← Guides</Link>
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold">{title}</h1>
          <p className="text-white/60 mt-2 text-sm">March 2026 · 14 min read</p>
        </div>
      </section>

      <AdSlot position="top" className="max-w-3xl mx-auto mt-6 px-4" />

      <article className="max-w-3xl mx-auto px-4 py-12 prose prose-lg">
        <p>
          Junk removal pricing is notoriously opaque. Companies quote by truck volume, by item, by weight, or some combination — and the final bill can vary wildly. This guide breaks down exactly what you should expect to pay in 2026 so you never overpay for a cleanout.
        </p>

        <h2>How Junk Removal Pricing Works</h2>
        <p>
          Most junk removal companies use <strong>volume-based pricing</strong> — they estimate how much space your items take up in their truck and charge accordingly. A few companies charge by weight, and some use flat per-item rates for common items like mattresses or appliances.
        </p>
        <p>
          The industry-standard truck holds about 10–15 cubic yards. Think of it as roughly the size of a large pickup truck bed, about 4 feet high. Companies typically quote in fractions: 1/8 truck, 1/4 truck, 1/2 truck, 3/4 truck, and full truck.
        </p>

        <h2>Average Costs by Truck Load (2026)</h2>
        <p>Here&apos;s what you can expect to pay based on how much junk you have:</p>
        <ul>
          <li><strong>Minimum load (1/8 truck):</strong> $75–$175 — a few bags of trash and maybe one small piece of furniture</li>
          <li><strong>Quarter truck (1/4):</strong> $150–$300 — a couple pieces of furniture plus boxes and bags</li>
          <li><strong>Half truck (1/2):</strong> $250–$450 — clearing out a room or a significant garage declutter</li>
          <li><strong>Three-quarter truck (3/4):</strong> $350–$550 — multiple rooms or a large basement cleanout</li>
          <li><strong>Full truck:</strong> $400–$800 — whole-house cleanouts, estate cleanouts, or major renovation debris</li>
        </ul>
        <p>
          Prices vary significantly by metro area. Dense, high-cost-of-living cities like San Francisco, New York, and Boston tend to run 20–40% higher than national averages.
        </p>

        <h2>Costs by Item Type</h2>
        <p>
          If you only have a few things to get rid of, many companies offer per-item pricing. Here&apos;s a breakdown of common items:
        </p>

        <h3>Furniture</h3>
        <ul>
          <li>Couch or sofa: $75–$150</li>
          <li>Mattress &amp; box spring (set): $75–$150</li>
          <li>Dining table with chairs: $100–$175</li>
          <li>Dresser or bookshelf: $60–$120</li>
          <li>Office desk: $60–$125</li>
          <li>Recliner: $75–$125</li>
        </ul>

        <h3>Appliances</h3>
        <ul>
          <li>Refrigerator: $100–$200 (Freon removal adds cost)</li>
          <li>Washer or dryer (each): $75–$150</li>
          <li>Dishwasher: $75–$125</li>
          <li>Oven/range: $75–$150</li>
          <li>Water heater: $75–$150</li>
          <li>Window AC unit: $50–$100</li>
        </ul>

        <h3>Electronics</h3>
        <ul>
          <li>TV (any size): $50–$100</li>
          <li>Computer/monitor: $30–$75</li>
          <li>Printer/electronics box: $25–$60</li>
        </ul>

        <h3>Yard &amp; Outdoor</h3>
        <ul>
          <li>Hot tub: $250–$500 (requires dismantling)</li>
          <li>Swing set or playset: $150–$350</li>
          <li>Shed demolition &amp; removal: $300–$800</li>
          <li>Trampoline: $100–$200</li>
          <li>Fence removal (per linear foot): $5–$12</li>
        </ul>

        <h2>What Drives the Price Up</h2>
        <p>
          Several factors can push your quote higher than the base rate:
        </p>
        <ul>
          <li><strong>Stairs and long carry distances:</strong> If the crew has to haul items up from a basement or down three flights, expect a $25–$75 surcharge per flight of stairs</li>
          <li><strong>Heavy items:</strong> Pianos, safes, and concrete require extra crew or equipment, adding $50–$200 to the job</li>
          <li><strong>Hazardous materials:</strong> Paint, chemicals, tires, and certain electronics carry disposal fees of $25–$50 per item</li>
          <li><strong>Location:</strong> Rural areas may see trip charges of $50–$100 if you&apos;re outside the company&apos;s normal service area</li>
          <li><strong>Timing:</strong> Same-day service, weekends, and end-of-month bookings (moving season) often carry 10–20% premiums</li>
        </ul>

        <AdSlot position="sidebar" className="my-8" />

        <h2>Hidden Fees to Watch For</h2>
        <p>
          Not every company is upfront about all their charges. Here are the most common hidden fees:
        </p>
        <ul>
          <li><strong>Minimum load charges:</strong> Even if you only have one garbage bag, you&apos;ll pay $75–$150 just to get the truck to your door</li>
          <li><strong>Fuel or trip surcharges:</strong> Some companies add $20–$40 for fuel, especially in 2026 with fluctuating gas prices</li>
          <li><strong>Sorting or separation fees:</strong> If your junk is mixed with recyclables or hazardous waste, they may charge extra to sort it</li>
          <li><strong>Disposal fees passed through:</strong> Landfill tipping fees vary by county. Some companies include them; others add them on top of the quote</li>
          <li><strong>Cancellation fees:</strong> Many companies charge $25–$50 if you cancel within 24 hours of your appointment</li>
        </ul>
        <p>
          The fix is simple: always ask for an all-inclusive written estimate before work begins. If a company won&apos;t put the price in writing, that&apos;s your signal to call someone else. See our guide on <Link href="/guides/how-to-choose-junk-removal-company">how to choose a junk removal company</Link> for more on spotting red flags.
        </p>

        <h2>Junk Removal vs. DIY: Cost Comparison</h2>
        <p>
          Many people assume doing it themselves is always cheaper. That&apos;s not always the case once you add up the real costs:
        </p>
        <ul>
          <li><strong>Truck rental:</strong> $30–$50 for a pickup, $50–$100 for a larger box truck</li>
          <li><strong>Dump fees:</strong> $30–$80 per trip depending on weight and your local landfill</li>
          <li><strong>Gas:</strong> $15–$30 per trip to the dump</li>
          <li><strong>Your time:</strong> Loading, driving, unloading — a full day of hard labor for a big cleanout</li>
          <li><strong>Physical risk:</strong> Back injuries from heavy lifting aren&apos;t cheap</li>
        </ul>
        <p>
          For a deep dive on this, check our <Link href="/guides/diy-vs-professional-junk-removal">DIY vs. professional junk removal comparison</Link>.
        </p>

        <h2>Tips to Save Money on Junk Removal</h2>
        <ol>
          <li><strong>Get three quotes minimum.</strong> Prices can vary 30–50% between companies for the same job. Use our <Link href="/">free comparison tool</Link> to request multiple quotes at once.</li>
          <li><strong>Move items to ground level.</strong> Eliminate stair fees by carrying items to the curb, garage, or driveway before the crew arrives.</li>
          <li><strong>Separate donations.</strong> Many junk removal companies offer lower rates if some items are going to donation centers instead of the dump.</li>
          <li><strong>Schedule mid-week.</strong> Tuesday through Thursday appointments are often 10–15% cheaper than weekend slots.</li>
          <li><strong>Bundle everything into one trip.</strong> Two small jobs cost more than one larger one. If you&apos;re cleaning out, gather everything before calling.</li>
          <li><strong>Sell or give away valuable items first.</strong> Post furniture and electronics on Facebook Marketplace, Craigslist, or a local Buy Nothing group before paying to haul them away.</li>
        </ol>

        <h2>When to Hire a Pro vs. DIY</h2>
        <p>
          Hire a professional when you have bulky, heavy, or hazardous items; when you&apos;re short on time; or when the volume exceeds what your car or a rented pickup can handle in one trip. The break-even point is usually around 1/4 to 1/2 truckload — below that, DIY may save you money if you have a vehicle and the time. Above that, the convenience of professional hauling usually wins.
        </p>

        <h2>Frequently Asked Questions</h2>
        {faqData.map((faq, i) => (
          <div key={i}>
            <h3>{faq.q}</h3>
            <p>{faq.a}</p>
          </div>
        ))}
      </article>

      <AdSlot position="sidebar" className="max-w-3xl mx-auto px-4 mb-8" />

      <section className="max-w-3xl mx-auto px-4 pb-12">
        <div className="bg-primary/5 border border-primary/10 rounded-xl p-8 text-center">
          <h2 className="text-xl font-bold text-primary mb-2">Compare Junk Removal Prices in Your City</h2>
          <p className="text-gray-600 mb-4">
            Find licensed, insured {config.industry.companyNounPlural} near you and compare quotes.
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
