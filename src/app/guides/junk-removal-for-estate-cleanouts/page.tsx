import { Metadata } from 'next';
import Link from 'next/link';
import Script from 'next/script';
import { config } from '@/lib/config';
import AdSlot from '@/components/AdSlot';

const title = 'Junk Removal for Estate Cleanouts: Complete Guide';
const description = 'How to handle estate cleanouts with junk removal services — timeline, costs, what to keep vs. toss, emotional tips, and how to hire the right company for the job.';

export const metadata: Metadata = {
  title: `${title} | ${config.name}`,
  description,
  openGraph: { title, description, type: 'article' },
};

const faqData = [
  { q: 'How much does an estate cleanout cost?', a: 'Estate cleanouts typically cost $1,000–$5,000 depending on home size, volume of items, and condition. A small apartment might run $800–$1,500, a 3-bedroom home $2,000–$4,000, and a large home packed with decades of belongings can exceed $5,000.' },
  { q: 'How long does an estate cleanout take?', a: 'The physical removal usually takes 1–3 days for a typical home. However, the full process — sorting valuables, organizing documents, donating items, and hauling — can span 2–6 weeks depending on how much is in the home and how many people are helping.' },
  { q: 'Should I hire an estate sale company or junk removal?', a: 'Often both. An estate sale company can sell valuable items first (they take 25–40% commission). After the sale, a junk removal company handles everything that didn\'t sell. This approach maximizes value recovery while ensuring the home gets fully cleared.' },
  { q: 'What should I keep from an estate cleanout?', a: 'Prioritize: legal documents (wills, deeds, titles), financial records (7 years of tax returns), sentimental photos and letters, valuable jewelry and collectibles, family heirlooms, and anything specifically bequeathed. When in doubt, set it aside — you can always dispose of it later.' },
  { q: 'Can junk removal companies handle hoarding situations?', a: 'Yes, many companies specialize in or are experienced with hoarding cleanouts. These jobs require extra sensitivity, more time, and sometimes biohazard precautions. Costs are typically 2–3x a standard cleanout of the same home size. Ask specifically about hoarding experience when getting quotes.' },
];

