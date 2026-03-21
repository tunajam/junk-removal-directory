import { Metadata } from 'next';
import Link from 'next/link';
import Script from 'next/script';
import { config } from '@/lib/config';
import AdSlot from '@/components/AdSlot';

const title = 'What Can (and Can\'t) Junk Removal Companies Take?';
const description = 'Complete list of items junk removal companies accept and refuse — furniture, appliances, electronics, mattresses, hazardous materials, and special disposal items.';

export const metadata: Metadata = {
  title: `${title} | ${config.name}`,
  description,
  openGraph: { title, description, type: 'article' },
};

const faqData = [
  { q: 'Will junk removal companies take a mattress?', a: 'Yes. Most junk removal companies accept mattresses and box springs. Expect to pay $75–$150 for mattress removal. Some states require special recycling for mattresses, which may add a small surcharge.' },
  { q: 'Can junk removal take old paint cans?', a: 'It depends. Dried latex paint (lid off, fully hardened) is usually accepted. Liquid paint, especially oil-based paint, is considered hazardous waste and most haulers won\'t take it. Check with your local household hazardous waste program for free disposal.' },
  { q: 'Do junk removal companies take electronics?', a: 'Most companies accept TVs, computers, monitors, and general electronics. Some charge an e-waste fee ($25–$50 per item) to cover proper recycling at certified facilities. CRT TVs and monitors often carry higher fees.' },
  { q: 'What happens to items after junk removal picks them up?', a: 'Reputable companies sort items into three streams: donations (usable furniture, clothing, household goods), recycling (metals, electronics, cardboard), and landfill (everything else). Good companies divert 60–80% from landfill.' },
  { q: 'Can I put hazardous waste out for junk removal?', a: 'No. Junk removal companies cannot legally transport most hazardous materials including chemicals, pesticides, asbestos, medical waste, and radioactive materials. Contact your county\'s hazardous waste disposal program for proper handling.' },
];

