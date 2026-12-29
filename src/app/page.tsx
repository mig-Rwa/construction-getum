import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductSelector from '../components/ProductSelector';
import ScrollReveal from '../components/ScrollReveal';
import Image from 'next/image';
import { projects } from '../data/projects';

const process = [
  {
    name: 'Extraction',
    description: 'Expert quarry extraction of raw stone and mineral resources using environmentally responsible practices.',
  },
  {
    name: 'Crushing',
    description: 'Advanced crushing and processing to create various grades of aggregates for specific construction needs.',
  },
  {
    name: 'Screening',
    description: 'Screening and classification sort processed material into size grades for construction use.',
  },
  {
    name: 'Quality Control',
    description: 'Rigorous testing and quality assurance to meet industry specifications for strength and durability.',
  },
];

const products = [
  {
    name: 'Stone Base for Roads',
    description: 'Heavy-duty crushed stone for highway and road project foundations',
    category: 'Road Construction',
    image: '/images/field.jpg',
    imageAlt: 'Illustrative aerial photograph of a quarry',
  },
  {
    name: 'Construction Aggregates',
    description: 'Graded aggregates (8/16 mm and 16/25 mm) for concrete mixing',
    category: 'Building Materials',
    image: '/images/aggregate-illustration.jpg',
    imageAlt: 'Illustrative photograph of gravel',
    imageCredit: { name: 'Magda Ehlers', href: 'https://www.pexels.com/photo/abundance-of-gravel-9891089/' },
  },
  {
    name: 'Bridge Construction Materials',
    description: 'Specialized aggregates and materials engineered for bridge construction projects.',
    category: 'Infrastructure',
    image: '/images/quarry-construction.jpg',
    imageAlt: 'Illustrative photograph of construction machinery',
  },
  {
    name: 'Concrete Sand',
    description: 'Fine-grade sand for bricks, blocks, and precast products',
    category: 'Construction Materials',
    image: '/images/quarry-construction.jpg',
    imageAlt: 'Illustrative photograph of construction machinery',
  },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      <ScrollReveal />
      <Navbar />
      <div className="hero-motion quarry-hero">
        <Image
          src="/images/field.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="quarry-hero-image"
        />
        <div className="quarry-hero-overlay" aria-hidden="true" />
        <div className="hero-motion-accent" aria-hidden="true"><span /></div>
        <div className="quarry-hero-inner">
          <div className="hero-motion-copy quarry-hero-copy">
            <p className="quarry-hero-eyebrow">GETUM Supply <span aria-hidden="true">/</span> Rwanda</p>
            <h1>
              Quality Aggregates for Construction Excellence
            </h1>
            <p className="quarry-hero-description">
              GETUM Supply specializes in quarry extraction and aggregate production, delivering high-quality construction materials through advanced processing and rigorous quality control. We provide essential materials for infrastructure development across Rwanda.
            </p>
            <div className="hero-motion-actions quarry-hero-actions">
              <a href="/contact" className="quarry-hero-primary">
                Get a Quote
              </a>
              <a href="/products" className="quarry-hero-secondary">
                View Our Products <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
          <p className="quarry-hero-caption">Illustrative quarry photograph</p>
        </div>
      </div>

      <section aria-labelledby="company-introduction" className="bg-[var(--color-concrete)] py-20 sm:py-28 lg:py-36">
        <div className="mx-auto grid max-w-[var(--layout-width)] gap-10 px-[var(--layout-gutter)] lg:grid-cols-12 lg:gap-16">
          <div data-scroll-reveal className="lg:col-span-6">
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-slate)]">
              <span aria-hidden="true" className="h-px w-10 bg-[var(--color-gold)]" />
              About GETUM Supply
            </p>
            <h2 id="company-introduction" className="mt-6 max-w-xl text-4xl font-bold leading-[1.1] tracking-[-0.045em] text-[var(--color-charcoal)] sm:text-5xl lg:text-6xl">
              Quality materials for Rwanda&apos;s foundations.
            </h2>
          </div>
          <div data-scroll-reveal className="max-w-xl border-t border-[var(--color-slate)]/30 pt-8 lg:col-span-5 lg:col-start-8 lg:self-end">
            <p className="text-lg leading-8 text-[var(--color-slate)]">
              We support Rwanda&apos;s infrastructure development with reliable material supply, sustainable quarrying and advanced processing techniques.
            </p>
            <a href="/about" className="group mt-8 inline-flex min-h-11 items-center gap-4 text-sm font-bold text-[var(--color-charcoal)]">
              Learn about GETUM Supply
              <span aria-hidden="true" className="text-xl motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1">→</span>
            </a>
          </div>
        </div>
      </section>

      <section aria-labelledby="process-heading" className="bg-[var(--color-charcoal)] py-20 text-[var(--color-off-white)] sm:py-28 lg:py-36">
        <div className="mx-auto max-w-[var(--layout-width)] px-[var(--layout-gutter)]">
          <div data-scroll-reveal className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-gold)]">Our process</p>
              <h2 id="process-heading" className="mt-6 max-w-2xl text-4xl font-bold leading-[1.1] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
                Advanced extraction and processing.
              </h2>
            </div>
            <p className="max-w-xl text-lg leading-8 text-[var(--color-concrete)] lg:col-span-5 lg:col-start-8">
              From quarry extraction to final processing, we maintain quality control to deliver materials that meet industry specifications.
            </p>
          </div>
          <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-16">
            <figure data-scroll-reveal className="lg:col-span-7">
              <div className="relative aspect-[4/3] overflow-hidden bg-[var(--color-slate)]">
                <Image
                  src="/images/processing-illustration.jpg"
                  alt="Illustrative photograph of quarry conveyors and stockpiles"
                  fill
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 text-xs leading-5 text-[var(--color-concrete)]">
                Illustrative photo: <a className="underline" href="https://www.pexels.com/photo/industrial-conveyor-system-in-a-gravel-quarry-31096912/">Bảo Minh / Pexels</a>
              </figcaption>
            </figure>
            <div className="lg:col-span-5">
              <ol className="border-t border-white/25">
                {process.map((step, index) => (
                  <li data-scroll-reveal key={step.name} className="grid grid-cols-[2rem_1fr] gap-4 border-b border-white/25 py-6">
                    <span aria-hidden="true" className="pt-1 text-xs font-bold text-[var(--color-gold)]">{String(index + 1).padStart(2, '0')}</span>
                    <div>
                      <h3 className="text-lg font-bold">{step.name}</h3>
                      <p className="mt-2 text-sm leading-6 text-[var(--color-concrete)]">{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <a href="/services" className="mt-8 inline-flex min-h-11 items-center gap-3 text-sm font-bold text-white">
                Explore our services <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="bg-gray-50 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div data-scroll-reveal className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-base font-semibold leading-7 text-blue-600">Our Products</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Quality Materials for Every Project
            </p>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              We offer a comprehensive range of construction materials, from road base to fine aggregates, all produced to meet strict quality standards.
            </p>
          </div>
          <ProductSelector products={products} />
        </div>
      </div>

      <section aria-labelledby="featured-projects" className="bg-[var(--color-concrete)] py-20 sm:py-28 lg:py-36">
        <div className="mx-auto max-w-[var(--layout-width)] px-[var(--layout-gutter)]">
          <div data-scroll-reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-slate)]">Our projects</p>
              <h2 id="featured-projects" className="mt-6 max-w-2xl text-4xl font-bold leading-[1.1] tracking-[-0.045em] text-[var(--color-charcoal)] sm:text-5xl">
                From quarry to infrastructure.
              </h2>
            </div>
            <a href="/projects" className="inline-flex min-h-11 items-center gap-3 text-sm font-bold text-[var(--color-charcoal)]">
              View all projects <span aria-hidden="true">→</span>
            </a>
          </div>
          <div className="mt-12 grid gap-12 md:grid-cols-2 lg:gap-16">
            {projects.map((project, index) => (
              <article data-scroll-reveal key={project.id} className={index === 2 ? 'md:col-span-2' : ''}>
                <figure>
                  <div className={`relative overflow-hidden bg-[var(--color-slate)] ${index === 2 ? 'aspect-[16/9] md:aspect-[2/1]' : 'aspect-[4/3]'}`}>
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      sizes={index === 2 ? '100vw' : '(min-width: 768px) 50vw, 100vw'}
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="mt-3 text-xs leading-5 text-[var(--color-slate)]">
                    Illustrative photo, not this project: <a className="underline" href={project.imageCredit.href}>{project.imageCredit.name} / Pexels</a>
                  </figcaption>
                </figure>
                <div className="mt-6 max-w-3xl">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#805300]">{project.category}</p>
                  <h3 className="mt-3 text-2xl font-bold tracking-tight text-[var(--color-charcoal)] sm:text-3xl">
                    <a href={`/projects#${project.id}`}>{project.name} <span aria-hidden="true">↗</span></a>
                  </h3>
                  <p className="mt-4 text-base leading-7 text-[var(--color-slate)]">{project.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="commitment-heading" className="bg-[var(--color-off-white)] py-20 sm:py-28 lg:py-36">
        <div className="mx-auto max-w-[var(--layout-width)] px-[var(--layout-gutter)]">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div data-scroll-reveal className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-slate)]">Our commitment</p>
              <h2 id="commitment-heading" className="mt-6 text-4xl font-bold leading-[1.1] tracking-[-0.045em] text-[var(--color-charcoal)] sm:text-5xl">
                Quality and responsibility.
              </h2>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:col-span-7">
              <div data-scroll-reveal className="border-t border-[var(--color-slate)]/30 pt-6">
                <h3 className="text-lg font-bold text-[var(--color-charcoal)]">Quality products</h3>
                <p className="mt-3 text-base leading-7 text-[var(--color-slate)]">Our materials undergo rigorous testing to meet industry standards for strength and durability.</p>
              </div>
              <div data-scroll-reveal className="border-t border-[var(--color-slate)]/30 pt-6">
                <h3 className="text-lg font-bold text-[var(--color-charcoal)]">Environmental focus</h3>
                <p className="mt-3 text-base leading-7 text-[var(--color-slate)]">We are committed to sustainable quarrying practices and environmental stewardship.</p>
              </div>
            </div>
          </div>
          <div data-scroll-reveal className="mt-16 flex flex-wrap items-end justify-between gap-6 border-t border-[var(--color-slate)]/30 pt-10 sm:mt-24">
            <p className="max-w-2xl font-[family-name:var(--font-manrope)] text-3xl font-bold leading-tight tracking-[-0.04em] text-[var(--color-charcoal)] sm:text-4xl">
              Ready to discuss your material needs?
            </p>
            <a href="/contact" className="inline-flex min-h-13 items-center justify-center bg-[var(--color-gold)] px-6 py-4 text-sm font-bold text-[var(--color-charcoal)] hover:bg-[#f3bb52] motion-safe:transition-colors">
              Request a quote <span aria-hidden="true" className="ml-3">→</span>
            </a>
          </div>
        </div>
      </section>

      <div data-scroll-reveal><Footer /></div>
    </main>
  );
}
