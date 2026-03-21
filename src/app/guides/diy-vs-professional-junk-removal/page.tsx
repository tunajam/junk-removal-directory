import { Metadata } from 'next';
import Link from 'next/link';
import Script from 'next/script';
import { config } from '@/lib/config';
import AdSlot from '@/components/AdSlot';

const title = 'DIY vs Professional Junk Removal: Which Saves More?';
const description = 'Side-by-side cost comparison of DIY junk removal vs hiring a pro — truck rental, dump fees, time investment, physical risk, and when each option makes sense.';

export const metadata: Metadata = {
  title: `${title} | ${config.name}`,
  description,
  openGraph: { title, description, type: 'article' },
};

const faqData = [
  { q: 'Is it cheaper to haul junk yourself or hire someone?', a: 'For small loads (a few items), DIY is usually cheaper at $50–$100 total. For half a truckload or more, professional junk removal ($250–$450) is often comparable or cheaper once you factor in truck rental, dump fees, gas, and your time.' },
  { q: 'How much does it cost to rent a truck for junk removal?', a: 'A pickup truck rental runs $30–$50/day from Home Depot or U-Haul. A larger box truck is $50–$100/day. Add mileage charges ($0.59–$0.99/mile), gas, and dump fees ($30–$80/load) — a single DIY trip costs $80–$200 total.' },
  { q: 'How much time does DIY junk removal take?', a: 'Budget 4–8 hours for a significant DIY cleanout (loading, driving to dump/donation center, unloading, return trips). Professional crews typically finish the same job in 1–2 hours. Your time has value — calculate your hourly rate when comparing.' },
  { q: 'What are the risks of DIY junk removal?', a: 'Physical injury (back strain, cuts, hernias) is the biggest risk. Heavy or awkward items like couches, appliances, and mattresses cause thousands of injuries annually. Property damage (scratched floors, dinged walls, dented vehicles) is also common without proper equipment.' },
  { q: 'When should I definitely hire a professional?', a: 'Hire a pro when: you have heavy items (appliances, pianos, safes), items require stairs or tight access, you\'re dealing with hazardous materials, the volume exceeds one truck trip, or you have physical limitations. The time savings alone often justify the cost.' },
];

