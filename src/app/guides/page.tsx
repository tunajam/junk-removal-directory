import Link from 'next/link';
import { Metadata } from 'next';
import { config } from '@/lib/config';

export const metadata: Metadata = {
  title: `${config.industry.singular} Guides | ${config.name}`,
  description: `Helpful guides for ${config.industry.singular.toLowerCase()} — sizing, costs, tips, and more.`,
};

/**
 * Guides index. Add guide entries here as you create them.
 */
const GUIDES = [
  {
    slug: 'how-to-choose-junk-removal-company',
    title: 'How to Choose a Junk Removal Company',
    excerpt: 'Licensing, insurance, eco-friendly disposal, pricing red flags, and the right questions to ask before hiring.',
  },
  {
    slug: 'junk-removal-vs-dumpster-rental',
    title: 'Junk Removal vs Dumpster Rental: Which Is Right for You?',
    excerpt: 'Side-by-side comparison with pros/cons, cost breakdown by project type, and a decision flowchart.',
  },
  {
    slug: 'junk-removal-cost-guide',
    title: 'How Much Does Junk Removal Cost in 2026?',
    excerpt: 'Pricing by item type, full truck vs partial loads, hidden fees, and tips to save money on your next cleanout.',
  },
  {
    slug: 'what-can-junk-removal-take',
    title: 'What Can (and Can\'t) Junk Removal Companies Take?',
    excerpt: 'Complete list of accepted and refused items — furniture, appliances, electronics, hazardous materials, and more.',
  },
  {
    slug: 'junk-removal-for-estate-cleanouts',
    title: 'Junk Removal for Estate Cleanouts: Complete Guide',
    excerpt: 'Timeline, costs, emotional tips, what to keep, and how to hire the right company for estate cleanouts.',
  },
  {
    slug: 'diy-vs-professional-junk-removal',
    title: 'DIY vs Professional Junk Removal: Which Saves More?',
    excerpt: 'Side-by-side cost comparison — truck rental, dump fees, time investment, and when each option wins.',
  },
  {
    slug: 'garage-cleanout-guide',
    title: 'Garage Cleanout Guide: From Cluttered to Clean',
    excerpt: 'Step-by-step plan to clean out your garage — what to toss, organize, donate, and when to call the pros.',
  },
  {
    slug: 'getting-started',
    title: `Getting Started with ${config.industry.singular}`,
    excerpt: 'Everything you need to know before hiring a provider.',
  },
];

export default function GuidesIndex() {
  return (
    <>
      <section className="bg-gradient-to-br from-primary via-primary-light to-primary-dark text-white py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">{config.industry.singular} Guides</h1>
          <p className="text-lg text-white/80">
            Everything you need to know about {config.industry.singular.toLowerCase()}.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {GUIDES.map((guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="block bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg hover:border-accent/50 transition-all"
            >
              <h2 className="text-lg font-bold text-primary mb-2">{guide.title}</h2>
              <p className="text-gray-600 text-sm">{guide.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