export default function JunkRemovalForEstateCleanouts() {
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
          <p className="text-white/60 mt-2 text-sm">March 2026 · 15 min read</p>
        </div>
      </section>

      <AdSlot position="top" className="max-w-3xl mx-auto mt-6 px-4" />

      <article className="max-w-3xl mx-auto px-4 py-12 prose prose-lg">
        <p>
          Clearing out a loved one&apos;s home is one of the hardest jobs you&apos;ll face. It&apos;s physically exhausting, emotionally draining, and logistically complex — especially when decades of belongings fill every room, closet, and garage shelf. This guide walks you through the entire process, from the first walkthrough to handing over the keys.
        </p>

        <h2>Before You Start: The Emotional Side</h2>
        <p>
          Estate cleanouts aren&apos;t just about hauling furniture. Every item carries a memory. A few things that help:
        </p>
        <ul>
          <li><strong>Don&apos;t rush.</strong> Unless there&apos;s a hard deadline (lease ending, home sale closing), give yourself weeks rather than days. Making keep/toss decisions under pressure leads to regret.</li>
          <li><strong>Bring family along for the first pass.</strong> Let everyone walk through and claim sentimental items before the sorting begins. This prevents conflicts later.</li>
          <li><strong>Set aside a &quot;maybe&quot; box.</strong> If you can&apos;t decide on something, box it up and revisit it in 30 days. Distance makes these decisions easier.</li>
          <li><strong>Take photos first.</strong> Before anything moves, photograph each room. These become cherished records of how the home looked when it was lived in.</li>
          <li><strong>Accept help.</strong> Friends, family, professional organizers, grief counselors — this isn&apos;t something you need to do alone.</li>
        </ul>

        <h2>Step 1: Secure Important Documents and Valuables</h2>
        <p>
          Before anything gets hauled away, do a thorough sweep for items that should never end up in a junk truck:
        </p>
        <ul>
          <li><strong>Legal documents:</strong> Wills, trusts, powers of attorney, property deeds, vehicle titles, birth/death/marriage certificates</li>
          <li><strong>Financial records:</strong> Bank statements, investment accounts, tax returns (keep at least 7 years), insurance policies, pension/retirement documents</li>
          <li><strong>Cash and valuables:</strong> Check every drawer, envelope, book (people hide cash in books), coat pocket, and container. Older generations often stashed money in unexpected places.</li>
          <li><strong>Jewelry and collectibles:</strong> Have anything potentially valuable appraised before selling or discarding</li>
          <li><strong>Photos and letters:</strong> Scan or photograph irreplaceable documents and photos before deciding what to keep in physical form</li>
        </ul>

        <h2>Step 2: Sort Everything Into Categories</h2>
        <p>
          Work room by room (don&apos;t jump around — it creates chaos) and sort items into these categories:
        </p>
        <ol>
          <li><strong>Keep:</strong> Heirlooms, sentimental items, things with clear value</li>
          <li><strong>Sell:</strong> Furniture, collectibles, tools, antiques — anything worth money</li>
          <li><strong>Donate:</strong> Working appliances, clean clothing, usable household items</li>
          <li><strong>Recycle:</strong> Paper, cardboard, metals, electronics</li>
          <li><strong>Trash/Junk removal:</strong> Broken, worn out, or unsalvageable items</li>
          <li><strong>Hazardous:</strong> Paint, chemicals, medications — require special disposal (see our guide on <Link href="/guides/what-can-junk-removal-take">what junk removal can and can&apos;t take</Link>)</li>
        </ol>

        <h2>Step 3: Sell Valuable Items</h2>
        <p>
          Before calling junk removal, maximize the value of the estate:
        </p>
        <ul>
          <li><strong>Estate sale company:</strong> They handle pricing, marketing, and running a 1–3 day sale at the home. Commission is typically 25–40% of sales. Best for homes with lots of sellable items.</li>
          <li><strong>Online marketplaces:</strong> Facebook Marketplace, Craigslist, eBay for specific high-value items (antiques, collectibles, designer furniture)</li>
          <li><strong>Consignment shops:</strong> Good for quality furniture, art, and clothing</li>
          <li><strong>Specialty dealers:</strong> For collections (coins, stamps, vinyl records, vintage tools), find a specialist who knows the market</li>
        </ul>

        <AdSlot position="sidebar" className="my-8" />

        <h2>Step 4: Donate What You Can</h2>
        <p>
          Donations reduce your junk removal bill and help people in need. Most organizations offer free pickup for large donations:
        </p>
        <ul>
          <li><strong>Habitat for Humanity ReStore:</strong> Furniture, appliances, building materials, fixtures</li>
          <li><strong>Goodwill / Salvation Army:</strong> Clothing, household goods, small appliances</li>
          <li><strong>Local shelters:</strong> Bedding, towels, kitchenware, toiletries</li>
          <li><strong>Libraries:</strong> Books, DVDs, puzzles</li>
          <li><strong>Veterans organizations:</strong> Many offer free pickup for clothing and household items</li>
        </ul>
        <p>
          Keep donation receipts — they&apos;re tax-deductible, which can offset some of the cleanout costs.
        </p>

        <h2>Step 5: Hire Junk Removal for the Rest</h2>
        <p>
          Once you&apos;ve pulled valuables, sold what sells, and donated what&apos;s usable, call in the pros for everything else. Here&apos;s how to handle it:
        </p>

        <h3>Estate Cleanout Costs</h3>
        <ul>
          <li><strong>Small apartment/condo:</strong> $800–$1,500</li>
          <li><strong>2-bedroom home:</strong> $1,500–$3,000</li>
          <li><strong>3-4 bedroom home:</strong> $2,500–$4,500</li>
          <li><strong>Large home (packed):</strong> $4,000–$8,000+</li>
          <li><strong>Hoarding situations:</strong> $3,000–$15,000+ depending on severity</li>
        </ul>
        <p>
          For a detailed pricing breakdown, see our <Link href="/guides/junk-removal-cost-guide">junk removal cost guide</Link>.
        </p>

        <h3>What to Look For in an Estate Cleanout Company</h3>
        <ul>
          <li><strong>Estate cleanout experience:</strong> Not all junk removal companies are good at this. Ask how many estate cleanouts they&apos;ve done.</li>
          <li><strong>Sensitivity and patience:</strong> Good companies understand the emotional weight and won&apos;t rush you or pressure decisions.</li>
          <li><strong>Donation partnerships:</strong> Companies that sort and donate usable items save you money and reduce waste.</li>
          <li><strong>Broom-clean guarantee:</strong> The home should be completely empty and swept when they&apos;re done — especially important if you&apos;re selling the property.</li>
        </ul>
        <p>
          Read our full guide on <Link href="/guides/how-to-choose-junk-removal-company">how to choose a junk removal company</Link> for more hiring tips.
        </p>

        <h2>Timeline: What a Realistic Estate Cleanout Looks Like</h2>
        <p>
          For a typical 3-bedroom home with a full garage:
        </p>
        <ul>
          <li><strong>Week 1:</strong> Initial walkthrough, secure documents/valuables, photograph everything</li>
          <li><strong>Week 2:</strong> Sort room by room (keep/sell/donate/trash), contact estate sale company if appropriate</li>
          <li><strong>Week 3:</strong> Estate sale or online listings for valuable items</li>
          <li><strong>Week 4:</strong> Schedule donations pickup, get junk removal quotes</li>
          <li><strong>Week 5:</strong> Junk removal hauls remaining items (1–2 days for most homes)</li>
          <li><strong>Week 6:</strong> Final cleaning, touch-up, and key handover</li>
        </ul>
        <p>
          Under time pressure, this can be compressed to 2–3 weeks with more people helping and less sorting. But faster always means more ends up in the junk truck (and costs more).
        </p>

        <h2>Special Situations</h2>

        <h3>Hoarding Cleanouts</h3>
        <p>
          Hoarding situations require specialized handling. Pathways may be blocked, biohazards may be present (mold, animal waste, rotting food), and the volume can be 5–10x a normal home. Look for companies with specific hoarding experience, and consider consulting a professional organizer who specializes in hoarding disorder.
        </p>

        <h3>Out-of-State Estate Cleanouts</h3>
        <p>
          If you can&apos;t be there in person, consider hiring an estate cleanout company that handles the entire process — sorting, selling, donating, and hauling — on your behalf. You&apos;ll pay more for the full service, but it&apos;s often the only practical option. Some companies will do video walkthroughs so you can make keep/toss decisions remotely.
        </p>

        <h3>Cleaning Out Before Selling the Home</h3>
        <p>
          If you&apos;re selling the property, a &quot;broom clean&quot; condition is usually required at closing. Factor in deep cleaning costs ($200–$500) on top of junk removal. Some junk removal companies offer cleaning add-on services.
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
          <h2 className="text-xl font-bold text-primary mb-2">Find Estate Cleanout Services Near You</h2>
          <p className="text-gray-600 mb-4">
            Compare licensed, insured {config.industry.companyNounPlural} experienced in estate cleanouts.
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