export default function WhatCanJunkRemovalTake() {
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
          <p className="text-white/60 mt-2 text-sm">March 2026 · 11 min read</p>
        </div>
      </section>

      <AdSlot position="top" className="max-w-3xl mx-auto mt-6 px-4" />

      <article className="max-w-3xl mx-auto px-4 py-12 prose prose-lg">
        <p>
          Before you schedule a junk removal pickup, you need to know what they&apos;ll actually take — and what they&apos;ll leave behind. Most companies accept the majority of household items, but hazardous materials, certain chemicals, and a few specific categories are off-limits. Here&apos;s the complete breakdown.
        </p>

        <h2>Items Junk Removal Companies Always Accept</h2>
        <p>
          These are the bread and butter of junk removal. Every reputable company will haul these without question:
        </p>

        <h3>Furniture</h3>
        <ul>
          <li>Couches, sofas, loveseats, sectionals</li>
          <li>Tables (dining, coffee, end tables)</li>
          <li>Chairs (office, dining, recliners)</li>
          <li>Beds, bed frames, headboards</li>
          <li>Dressers, nightstands, armoires</li>
          <li>Bookshelves, entertainment centers</li>
          <li>Desks and filing cabinets</li>
          <li>Patio furniture</li>
        </ul>

        <h3>Appliances</h3>
        <ul>
          <li>Refrigerators and freezers (Freon-containing units may carry a $15–$25 surcharge)</li>
          <li>Washers and dryers</li>
          <li>Dishwashers</li>
          <li>Ovens, stoves, ranges</li>
          <li>Microwaves</li>
          <li>Water heaters</li>
          <li>Window AC units</li>
        </ul>

        <h3>General Household Items</h3>
        <ul>
          <li>Clothing, shoes, linens, bedding</li>
          <li>Books, magazines, paper</li>
          <li>Kitchen items (pots, pans, dishes, small appliances)</li>
          <li>Toys, sports equipment</li>
          <li>Luggage, storage bins</li>
          <li>Lamps, light fixtures</li>
          <li>Rugs and carpeting</li>
          <li>Tools (hand tools, power tools)</li>
        </ul>

        <h3>Yard &amp; Outdoor Items</h3>
        <ul>
          <li>Lawn mowers (gas drained)</li>
          <li>Grills and smokers (propane tank removed)</li>
          <li>Swing sets, trampolines, playsets</li>
          <li>Fencing and deck boards</li>
          <li>Tree branches and yard waste (some companies; check first)</li>
          <li>Hot tubs (usually requires disassembly — see <Link href="/guides/junk-removal-cost-guide">our cost guide</Link> for pricing)</li>
        </ul>

        <h2>Items Accepted with Conditions</h2>
        <p>
          These items are generally accepted but may come with extra fees or requirements:
        </p>

        <h3>Mattresses &amp; Box Springs</h3>
        <p>
          Nearly all companies take mattresses ($75–$150). In states like California, Connecticut, and Rhode Island, mattress recycling laws require special handling, which may add $10–$20 to the fee. Heavily soiled or bed-bug-infested mattresses may be refused by some haulers — always disclose this upfront.
        </p>

        <h3>Electronics (E-Waste)</h3>
        <p>
          TVs, computers, monitors, printers, and other electronics are accepted by most companies. CRT monitors and TVs often carry a higher fee ($50–$100) because the tubes contain lead and require certified recycling. Many states ban e-waste from landfills, so proper disposal matters.
        </p>

        <h3>Tires</h3>
        <p>
          Most companies will take tires for an additional $10–$25 per tire. Tires on rims may cost more. Landfills charge per-tire fees, which is why junk haulers pass this cost along.
        </p>

        <h3>Construction Debris</h3>
        <p>
          Drywall, lumber, concrete, tile, and other renovation waste is accepted by many (but not all) junk removal companies. This category is usually charged by weight rather than volume because construction materials are heavy. Expect to pay more per truckload for demo debris than for household items.
        </p>

        <AdSlot position="sidebar" className="my-8" />

        <h2>Items Junk Removal Companies Will NOT Take</h2>
        <p>
          This is where it gets important. These items are refused for safety, legal, or environmental reasons:
        </p>

        <h3>Hazardous Materials</h3>
        <ul>
          <li><strong>Chemicals and solvents:</strong> Paint thinner, turpentine, acetone, pool chemicals</li>
          <li><strong>Pesticides and herbicides:</strong> Even partially used containers</li>
          <li><strong>Oil-based paint:</strong> Liquid oil paint is hazardous waste (dried latex paint is usually okay)</li>
          <li><strong>Motor oil and automotive fluids:</strong> Take to an auto parts store — most accept these for free</li>
          <li><strong>Propane tanks:</strong> Full or partially full tanks are a fire hazard. Exchange or return to a retailer.</li>
          <li><strong>Batteries (certain types):</strong> Car batteries and lithium batteries require special recycling</li>
        </ul>

        <h3>Biohazards &amp; Medical Waste</h3>
        <ul>
          <li>Needles, syringes, sharps</li>
          <li>Blood-contaminated materials</li>
          <li>Medical specimens</li>
          <li>Pharmaceutical waste</li>
        </ul>
        <p>
          Contact your local hospital or pharmacy for proper disposal of medical waste. Many pharmacies have drug take-back programs.
        </p>

        <h3>Asbestos-Containing Materials</h3>
        <p>
          Found in older homes (pre-1980) in insulation, floor tiles, siding, and pipe wrapping. Asbestos removal requires licensed abatement contractors — standard junk removal companies are not equipped or permitted to handle it.
        </p>

        <h3>Other Prohibited Items</h3>
        <ul>
          <li><strong>Ammunition and explosives:</strong> Contact your local police department for disposal</li>
          <li><strong>Radioactive materials:</strong> Including some older smoke detectors</li>
          <li><strong>Large amounts of dirt, soil, or sand:</strong> Too heavy and requires specialized hauling</li>
          <li><strong>Vehicles:</strong> Cars, trucks, motorcycles — use a junk car removal service instead</li>
        </ul>

        <h2>How to Dispose of Items Junk Removal Won&apos;t Take</h2>
        <p>
          You&apos;re not stuck. Here are proper disposal channels for restricted items:
        </p>
        <ol>
          <li><strong>Household hazardous waste (HHW) programs:</strong> Most counties hold free collection events or operate year-round drop-off facilities for paint, chemicals, batteries, and electronics</li>
          <li><strong>Retailer take-back programs:</strong> Home Depot and Lowe&apos;s accept rechargeable batteries and CFL bulbs. Best Buy takes many electronics for free.</li>
          <li><strong>Auto parts stores:</strong> Accept motor oil, car batteries, and coolant at no charge</li>
          <li><strong>Pharmacy take-back:</strong> CVS, Walgreens, and many independent pharmacies accept expired medications</li>
          <li><strong>Municipal bulk pickup:</strong> Many cities offer free or low-cost curbside pickup for large items several times per year</li>
        </ol>

        <h2>Tips for a Smooth Junk Removal Experience</h2>
        <ul>
          <li><strong>Sort before the crew arrives.</strong> Separate items you know are hazardous. It saves time and prevents the crew from having to sort on-site.</li>
          <li><strong>Disclose everything upfront.</strong> Mention bed bugs, mold, heavy items, tight access, or anything unusual when you get your quote. Surprises lead to price increases.</li>
          <li><strong>Drain fluids from equipment.</strong> Empty gas from lawn mowers, drain water from dehumidifiers, and remove propane tanks from grills.</li>
          <li><strong>Check for donation-worthy items.</strong> Anything in working condition can often be donated, saving you money (haulers may charge less) and keeping items out of landfills.</li>
        </ul>
        <p>
          For help comparing companies in your area that handle your specific items, use our <Link href="/">free quote comparison tool</Link>. And if you&apos;re cleaning out an estate, our <Link href="/guides/junk-removal-for-estate-cleanouts">estate cleanout guide</Link> walks you through the full process.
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
