import config from '../config'
import Reveal from './Reveal'

export default function CouplePhoto() {
  const { couplePhoto } = config

  return (
    <section className="relative overflow-hidden bg-cream px-6 py-24 sm:py-32">
      <Reveal className="mx-auto max-w-lg text-center">
        <p className="label-caps text-xs text-gold-ink">{couplePhoto.title}</p>
        <div className="gold-rule mx-auto my-5 w-10" />
        <div className="rounded-xl border border-gold-light/60 bg-white/50 p-2 shadow-pearl">
          <img
            src={couplePhoto.src}
            alt="Mohamed and Jasmine"
            className="h-auto w-full rounded-lg object-cover"
          />
        </div>
      </Reveal>
    </section>
  )
}
