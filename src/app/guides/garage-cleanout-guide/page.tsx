import { Metadata } from 'next';
import Link from 'next/link';
import Script from 'next/script';
import { config } from '@/lib/config';
import AdSlot from '@/components/AdSlot';

const title = 'Garage Cleanout Guide: From Cluttered to Clean';
const description = 'Step-by-step guide to cleaning out your garage — what to toss, what to keep, how to organize, donation options, and when to hire junk removal for the heavy stuff.';

export const metadata: Metadata = {
  title: `${title} | ${config.name}`,
  description,
  openGraph: { title, description, type: 'article' },
};

const faqData = [
  { q: 'How long does it take to clean out a garage?', a: 'A standard 2-car garage takes 4–8 hours for a thorough cleanout if you\'re sorting, organizing, and cleaning. If you\'re just hauling everything out, 2–4 hours with help. A deeply cluttered garage where you can\'t walk through may take a full weekend.' },
  { q: 'How much does professional garage cleanout cost?', a: 'Professional junk removal for a garage typically runs $250–$600 depending on how full it is. A lightly cluttered garage might be $150–$300 (quarter truck), while a packed floor-to-ceiling garage could be $400–$800 (full truck). Get quotes from multiple companies.' },
  { q: 'What should I throw away during a garage cleanout?', a: 'Toss anything broken beyond repair, dried-out paint cans, rusty/unusable tools, expired chemicals, mystery boxes you haven\'t opened in 3+ years, old magazines/newspapers, worn-out sports equipment, and anything damaged by moisture or pests.' },
  { q: 'Where can I donate items from a garage cleanout?', a: 'Habitat for Humanity ReStore takes tools, building materials, and hardware. Goodwill and Salvation Army accept working electronics, sporting goods, and household items. Local schools or community centers may want sports equipment. Check Facebook Buy Nothing groups for items others might want.' },
  { q: 'Should I organize before or after removing junk?', a: 'Remove junk first, then organize what\'s left. Trying to organize around clutter wastes time and you\'ll keep things you shouldn\'t. Get everything out, sort ruthlessly, then put back only what you\'re keeping in an organized way.' },
];

