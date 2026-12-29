'use client';

import Image from 'next/image';
import { useState } from 'react';

type Product = {
  name: string;
  description: string;
  category: string;
  image: string;
  imageAlt?: string;
  imageCredit?: { name: string; href: string };
};

export default function ProductSelector({ products }: { products: Product[] }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selected = products[selectedIndex];

  return (
    <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-16">
      <fieldset data-scroll-reveal className="min-w-0 lg:col-span-4">
        <legend className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-slate)]">
          Select a material
        </legend>
        <div className="border-t border-[var(--color-slate)]/25">
          {products.map((product, index) => (
            <label key={product.name} className="block cursor-pointer border-b border-[var(--color-slate)]/25">
              <input
                type="radio"
                name="homepage-material"
                value={product.name}
                checked={selectedIndex === index}
                onChange={() => setSelectedIndex(index)}
                className="peer sr-only"
              />
              <span className="flex min-h-16 items-center gap-4 border-l-4 border-transparent py-4 pl-3 text-sm font-semibold text-[var(--color-slate)] peer-checked:border-[var(--color-gold)] peer-checked:bg-[var(--color-concrete)] peer-checked:text-[var(--color-charcoal)] peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-[-2px] peer-focus-visible:outline-[var(--focus-ring)]">
                <span aria-hidden="true" className="text-xs text-[#8a5900]">{String(index + 1).padStart(2, '0')}</span>
                <span className="flex-1">{product.name}</span>
                <span aria-hidden="true" className="text-xl">↗</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <article data-scroll-reveal aria-live="polite" aria-atomic="true" className="min-w-0 lg:col-span-8">
        <figure>
          <div className="relative aspect-[3/2] overflow-hidden bg-[var(--color-concrete)] sm:aspect-[2/1]">
            <Image
              src={selected.image}
              alt={selected.imageAlt ?? selected.name}
              fill
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-2 text-xs leading-5 text-[var(--color-slate)]">
            Illustrative photo{selected.imageCredit && <>: <a className="underline" href={selected.imageCredit.href}>{selected.imageCredit.name} / Pexels</a></>}
          </figcaption>
        </figure>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 sm:gap-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#805300]">{selected.category}</p>
            <h3 className="mt-3 text-2xl font-bold tracking-tight text-[var(--color-charcoal)] sm:text-3xl">{selected.name}</h3>
          </div>
          <p className="text-base leading-7 text-[var(--color-slate)]">{selected.description}</p>
        </div>
        <a href="/products" className="mt-8 inline-flex min-h-11 items-center gap-3 text-sm font-bold text-[var(--color-charcoal)]">
          View all products <span aria-hidden="true">→</span>
        </a>
      </article>
    </div>
  );
}
