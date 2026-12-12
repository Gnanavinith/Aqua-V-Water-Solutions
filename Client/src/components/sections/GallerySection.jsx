import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Expand, MapPin, X } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { ResponsiveImage } from '../common/ResponsiveImage'
import { MaskRise, ScrambleDecode } from '../text'

export function GallerySection({ items = [] }) {
  const { t } = useLanguage()
  const [selected, setSelected] = useState(null)

  return (
    <section id="gallery" className="section-pad bg-foam">
      <div className="container-aqua">
        <div className="max-w-2xl mb-12">
          <p className="text-xs uppercase tracking-[0.22em] text-aqua font-semibold mb-2">
            <ScrambleDecode text={t.sections.galleryTag} />
          </p>
          <MaskRise
            as="h2"
            className="font-heading text-ink"
            style={{ fontSize: 'var(--text-h2)' }}
          >
            {t.sections.galleryTitle}
          </MaskRise>
        </div>

        {/* Responsive Masonry Columns */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {items.map((item, idx) => (
            <figure
              key={item._id || item.title || idx}
              className="break-inside-avoid card-aqua overflow-hidden group cursor-pointer"
              onClick={() => setSelected(item)}
            >
              <div className="relative">
                <ResponsiveImage
                  basePath={item.image || '/images/ro-purifier'}
                  alt={item.title}
                  width={1280}
                  height={idx % 2 === 0 ? 960 : 820}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  imgClassName="group-hover:scale-105 transition-transform duration-500"
                />
                <button
                  type="button"
                  aria-label={`View ${item.title}`}
                  className="absolute top-3 right-3 w-9 h-9 rounded-full bg-ink/75 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Expand className="w-4 h-4" />
                </button>
              </div>

              <figcaption className="p-5">
                <span className="text-[11px] uppercase tracking-[0.16em] text-aqua font-semibold">
                  {item.category}
                </span>
                <h3 className="font-heading text-xl text-ink mt-1">{item.title}</h3>
                {item.location && (
                  <p className="mt-1.5 inline-flex items-center gap-1 text-xs text-ink/65">
                    <MapPin className="w-3.5 h-3.5 text-aqua" />
                    {item.location}
                  </p>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-ink/85 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full bg-white rounded-[24px] overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-ink/80 text-white flex items-center justify-center hover:bg-ink cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <ResponsiveImage
                basePath={selected.image || '/images/ro-purifier'}
                alt={selected.title}
                width={1280}
                height={860}
                sizes="(max-width: 768px) 100vw, 800px"
                eager
              />

              <div className="p-6">
                <span className="text-xs uppercase tracking-widest text-aqua font-semibold">
                  {selected.category}
                </span>
                <h3 className="font-heading text-2xl text-ink mt-1">{selected.title}</h3>
                {selected.caption && (
                  <p className="mt-2 text-sm text-ink/80">{selected.caption}</p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
