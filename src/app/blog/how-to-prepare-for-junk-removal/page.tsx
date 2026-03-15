import { Metadata } from 'next';
import Link from 'next/link';
import { config } from '@/lib/config';
import AdSlot from '@/components/AdSlot';

export const metadata: Metadata = {
  title: `How to Prepare for a Junk Removal Appointment | ${config.name}`,
  description:
    'Prepare for your junk removal appointment with this checklist. Save time and money by sorting items, clearing access, and knowing what to expect on pickup day.',
  alternates: { canonical: `https://${config.domain}/blog/how-to-prepare-for-junk-removal` },
};

const CHECKLIST = [
  { step: 'Decide what goes', desc: 'Walk through each room and tag or pile items for removal', timing: '1–3 days before' },
  { step: 'Separate donations', desc: 'Pull out anything usable — furniture, clothes, working electronics', timing: '1–2 days before' },
  { step: 'Move items to ground level', desc: 'Bring items downstairs or to the garage if possible', timing: 'Day before' },
  { step: 'Clear a path', desc: 'Make sure the crew can get from your door to the junk without obstacles', timing: 'Day before' },
  { step: 'Ensure truck access', desc: 'Clear the driveway. Move cars if needed.', timing: 'Morning of' },
  { step: 'Secure pets and kids', desc: 'Keep them away from the work area', timing: 'Morning of' },
  { step: 'Be present or available', desc: 'Someone needs to be there to point out items and approve the quote', timing: 'During pickup' },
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
    q: 'Do I need to be home for junk removal?',
    a: 'Usually yes. The crew needs someone to confirm which items go and to approve the on-site quote. Some companies offer "point and leave" service where you tag items in advance, but you\'ll still need to arrange access and pre-approve pricing.',
  },
  {
    q: 'Should I bag up loose items before the crew arrives?',
    a: 'Yes — boxing or bagging small loose items (clothes, papers, knick-knacks) speeds up the job significantly. Crews charge by volume and time, so the faster they can load, the less you might pay.',
  },
  {
    q: 'Do I need to disconnect appliances before pickup?',
    a: 'Most junk removal crews will disconnect basic appliances (washers, dryers, stoves). However, gas appliances should be disconnected by a professional beforehand. Ask your hauler what they handle when you book.',
  },
  {
    q: 'How long does a typical junk removal appointment take?',
    a: 'Most residential pickups take 30 minutes to 2 hours, depending on volume and accessibility. A single room cleanout averages about 45 minutes. Whole-house estate cleanouts can take a full day.',
  },
];

