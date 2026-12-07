import { useEffect, useState } from 'react';
import { X, Film, Image as ImageIcon } from 'lucide-react';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/gallery';

export default function Gallery() {
  const [category, setCategory] = useState('All');
  const [selectedItem, setSelectedItem] = useState(null);

  const filtered =
    category === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === category);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section
      aria-label="AURORA Media Gallery"
      className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8"
    >
      <div className="border-b border-white/10 pb-8 text-center">
        <p className="text-[11px] uppercase tracking-[0.28em] text-[#C6A15B]">Visual Storytelling</p>
        <h1 className="mt-3 font-display text-4xl font-semibold text-[#F5F2EA] sm:text-5xl">
          Gallery &amp; Studio Studies
        </h1>

        <div
          className="mt-7 flex flex-wrap justify-center gap-2"
          role="tablist"
          aria-label="Gallery category filters"
        >
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={category === cat}
              onClick={() => setCategory(cat)}
              className={`rounded-full border px-4 py-1.5 text-xs uppercase tracking-[0.14em] transition ${
                category === cat
                  ? 'border-[#C6A15B] bg-[#C6A15B] text-[#080808] font-semibold'
                  : 'border-white/15 bg-white/5 text-[#A09C94] hover:text-[#F5F2EA]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Vertical Apple-style Stacked Editorial Showcase */}
      <div className="mt-12 space-y-14">
        {filtered.map((item, idx) => (
          <article key={item.id} className="group">
            <button
              type="button"
              onClick={() => setSelectedItem(item)}
              className="w-full overflow-hidden rounded-sm border border-white/10 bg-[#0F0F0F] text-left transition hover:border-[#C6A15B]/70"
            >
              <div className="relative overflow-hidden bg-[#080808]">
                {item.type === 'video' ? (
                  <video
                    src={item.src}
                    poster={item.poster}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    className="block h-auto w-full"
                  />
                ) : (
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className="aspect-[16/9] w-full object-cover transition duration-700 group-hover:scale-[1.02]"
                  />
                )}
                <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#080808]/85 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-[#D8B774] backdrop-blur-sm">
                  {item.type === 'video' ? (
                    <>
                      <Film className="h-3 w-3" />
                      <span>Film • {item.duration}</span>
                    </>
                  ) : (
                    <>
                      <ImageIcon className="h-3 w-3" />
                      <span>{item.category}</span>
                    </>
                  )}
                </span>
              </div>
              <div className="p-6 sm:p-8">
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#C6A15B]">
                  Study 0{idx + 1} / {item.category}
                </span>
                <h2 className="mt-1.5 font-display text-2xl font-semibold text-[#F5F2EA]">
                  {item.title}
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#A09C94]">
                  {item.caption}
                </p>
              </div>
            </button>
          </article>
        ))}
      </div>

      {/* Accessible Lightbox */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-5xl rounded-sm border border-white/15 bg-[#0F0F0F] p-5 shadow-2xl">
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#C6A15B]">
                  {selectedItem.category}
                </span>
                <h2 className="font-display text-xl font-semibold text-[#F5F2EA]">
                  {selectedItem.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close media viewer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F5F2EA] hover:border-[#C6A15B]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {selectedItem.type === 'video' ? (
              <div className="overflow-hidden rounded-sm border border-white/10 bg-[#080808]">
                <video
                  src={selectedItem.src}
                  poster={selectedItem.poster}
                  autoPlay
                  loop
                  muted
                  controls
                  playsInline
                  className="mx-auto block max-h-[75vh] w-full"
                />
              </div>
            ) : (
              <img
                src={selectedItem.src}
                alt={selectedItem.alt}
                className="max-h-[75vh] w-full rounded-sm border border-white/10 bg-[#080808] object-contain"
              />
            )}

            <p className="mt-3 text-xs text-[#A09C94]">{selectedItem.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
}
