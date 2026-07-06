import { Instagram, Facebook, MapPin } from 'lucide-react';

const LINKS = [
  { label: 'വിഭവങ്ങൾ', href: '#dishes' },
  { label: 'ഞങ്ങൾ', href: '#why-us' },
  { label: 'ഗാലറി', href: '#gallery' },
  { label: 'അഭിപ്രായങ്ങൾ', href: '#reviews' },
  { label: 'ബന്ധപ്പെടൂ', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="relative bg-leaf-dark border-t border-kerala-yellow/10 px-6 md:px-10 py-16">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12 items-start">
        <div>
          <p className="font-malayalam text-2xl text-cream">
            ചോറും <span className="text-kerala-yellow">മീനും</span>
          </p>
          <p className="font-body text-sm text-cream/60 mt-4 max-w-xs leading-relaxed">
            വാഴയിലയിൽ വിളമ്പുന്ന പരമ്പരാഗത കേരള മീൻ വിഭവങ്ങൾ.
          </p>
        </div>

        <ul className="font-body text-sm text-cream/70 space-y-2">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-kerala-yellow transition-colors">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="space-y-4">
          <p className="flex items-center gap-2 font-body text-sm text-cream/70">
            <MapPin size={16} className="text-kerala-yellow" />
            മറൈൻ ഡ്രൈവ്, കൊച്ചി, കേരളം
          </p>
          <div className="flex gap-4">
            <a
              href="#"
              aria-label="Instagram"
              className="w-10 h-10 rounded-full border border-cream/15 flex items-center justify-center text-cream/70 hover:text-kerala-yellow hover:border-kerala-yellow/50 transition-colors"
            >
              <Instagram size={16} />
            </a>
            <a
              href="#"
              aria-label="Facebook"
              className="w-10 h-10 rounded-full border border-cream/15 flex items-center justify-center text-cream/70 hover:text-kerala-yellow hover:border-kerala-yellow/50 transition-colors"
            >
              <Facebook size={16} />
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-cream/5 font-body text-xs text-cream/40 flex flex-col sm:flex-row justify-between gap-2">
        <span>© {new Date().getFullYear()} ചോറും മീനും. എല്ലാ അവകാശങ്ങളും നിക്ഷിപ്തം.</span>
        <span>തീയും തിരയും കൊണ്ട് ഒരുക്കിയത്.</span>
      </div>
    </footer>
  );
}
