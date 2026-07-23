function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M16.5 5.5c1.2 1.4 2.9 2.3 4.8 2.4V11c-1.7 0-3.3-.5-4.7-1.4v5.8c0 3.5-2.8 6.3-6.3 6.3S4 18.9 4 15.4s2.8-6.3 6.3-6.3c.3 0 .7 0 1 .1v3.2c-.3-.1-.7-.2-1-.2-1.7 0-3.1 1.4-3.1 3.1s1.4 3.1 3.1 3.1 3.1-1.4 3.1-3.1V2h3.1c.1 1.2.6 2.3 1.4 3.5z" />
    </svg>
  );
}

function PinterestIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M12 2C6.5 2 2 6.5 2 12c0 4.1 2.5 7.6 6 9.2-.1-.8-.1-2.1 0-3.1.1-.7.7-2.9.7-2.9s-.2-.4-.2-1c0-.9.5-1.6 1.2-1.6.6 0 .8.4.8 1 0 .6-.4 1.5-.6 2.3-.2.7.4 1.2 1 1.2 1.2 0 2.1-1.3 2.1-3.1 0-1.6-1.2-2.8-2.9-2.8-2 0-3.1 1.5-3.1 3 0 .6.2 1.2.5 1.5.1.1.1.1 0 .3l-.2.8c0 .1-.1.2-.3.1-1.1-.5-1.8-2.1-1.8-3.4 0-2.8 2-5.3 5.5-5.3 2.9 0 5.1 2.1 5.1 4.8 0 2.9-1.8 5.2-4.4 5.2-.9 0-1.7-.5-2-.9 0 0-.5 1.9-.6 2.3-.2.7-.6 1.4-1 2 .9.3 1.8.4 2.8.4 5.5 0 10-4.5 10-10S17.5 2 12 2z" />
    </svg>
  );
}

const footerLinks = {
  Shop: ["전체 상품", "미니 화분", "케어 키트", "선물 세트"],
  Support: ["배송 안내", "교환/반품", "FAQ", "문의하기"],
  Brand: ["브랜드 스토리", "지속 가능성", "채용", "제휴 문의"],
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-cream/90 pt-14 pb-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 pb-10 border-b border-cream/10">
          <div className="lg:col-span-2">
            <p className="font-display text-2xl font-semibold text-cream">
              Sprout <span className="text-sage">&</span> Cozy
            </p>
            <p className="mt-3 text-sm text-cream/60 leading-relaxed max-w-xs">
              작은 식물 하나가 만드는 따뜻한 일상. 당신의 공간에 자연을
              더해드릴게요.
            </p>
            <div className="flex gap-3 mt-5">
              {[
                { label: "Instagram", Icon: InstagramIcon },
                { label: "TikTok", Icon: TikTokIcon },
                { label: "Pinterest", Icon: PinterestIcon },
              ].map(({ label, Icon }) => (
                <a
                  key={label}
                  href="#"
                  className="flex items-center justify-center w-10 h-10 rounded-full bg-cream/10 text-cream/80 hover:bg-sage hover:text-white transition-colors"
                  aria-label={label}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-display font-semibold text-cream text-sm mb-4">
                {title}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-cream/55 hover:text-sage transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-xs text-cream/40">
          <p>© {year} Sprout & Cozy. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-cream/70 transition-colors">
              개인정보처리방침
            </a>
            <a href="#" className="hover:text-cream/70 transition-colors">
              이용약관
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
