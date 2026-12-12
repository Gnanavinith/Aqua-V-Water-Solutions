import { useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { SeoHead } from '../components/common/SeoHead'
import {
  CountUp,
  Extrude3D,
  GradientFlow,
  MarkerHighlight,
  MaskRise,
  OutlineToFill,
  RGBGlitch,
  RotatingWord,
  ScrambleDecode,
  ScrollReveal,
  SplitFlap,
  SquiggleUnderline,
  StrikeReplace,
  TextMask,
  TextOnPath,
  Typewriter,
  VariableWeight,
  WordStagger,
} from '../components/text'

export default function DevEffectsPage() {
  const [replayKey, setReplayKey] = useState(0)

  const cards = [
    {
      num: '01',
      name: 'SplitFlap',
      desc: 'Airport-board flip per character (hours & stats labels).',
      demo: <SplitFlap key={replayKey} text="8 AM - 8 PM" className="text-xl font-bold" />,
    },
    {
      num: '02',
      name: 'Typewriter',
      desc: 'Typing animation with blinking cursor.',
      demo: (
        <Typewriter
          key={replayKey}
          text="Pure Shield RO + UV + UF + Alkaline Water"
          className="text-lg text-deep"
        />
      ),
    },
    {
      num: '03',
      name: 'ScrambleDecode',
      desc: 'Random glyphs resolve into readable section tags.',
      demo: (
        <ScrambleDecode
          key={replayKey}
          text="PURE SHIELD TECHNOLOGY"
          className="text-sm font-bold text-aqua"
        />
      ),
    },
    {
      num: '04',
      name: 'MaskRise',
      desc: 'Lines rise cleanly from an overflow-hidden mask.',
      demo: (
        <MaskRise key={replayKey} as="h3" immediate className="font-heading text-3xl text-ink">
          Pure Water For Your Home
        </MaskRise>
      ),
    },
    {
      num: '05',
      name: 'GradientFlow',
      desc: 'Continuous water-themed gradient sweep across text.',
      demo: <GradientFlow className="font-heading text-4xl">Aqua V Solutions</GradientFlow>,
    },
    {
      num: '06',
      name: 'WordStagger',
      desc: 'Words fade and slide in sequentially.',
      demo: (
        <WordStagger
          key={replayKey}
          as="p"
          text="Trusted local water care led by Ram"
          className="font-heading text-2xl text-ink"
        />
      ),
    },
    {
      num: '07',
      name: 'VariableWeight',
      desc: 'Inter variable axis shifts weight smoothly on hover/scroll.',
      demo: (
        <VariableWeight className="text-3xl text-deep">
          Hover To Increase Weight
        </VariableWeight>
      ),
    },
    {
      num: '08',
      name: 'MarkerHighlight',
      desc: 'Hand-drawn sun-yellow marker swipe behind key phrase.',
      demo: (
        <p className="text-xl">
          Zero <MarkerHighlight key={replayKey}>guesswork TDS</MarkerHighlight> testing
        </p>
      ),
    },
    {
      num: '09',
      name: 'CountUp',
      desc: 'Tabular numbers count up when visible.',
      demo: (
        <p className="font-heading text-4xl text-aqua">
          <CountUp key={replayKey} end={1000} suffix="+" />
        </p>
      ),
    },
    {
      num: '10',
      name: 'RotatingWord',
      desc: 'Vertical word carousel for hero headline.',
      demo: (
        <p className="font-heading text-3xl text-ink">
          <RotatingWord words={['Pure', 'Safe', 'Healthy', 'Fresh']} className="text-aqua mr-2" />
          Water
        </p>
      ),
    },
    {
      num: '11',
      name: 'ScrollReveal',
      desc: 'Word-by-word opacity & blur reveal tied to scroll.',
      demo: (
        <ScrollReveal text="Every glass passes six stages of Pure Shield filtration for safe mineral balance." />
      ),
    },
    {
      num: '12',
      name: 'OutlineToFill',
      desc: 'Stroke-only numerals fill with aqua color on reveal.',
      demo: (
        <OutlineToFill
          key={replayKey}
          text="06 STAGES"
          className="font-heading text-4xl"
        />
      ),
    },
    {
      num: '13',
      name: 'RGBGlitch',
      desc: 'Red/cyan split glitch on hover.',
      demo: (
        <span className="inline-block px-5 py-2.5 rounded-full bg-ink text-white font-semibold">
          <RGBGlitch text="Hover RGB Glitch">Hover RGB Glitch</RGBGlitch>
        </span>
      ),
    },
    {
      num: '14',
      name: 'TextOnPath',
      desc: 'SVG textPath flowing along a curved pipe wave.',
      demo: <TextOnPath text="SEDIMENT • CARBON • RO • UV • UF • ALKALINE • " />,
    },
    {
      num: '15',
      name: 'SquiggleUnderline',
      desc: 'Animated wavy SVG underline (hover or scroll).',
      demo: (
        <span className="font-heading text-2xl">
          <SquiggleUnderline triggerOnHover>Coimbatore &amp; Pollachi</SquiggleUnderline>
        </span>
      ),
    },
    {
      num: '16',
      name: 'Extrude3D',
      desc: 'Interactive pointer-reactive 3D layered extrusion.',
      demo: (
        <Extrude3D className="font-heading text-4xl text-aqua cursor-pointer">
          Move Cursor Here
        </Extrude3D>
      ),
    },
    {
      num: '17',
      name: 'TextMask',
      desc: 'Water ripple texture clipped inside large display text.',
      demo: (
        <TextMask className="font-heading text-4xl sm:text-5xl">PURE SHIELD</TextMask>
      ),
    },
    {
      num: '18',
      name: 'StrikeReplace',
      desc: 'Old contaminant struck through and replaced by pure target.',
      demo: (
        <div className="font-heading text-2xl">
          <StrikeReplace key={replayKey} oldText="TDS 800" newText="TDS 80" />
        </div>
      ),
    },
  ]

  return (
    <section className="section-pad bg-foam">
      <SeoHead
        title="Text Effects Showcase | Aqua V Water Solutions"
        description="Internal showcase of all 18 reusable text animation components."
        path="/dev/effects"
        noindex
      />
      <div className="container-aqua">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-aqua font-semibold">
              Component Showcase · /dev/effects
            </p>
            <h1 className="font-heading text-4xl sm:text-5xl text-ink mt-1">
              All 18 Text Animation Components
            </h1>
          </div>
          <button
            type="button"
            onClick={() => setReplayKey((k) => k + 1)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-deep text-white text-sm font-semibold hover:bg-ink transition cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Replay Animations
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cards.map((card) => (
            <div key={card.num} className="card-aqua p-6 flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between">
                <span className="font-heading text-lg text-deep">
                  {card.num}. {card.name}
                </span>
                <span className="text-xs text-ink/60">{card.desc}</span>
              </div>
              <div className="p-4 rounded-2xl bg-foam border border-aqua/10 min-h-[84px] flex items-center">
                {card.demo}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