export default function HowToPrepareForJunkRemovalPost() {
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
            How to Prepare for a Junk Removal Appointment
          </h1>
          <p className="text-white/60 mt-2 text-sm">March 15, 2026 · 7 min read</p>
        </div>
      </section>

      <AdSlot position="top" className="max-w-3xl mx-auto mt-6 px-4" />

      <article className="max-w-3xl mx-auto px-4 py-12 prose prose-lg">
        <p>
          You booked a junk removal appointment. Now what? A little prep goes a long way — it can
          shave hundreds off your bill and make the whole process smoother for everyone.
        </p>
        <p>
          Here&apos;s exactly what to do before the truck shows up.
        </p>

        <div className="not-prose bg-accent/10 border border-accent/20 rounded-xl p-6 my-8">
          <p className="font-bold text-primary text-lg mb-2">The 5-Minute Version</p>
          <ul className="text-sm space-y-1 text-gray-700">
            <li>✅ Separate what stays from what goes</li>
            <li>✅ Pull out donation items</li>
            <li>✅ Move items to ground level if you can</li>
            <li>✅ Clear a path from the door to the junk</li>
            <li>✅ Make sure the truck can park close</li>
          </ul>
        </div>

        <h2>Your Pre-Appointment Checklist</h2>

        <div className="not-prose overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-primary/5">
                <th className="text-left p-3 border border-gray-200 font-semibold">Step</th>
                <th className="text-left p-3 border border-gray-200 font-semibold">Details</th>
                <th className="text-left p-3 border border-gray-200 font-semibold">When</th>
              </tr>
            </thead>
            <tbody>
              {CHECKLIST.map((row) => (
                <tr key={row.step}>
                  <td className="p-3 border border-gray-200 font-medium">{row.step}</td>
                  <td className="p-3 border border-gray-200 text-gray-600">{row.desc}</td>
                  <td className="p-3 border border-gray-200 text-gray-600">{row.timing}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2>Step 1: Decide What Goes (and What Stays)</h2>
        <p>
          This sounds obvious, but it&apos;s where most people waste time on appointment day. The
          crew is standing there while you deliberate over a box of old yearbooks.
        </p>
        <p>
          Walk through each room 1–2 days before and make firm decisions. Use colored tape, sticky
          notes, or just pile everything in one spot. The goal: when the crew arrives, you point and
          they load. No deliberation.
        </p>

        <h2>Step 2: Separate Donations from Trash</h2>
        <p>
          Before everything goes on the truck, pull out anything that&apos;s still usable:
        </p>
        <ul>
          <li>Working furniture in decent condition</li>
          <li>Clothes, shoes, and accessories</li>
          <li>Working electronics and small appliances</li>
          <li>Books, toys, and household goods</li>
        </ul>
        <p>
          Many junk removal companies donate items for you, but you&apos;ll feel better knowing
          exactly what gets a second life. Plus, some companies charge less when there&apos;s
          less volume to haul.
        </p>

        <h2>Step 3: Move Items to Ground Level</h2>
        <p>
          This is the single biggest money-saver. Most junk removal companies charge extra for stair
          carries — typically $25–$75 per flight. If you can safely move items to the ground floor,
          garage, or driveway before the crew arrives, you&apos;ll avoid those surcharges.
        </p>
        <p>
          Don&apos;t risk injury on heavy items, though. If it&apos;s too heavy for you to move
          safely, leave it and let the pros handle it. That&apos;s literally what you&apos;re paying
          them for.
        </p>

        <h2>Step 4: Clear Access Paths</h2>
        <p>
          The crew needs to carry items from inside your home to their truck. Make this as easy as
          possible:
        </p>
        <ul>
          <li>Open gates, unlock doors, prop open screen doors</li>
          <li>Move furniture or boxes that block hallways</li>
          <li>Roll up area rugs on the path to prevent tripping</li>
          <li>Turn on lights in dark areas (basements, garages)</li>
        </ul>
        <p>
          Faster loading = shorter appointment = lower cost. Everything that makes the crew&apos;s
          job easier saves you money.
        </p>

        <h2>Step 5: Ensure Truck Access</h2>
        <p>
          The truck needs to park as close to your home as possible. On appointment morning:
        </p>
        <ul>
          <li>Move your cars out of the driveway</li>
          <li>If street parking only, save a spot near your front door</li>
          <li>Check for low-hanging branches or tight turns the truck might not fit through</li>
          <li>In winter, clear ice and snow from walkways</li>
        </ul>

        <h2>Step 6: Know What They Won&apos;t Take</h2>
        <p>
          Don&apos;t get caught off guard.{' '}
          <Link href="/blog/what-junk-removal-companies-wont-take" className="text-accent-dark hover:underline">
            Most haulers refuse hazardous chemicals, asbestos, medical waste, and propane tanks.
          </Link>{' '}
          If you have any of these, arrange separate disposal through your city&apos;s hazardous
          waste program.
        </p>

        <h2>Step 7: Understand the Pricing Process</h2>
        <p>
          Most junk removal companies don&apos;t give firm prices over the phone. Here&apos;s how it
          typically works:
        </p>
        <ol>
          <li>You book a time window (usually a 2-hour arrival window)</li>
          <li>The crew arrives and looks at what needs to go</li>
          <li>They give you an on-site quote based on volume</li>
          <li>You approve the quote, and they load everything immediately</li>
          <li>You pay after the job is done</li>
        </ol>
        <p>
          If the price feels high, you can decline — there&apos;s no obligation. That&apos;s why{' '}
          <Link href="/" className="text-accent-dark hover:underline">getting multiple quotes</Link>{' '}
          is smart. Know what the going rate is before the truck arrives.{' '}
          <Link href="/blog/how-much-does-junk-removal-cost" className="text-accent-dark hover:underline">
            Check average junk removal costs →
          </Link>
        </p>

        <h2>Pro Tips to Save Even More</h2>
        <ul>
          <li>
            <strong>Book midweek.</strong> Tuesday through Thursday is when demand is lowest. Some
            companies offer discounts for off-peak days.
          </li>
          <li>
            <strong>Bundle with neighbors.</strong> If your neighbor also has junk, coordinate a
            shared pickup. Some companies offer multi-stop discounts.
          </li>
          <li>
            <strong>Take photos and send them ahead.</strong> Companies give more accurate phone
            quotes when they can see the job. No surprises for either side.
          </li>
          <li>
            <strong>Ask about price matching.</strong> Got a lower quote from a competitor? Many
            haulers will match or beat it.
          </li>
        </ul>

        <h2>Find Junk Removal Near You</h2>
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
          <h2 className="text-xl font-bold text-primary mb-2">Ready to Book?</h2>
          <p className="text-gray-600 mb-4">
            Compare top-rated junk removal companies in your area. Free quotes, no obligation.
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