export default function GarageCleanoutGuide() {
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
          <p className="text-white/60 mt-2 text-sm">March 2026 · 12 min read</p>
        </div>
      </section>

      <AdSlot position="top" className="max-w-3xl mx-auto mt-6 px-4" />

      <article className="max-w-3xl mx-auto px-4 py-12 prose prose-lg">
        <p>
          The average American garage holds $3,000–$5,000 worth of stuff — and most of it hasn&apos;t been touched in years. If you can&apos;t park your car in the garage anymore, or you dread opening the door, it&apos;s time for a cleanout. This guide gives you a practical, no-nonsense plan to go from cluttered to clean.
        </p>

        <h2>Before You Start</h2>
        <p>
          A little prep makes the actual cleanout dramatically faster:
        </p>
        <ul>
          <li><strong>Pick a day with good weather.</strong> You&apos;ll need to pull everything onto the driveway for sorting. Rain makes this miserable.</li>
          <li><strong>Block the full day.</strong> A 2-car garage cleanout takes 4–8 hours done right. Don&apos;t try to squeeze it into a Saturday morning.</li>
          <li><strong>Recruit a helper.</strong> You need someone to help with heavy items and — more importantly — someone to keep you honest about what to keep. We&apos;re all emotionally attached to our junk.</li>
          <li><strong>Gather supplies:</strong> Heavy-duty trash bags (contractor grade), boxes for donations, markers and labels, work gloves, a broom, and water/snacks.</li>
          <li><strong>Have a plan for hazardous items.</strong> Old paint, chemicals, batteries, and motor oil can&apos;t go in the trash. Know your local disposal options ahead of time (see our guide on <Link href="/guides/what-can-junk-removal-take">what junk removal can and can&apos;t take</Link>).</li>
        </ul>

        <h2>Step 1: Empty Everything Out</h2>
        <p>
          Yes, everything. Pull it all into the driveway or yard. This feels extreme but it&apos;s the only way that works. You can&apos;t properly sort or organize around existing clutter. Seeing everything in daylight also reveals how much you actually have — it&apos;s usually more than you think.
        </p>
        <p>
          As you empty, do a quick sweep of the garage floor. You&apos;ll be amazed what&apos;s under the bottom layer of boxes.
        </p>

        <h2>Step 2: Sort Into Four Zones</h2>
        <p>
          Create four distinct areas on your driveway:
        </p>
        <ol>
          <li><strong>KEEP:</strong> Items you actively use or need. Be honest — &quot;I might need this someday&quot; is not &quot;need.&quot;</li>
          <li><strong>SELL:</strong> Items in good condition worth $20+. Anything worth less isn&apos;t worth the effort of selling.</li>
          <li><strong>DONATE:</strong> Working items you don&apos;t need but someone else could use.</li>
          <li><strong>TRASH/HAUL:</strong> Broken, worn out, damaged, or genuinely useless items.</li>
        </ol>

        <h3>The Two-Year Rule</h3>
        <p>
          If you haven&apos;t used it in two years, it goes. Not into the &quot;keep&quot; pile — into sell, donate, or trash. The only exceptions are seasonal items you actively use (holiday decorations, camping gear you actually take camping) and important documents or emergency supplies.
        </p>

        <h3>Common Items to Toss Without Guilt</h3>
        <ul>
          <li><strong>Dried-out paint cans:</strong> If the lid is crusted shut and the paint is solid, it&apos;s trash. (Dried latex paint is safe for regular trash.)</li>
          <li><strong>Rusty, broken tools:</strong> A rusty wrench you haven&apos;t touched in a decade isn&apos;t a keepsake. Replace it for $5 if you ever need one.</li>
          <li><strong>Mystery boxes:</strong> Unopened boxes from your last move? If you haven&apos;t needed what&apos;s inside for years, you don&apos;t need it.</li>
          <li><strong>Old electronics:</strong> That VCR, the broken printer, tangled cables for devices you no longer own.</li>
          <li><strong>Sporting equipment nobody uses:</strong> The exercise bike doubling as a clothes hanger, deflated basketballs, bent golf clubs.</li>
          <li><strong>Worn-out lawn/garden items:</strong> Cracked hoses, broken sprinklers, torn tarps, empty planters.</li>
          <li><strong>Expired chemicals:</strong> Old fertilizer, pesticides, cleaners. Dispose of properly through your county HHW program.</li>
        </ul>

        <AdSlot position="sidebar" className="my-8" />

        <h2>Step 3: Handle Each Zone</h2>

        <h3>Sell</h3>
        <p>
          Don&apos;t let the &quot;sell&quot; pile become a procrastination pile. Give yourself a deadline — if it doesn&apos;t sell in two weeks, it gets donated. Best channels:
        </p>
        <ul>
          <li><strong>Facebook Marketplace:</strong> Best for furniture, tools, sports equipment, and anything local buyers want to see in person</li>
          <li><strong>Craigslist:</strong> Still great for tools, building materials, and workshop equipment</li>
          <li><strong>OfferUp / Nextdoor:</strong> Good for neighborhood-level items</li>
          <li><strong>Garage sale:</strong> If you have enough items, a one-day sale can clear a lot at once. Price to sell, not to profit.</li>
        </ul>

        <h3>Donate</h3>
        <p>
          Schedule a donation pickup before your cleanout day if possible, or plan a drop-off for the same afternoon:
        </p>
        <ul>
          <li><strong>Habitat ReStore:</strong> Tools, hardware, building materials, cabinets, fixtures — they&apos;ll often pick up large items</li>
          <li><strong>Goodwill / Salvation Army:</strong> Working household items, sporting goods, small appliances</li>
          <li><strong>Buy Nothing groups:</strong> Post items on your local Facebook Buy Nothing group — people come to you</li>
          <li><strong>Freecycle:</strong> List items for free pickup</li>
          <li><strong>Schools &amp; community centers:</strong> Sports equipment, craft supplies, furniture</li>
        </ul>

        <h3>Trash &amp; Junk Removal</h3>
        <p>
          For the trash pile, you have three options:
        </p>
        <ol>
          <li><strong>Curbside trash:</strong> If it fits in bags and your trash service accepts bulk items, this is free</li>
          <li><strong>DIY dump run:</strong> Rent a truck or use your own vehicle. Budget $80–$200 per trip (see our <Link href="/guides/diy-vs-professional-junk-removal">DIY vs. pro comparison</Link>)</li>
          <li><strong>Professional junk removal:</strong> Call a crew to haul everything at once. A garage cleanout typically costs $250–$600 depending on volume. Use our <Link href="/">comparison tool</Link> to get quotes.</li>
        </ol>

        <h2>Step 4: Clean the Empty Garage</h2>
        <p>
          With everything out, take advantage of the empty space:
        </p>
        <ul>
          <li>Sweep and hose down the floor (or use a pressure washer for stained concrete)</li>
          <li>Check for water damage, cracks, or pest entry points</li>
          <li>Treat oil stains with kitty litter or a concrete degreaser</li>
          <li>Inspect the weatherstripping on the garage door</li>
          <li>Check that the garage door opener works properly</li>
        </ul>

        <h2>Step 5: Organize What&apos;s Left</h2>
        <p>
          Now — and only now — put things back. But not randomly. Use zones:
        </p>

        <h3>Zone Layout</h3>
        <ul>
          <li><strong>Daily use zone (near the door):</strong> Items you grab regularly — shoes, dog leash, reusable bags, keys</li>
          <li><strong>Tool zone:</strong> Pegboard or wall-mounted tool organizers. Tools you can see are tools you&apos;ll use.</li>
          <li><strong>Sports &amp; outdoor zone:</strong> Hooks for bikes, bins for balls and gear, rack for camping equipment</li>
          <li><strong>Seasonal storage (high shelves or ceiling):</strong> Holiday decorations, winter gear, seasonal clothing</li>
          <li><strong>Workshop zone (if applicable):</strong> Workbench area with dedicated space for projects</li>
        </ul>

        <h3>Storage Tips That Actually Work</h3>
        <ul>
          <li><strong>Go vertical.</strong> Floor space is for parking. Use wall-mounted shelving, pegboards, overhead ceiling racks, and hooks.</li>
          <li><strong>Use clear bins, not cardboard boxes.</strong> You need to see what&apos;s inside without opening. Label everything anyway.</li>
          <li><strong>Group like with like.</strong> All holiday stuff together, all sports gear together, all automotive supplies together.</li>
          <li><strong>One in, one out.</strong> After the cleanout, maintain the rule: for every new item that enters the garage, one leaves.</li>
          <li><strong>Leave floor space empty.</strong> If you can park in the garage, keep it that way. That&apos;s the whole point.</li>
        </ul>

        <h2>Maintaining a Clean Garage</h2>
        <p>
          The cleanout is the hard part. Keeping it clean is about habits:
        </p>
        <ul>
          <li><strong>Monthly 15-minute sweep:</strong> Walk through the garage once a month. Put things back where they belong, toss anything that wandered in.</li>
          <li><strong>Annual mini-cleanout:</strong> Once a year, pull everything out of one zone and re-sort. This prevents gradual re-cluttering.</li>
          <li><strong>Stop the inflow:</strong> Before putting something in the garage, ask: &quot;Am I storing this or hiding it?&quot; If it&apos;s hiding, it should be sold, donated, or trashed.</li>
        </ul>

        <h2>Cost Summary</h2>
        <ul>
          <li><strong>Full DIY (your truck, your time):</strong> $0–$80 (dump fees only)</li>
          <li><strong>DIY with truck rental:</strong> $80–$200</li>
          <li><strong>Professional junk removal:</strong> $250–$600</li>
          <li><strong>Organizing supplies (shelves, bins, hooks):</strong> $100–$400</li>
        </ul>
        <p>
          For a full pricing breakdown, check our <Link href="/guides/junk-removal-cost-guide">junk removal cost guide</Link>.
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
          <h2 className="text-xl font-bold text-primary mb-2">Need Help With Your Garage Cleanout?</h2>
          <p className="text-gray-600 mb-4">
            Compare prices from licensed {config.industry.companyNounPlural} in your area.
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
