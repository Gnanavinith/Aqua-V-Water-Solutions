import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { SeoHead } from '../components/common/SeoHead'
import { RGBGlitch } from '../components/text'

export default function NotFoundPage() {
  return (
    <section className="section-pad bg-ink text-white min-h-[70vh] flex items-center">
      <SeoHead
        title="404 Page Not Found | Aqua V Water Solutions"
        description="The requested page could not be found."
        path="/404"
        noindex
      />
      <div className="container-aqua text-center">
        <p className="font-heading text-7xl sm:text-9xl text-mint">
          <RGBGlitch text="404">404</RGBGlitch>
        </p>
        <h1 className="font-heading text-3xl sm:text-5xl mt-4">Page Not Found</h1>
        <p className="mt-3 text-white/75 max-w-md mx-auto">
          The page you looked for seems to have flowed downstream. Return home to explore Aqua V
          Water Solutions.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-aqua text-white font-semibold hover:bg-mint hover:text-ink transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
      </div>
    </section>
  )
}
