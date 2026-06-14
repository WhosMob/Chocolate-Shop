import { FaInstagram, FaTelegramPlane, FaPhone } from 'react-icons/fa';

export default function AboutUs() {
  return (
    <div>
      {/* Who We Are */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white/50 dark:bg-cocoa-800/30 transition-colors duration-300">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-blush-400 dark:text-blush-300 text-xs sm:text-sm font-medium tracking-[0.2em] uppercase">
            Who We Are
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-cocoa-800 dark:text-cream-50 mt-3 mb-6">
            Simple Ingredients, Bold Flavors
          </h2>
          <p className="text-cocoa-400 dark:text-cocoa-300 text-base sm:text-lg leading-relaxed mb-6 max-w-2xl mx-auto">
            We work directly with cacao farmers to source single-origin beans.
            Each batch is roasted and tempered in-house to bring out depth and character.
          </p>
          <p className="text-cocoa-400 dark:text-cocoa-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
            No shortcuts. No fillers. Just chocolate done right.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10 sm:mb-16">
            <span className="text-blush-400 dark:text-blush-300 text-xs sm:text-sm font-medium tracking-[0.2em] uppercase">
              Journey
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-cocoa-800 dark:text-cream-50 mt-3 mb-3 sm:mb-4">
              Our Story
            </h2>
          </div>

          <div className="max-w-2xl mx-auto text-center">
            <p className="text-cocoa-400 dark:text-cocoa-300 text-base sm:text-lg leading-relaxed">
              It started in a small kitchen with a simple idea — chocolate should taste
              like something real. From our first batch of hand-dipped truffles to the
              full collection we craft today, the approach hasn&apos;t changed. We source
              the best beans, take our time, and make every piece by hand.
            </p>
          </div>
        </div>
      </section>

      {/* Get in Touch */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white/50 dark:bg-cocoa-800/30 transition-colors duration-300">
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-blush-400 dark:text-blush-300 text-xs sm:text-sm font-medium tracking-[0.2em] uppercase">
            Get in Touch
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-cocoa-800 dark:text-cream-50 mt-3 mb-4">
            Let&apos;s Connect
          </h2>
          <p className="text-cocoa-400 dark:text-cocoa-300 text-sm sm:text-base mb-10 max-w-md mx-auto">
            Questions, wholesale inquiries, or just want to say hi — we&apos;d love to hear from you.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <a
              href="tel:+123456789"
              className="flex items-center gap-2.5 px-6 py-3 min-h-[44px] bg-white dark:bg-cocoa-800 rounded-full shadow-sm hover:shadow-md dark:shadow-cocoa-950/30 transition-all duration-300 text-cocoa-700 dark:text-cream-100 text-sm font-medium"
            >
              <FaPhone className="text-blush-400 dark:text-blush-300 text-sm" />
              +123 456 789
            </a>
            <a
              href="https://instagram.com/yourpage"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 px-6 py-3 min-h-[44px] bg-white dark:bg-cocoa-800 rounded-full shadow-sm hover:shadow-md dark:shadow-cocoa-950/30 transition-all duration-300 text-cocoa-700 dark:text-cream-100 text-sm font-medium"
            >
              <FaInstagram className="text-blush-400 dark:text-blush-300 text-sm" />
              Instagram
            </a>
            <a
              href="https://t.me/yourpage"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 px-6 py-3 min-h-[44px] bg-white dark:bg-cocoa-800 rounded-full shadow-sm hover:shadow-md dark:shadow-cocoa-950/30 transition-all duration-300 text-cocoa-700 dark:text-cream-100 text-sm font-medium"
            >
              <FaTelegramPlane className="text-blush-400 dark:text-blush-300 text-sm" />
              Telegram
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
