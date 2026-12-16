import React from 'react';
import { ArrowRight, Truck, ArrowDown } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ALL_PRODUCTS, WEIGHT_TIERS } from '../data/products';

export default function Hero() {
  const { setSelectedCategory, setSearchQuery, setQuickViewProduct } = useStore();
  const bird = ALL_PRODUCTS.find(product => product.isBroiler);
  const startingPrice = Math.min(...WEIGHT_TIERS.map(tier => tier.basePrice));

  function browse() {
    setSearchQuery('');
    setSelectedCategory('all');
    document.getElementById('products-catalog')?.scrollIntoView();
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 lg:py-12 grid md:grid-cols-2 items-center gap-7 lg:gap-14">
      <div>
        <p className="flex gap-2 items-center text-blue-400 text-xs font-bold tracking-widest uppercase">
          <Truck size={17} /> Lagos · Ogun · Ibadan
        </p>
        <h1 className="mt-5 text-[clamp(2.5rem,5.2vw,4.75rem)] leading-[1.04] font-extrabold tracking-[-0.055em]">
          Farm fresh.<br /><span className="text-red-500">Delivered.</span>
        </h1>
        <p className="mt-5 text-slate-300 leading-relaxed max-w-md lg:text-lg">
          Choose your broiler by weight. We’ll deliver it live or prepare it halal, whole or cut to your preference.
        </p>
        <div className="flex flex-wrap items-center gap-5 mt-7 text-sm font-bold">
          {bird?.isAvailableNow && (
            <button onClick={() => setQuickViewProduct(bird)} className="inline-flex items-center gap-2 rounded-xl bg-red-600 hover:bg-red-700 px-5 py-3.5">
              Order broilers <ArrowRight size={17} />
            </button>
          )}
          <button onClick={browse} className="inline-flex items-center gap-2 py-3 hover:text-blue-400">
            Browse all <ArrowDown size={16} />
          </button>
        </div>
      </div>
      {bird && (
        <figure className="relative overflow-hidden rounded-3xl bg-slate-900 h-56 md:h-96 lg:h-[420px]">
          <img className="w-full h-full object-cover" src={bird.image.replace('w=600', 'w=1200')} alt="Farm poultry" />
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/95 to-transparent pt-20 p-6 flex items-end justify-between">
            <span className="text-xl font-bold">Fresh broilers</span>
            <span className="text-sm">From <b className="text-xl">₦{startingPrice.toLocaleString('en-NG')}</b></span>
          </figcaption>
        </figure>
      )}
    </section>
  );
}
