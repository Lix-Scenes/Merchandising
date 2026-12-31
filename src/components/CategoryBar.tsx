import type { Category } from '../data/products';
import { categories, productsIn } from '../data/products';

interface Props {
  active: Category;
  onChange: (c: Category) => void;
}

export default function CategoryBar({ active, onChange }: Props) {
  return (
    <nav aria-label="Catégories" className="sticky top-20 sm:top-24 z-40 bg-[#111]/90 backdrop-blur border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex gap-1 overflow-x-auto py-3 scrollbar-none">
          {categories.map(cat => {
            const isActive = active === cat.id;
            const isSpecial = cat.id === 'edition-speciale';
            return (
              <button
                key={cat.id}
                onClick={() => onChange(cat.id)}
                aria-pressed={isActive}
                className={`shrink-0 flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wide transition-all duration-200 ${
                  isActive
                    ? isSpecial
                      ? 'text-white'
                      : 'bg-brand-coral text-stone-950 shadow-lg shadow-brand-coral/30'
                    : 'text-white/60 hover:text-white hover:bg-white/10'
                }`}
                style={
                  isActive && isSpecial
                    ? { background: '#1A2FA0' }
                    : undefined
                }
              >
                {cat.label}
                <span
                  className={`tabular-nums rounded-full px-1.5 py-px text-[10px] font-black ${
                    isActive ? (isSpecial ? 'bg-white/20 text-white' : 'bg-black/10 text-stone-950') : 'bg-white/10 text-white/60'
                  }`}
                >
                  {productsIn(cat.id).length}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
