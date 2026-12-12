import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Expand, MapPin, X } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { ResponsiveImage } from '../common/ResponsiveImage'
import { SectionHeader } from '../common/SectionHeader'

export function GallerySection({ items = [] }) {
  const { t } = useLanguage()
  const [selected, setSelected] = useState(null)
  const cards = items.slice(0, 6)

  return (
    <section id="gallery" className="section-pad bg-foam">
      <div className="container-aqua">
        <SectionHeader
          eyebrow={t.sections.galleryTag}
          title={t.sections.galleryTitle}
          animated="fade"
        />

        {/* Uniform 3-column CSS Grid (4/3 aspect ratio, equal card heights, zero holes) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((item, idx) => (
            <figure
              key={item._id || item.title || idx}
              className="card-aqua overflow-hidden group cursor-pointer flex flex-col h-full"
              onClick={() => setSelected(item)}
            >
              <div className="relative">
                <ResponsiveImage
                  basePath={item.image || '/images/ro-purifier'}
                  alt={item.title}
                  width={1280}
                  height={960}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  imgStyle={
                    item.objectPosition ? { objectPosition: item.objectPosition } : undefined
                  }
                  imgClassName="group-hover:scale-105 transition-transform duration-500"
                />
                <button
                  type="button"
                  aria-label={`View ${item.title}`}
                  className="absolute top-3 right-3 w-11 h-11 rounded-full bg-ink/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Expand className="w-4 h-4" />
                </button>
              </div>

              <figcaption className="p-6 flex flex-col flex-1">
                <span className="text-eyebrow text-teal">{item.category}</span>
                <h3 className="font-heading text-h3 text-ink mt-2">{item.title}</h3>
                {item.location && (
                  <p className="mt-auto pt-3 inline-flex items-center gap-1.5 text-meta text-muted">
                    <MapPin className="w-3.5 h-3.5 text-teal shrink-0" />
                    <span>{item.location}</span>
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
                className="absolute top-4 right-4 z-10 w-11 h-11 rounded-full bg-ink/85 text-white flex items-center justify-center hover:bg-ink cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <ResponsiveImage
                basePath={selected.image || '/images/ro-purifier'}
                alt={selected.title}
                width={1280}
                height={960}
                sizes="(max-width: 768px) 100vw, 800px"
                eager
              />

              <div className="p-6">
                <span className="text-eyebrow text-teal">{selected.category}</span>
                <h3 className="font-heading text-h3 text-ink mt-1.5">{selected.title}</h3>
                {selected.caption && (
                  <p className="mt-2 text-small text-body">{selected.caption}</p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