export default function DiyVsProfessionalJunkRemoval() {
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
          <p className="text-white/60 mt-2 text-sm">March 2026 · 13 min read</p>
        </div>
      </section>

      <AdSlot position="top" className="max-w-3xl mx-auto mt-6 px-4" />

      <article className="max-w-3xl mx-auto px-4 py-12 prose prose-lg">
        <p>
          &quot;I&apos;ll just do it myself and save money.&quot; That&apos;s what most people think before they spend an entire Saturday hauling a couch down two flights of stairs, making three trips to the dump, and waking up Sunday unable to move. The truth is, DIY junk removal isn&apos;t always cheaper — and it&apos;s almost never easier. Let&apos;s break down the real numbers.
        </p>

        <h2>The True Cost of DIY Junk Removal</h2>
        <p>
          Most people only think about the dump fee. But the actual costs stack up fast:
        </p>

        <h3>Direct Costs</h3>
        <ul>
          <li><strong>Truck rental:</strong> $30–$50/day for a pickup, $50–$100 for a cargo van or box truck (Home Depot, U-Haul, Penske)</li>
          <li><strong>Mileage charges:</strong> $0.59–$0.99 per mile on most rentals</li>
          <li><strong>Gas:</strong> $15–$40 per round trip to the dump depending on distance</li>
          <li><strong>Dump/landfill fees:</strong> $30–$80 per load (charged by weight at most transfer stations)</li>
          <li><strong>Tie-downs, tarps, gloves:</strong> $15–$30 if you don&apos;t already have them</li>
          <li><strong>Loading help:</strong> If you hire a friend or TaskRabbit helper, $25–$50/hour</li>
        </ul>
        <p>
          <strong>Total for one DIY trip:</strong> $80–$200. Need multiple trips? Multiply accordingly.
        </p>

        <h3>Hidden Costs People Forget</h3>
        <ul>
          <li><strong>Your time:</strong> Loading, driving, waiting in line at the dump, unloading, returning the truck — a full cleanout easily eats 4–8 hours. What&apos;s your time worth?</li>
          <li><strong>Property damage:</strong> Scratched hardwood floors, dinged door frames, dented walls. Moving heavy items without proper dollies and blankets causes real damage.</li>
          <li><strong>Vehicle damage:</strong> Overloading a personal vehicle, scratching the truck bed, or staining upholstery with leaking items</li>
          <li><strong>Physical injury:</strong> Back strains, pulled muscles, hernias, cuts, and bruises. An ER visit costs more than any junk removal bill.</li>
          <li><strong>Disposal research:</strong> Figuring out which dump accepts what, operating hours, what&apos;s recyclable, where to donate — this eats time too.</li>
        </ul>

        <h2>The True Cost of Professional Junk Removal</h2>
        <p>
          Here&apos;s what you pay when you call the pros (see our full <Link href="/guides/junk-removal-cost-guide">junk removal cost guide</Link> for detailed pricing):
        </p>
        <ul>
          <li><strong>Minimum load (1–2 items):</strong> $75–$175</li>
          <li><strong>Quarter truck:</strong> $150–$300</li>
          <li><strong>Half truck:</strong> $250–$450</li>
          <li><strong>Full truck:</strong> $400–$800</li>
        </ul>
        <p>
          That price includes: labor (usually 2-person crew), loading, transportation, disposal/recycling fees, and cleanup. You point, they haul. Done in 1–2 hours.
        </p>

        <h2>Side-by-Side Comparison</h2>
        <p>
          Let&apos;s compare three common scenarios:
        </p>

        <h3>Scenario 1: A Few Small Items (couch + mattress + boxes)</h3>
        <ul>
          <li><strong>DIY cost:</strong> $80–$130 (truck rental + dump fee + gas)</li>
          <li><strong>DIY time:</strong> 3–4 hours</li>
          <li><strong>Pro cost:</strong> $150–$250</li>
          <li><strong>Pro time:</strong> 30–45 minutes</li>
          <li><strong>Verdict:</strong> DIY saves $50–$100 if you have help and your own vehicle. Pro wins on convenience.</li>
        </ul>

        <h3>Scenario 2: Garage Cleanout (half truck equivalent)</h3>
        <ul>
          <li><strong>DIY cost:</strong> $150–$300 (truck rental + 2 dump trips + gas + supplies)</li>
          <li><strong>DIY time:</strong> 5–7 hours</li>
          <li><strong>Pro cost:</strong> $250–$450</li>
          <li><strong>Pro time:</strong> 1–2 hours</li>
          <li><strong>Verdict:</strong> Nearly the same cost. Pro wins for most people when you value your time at $20+/hour.</li>
        </ul>

        <h3>Scenario 3: Whole-Room or Estate Cleanout (full truck+)</h3>
        <ul>
          <li><strong>DIY cost:</strong> $300–$600+ (multiple truck trips, full day, helper needed)</li>
          <li><strong>DIY time:</strong> 8–12 hours across 1–2 days</li>
          <li><strong>Pro cost:</strong> $400–$800</li>
          <li><strong>Pro time:</strong> 2–4 hours</li>
          <li><strong>Verdict:</strong> Pro wins on both cost and time. Multiple dump trips and heavy labor make DIY impractical at this volume.</li>
        </ul>

        <AdSlot position="sidebar" className="my-8" />

        <h2>When DIY Makes Sense</h2>
        <p>Do it yourself when:</p>
        <ul>
          <li>You have a pickup truck or trailer already</li>
          <li>The items are light and manageable (bags, boxes, small furniture)</li>
          <li>You&apos;re only making one trip to the dump</li>
          <li>The dump is close (under 15 minutes away)</li>
          <li>You have a helper for heavy items</li>
          <li>You genuinely enjoy the physical work (some people do)</li>
          <li>You&apos;re on a very tight budget and time isn&apos;t a constraint</li>
        </ul>

        <h2>When to Hire a Professional</h2>
        <p>Call the pros when:</p>
        <ul>
          <li><strong>Heavy items:</strong> Appliances, pianos, safes, cast iron tubs — these require equipment and experience</li>
          <li><strong>Stairs or tight access:</strong> Getting a couch out of a third-floor apartment without damaging walls is a learned skill</li>
          <li><strong>Large volume:</strong> Anything that would require more than one dump trip</li>
          <li><strong>Hazardous items:</strong> Electronics, paint, appliances with refrigerants — pros know proper disposal channels</li>
          <li><strong>Time pressure:</strong> Moving out, selling a home, lease ending — you need it done now</li>
          <li><strong>Physical limitations:</strong> Bad back, recovering from surgery, or simply not able to do heavy lifting</li>
          <li><strong>Mixed materials:</strong> Different items need different disposal methods (donate, recycle, landfill). Pros sort automatically.</li>
        </ul>

        <h2>The Time Factor</h2>
        <p>
          This is the part people consistently underestimate. A &quot;quick trip to the dump&quot; is never quick. Here&apos;s the typical breakdown for a mid-size cleanout:
        </p>
        <ol>
          <li>Sorting and staging items: 1–2 hours</li>
          <li>Loading the truck: 1–2 hours (longer without help)</li>
          <li>Driving to the dump: 15–30 minutes</li>
          <li>Waiting in line at the dump: 10–30 minutes (weekends can be 45+ minutes)</li>
          <li>Unloading: 20–40 minutes</li>
          <li>Driving back: 15–30 minutes</li>
          <li>Returning rental truck: 20–30 minutes</li>
        </ol>
        <p>
          That&apos;s 3–6 hours minimum for a single trip. A professional crew does the same job in 1–2 hours while you drink coffee.
        </p>

        <h2>The Dumpster Rental Alternative</h2>
        <p>
          There&apos;s a middle ground: renting a dumpster. This works well for renovation projects or multi-day cleanouts where you want to load at your own pace. For a full comparison, read our guide on <Link href="/guides/junk-removal-vs-dumpster-rental">junk removal vs. dumpster rental</Link>.
        </p>
        <ul>
          <li><strong>10-yard dumpster:</strong> $250–$400 for 7 days</li>
          <li><strong>20-yard dumpster:</strong> $350–$500 for 7 days</li>
          <li><strong>30-yard dumpster:</strong> $400–$600 for 7 days</li>
        </ul>
        <p>
          Add overage fees if you exceed the weight limit (usually included up to 2–4 tons).
        </p>

        <h2>The Bottom Line</h2>
        <p>
          DIY junk removal saves money only on small, simple jobs where you already have a truck and the dump is nearby. For anything involving heavy items, large volumes, or your valuable weekend time, professional junk removal is usually the smarter investment.
        </p>
        <p>
          Ready to compare? Use our <Link href="/">free quote tool</Link> to get prices from licensed haulers in your area. You might be surprised how affordable it is.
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
