import { useEffect, useState } from "react";

const images = {
  product: "/assets/b5d8b.png",
  home: "/assets/995bd.png",
  care: "/assets/85682.png",
};

const metrics = [
  { lead: "軽く、どこまでも。", value: "1.2", unit: "kg", note: "本体質量" },
  { lead: "部屋中を、一度に。", value: "40", unit: "min", note: "標準モードの最長運転時間" },
  {
    lead: "すみずみまで、すっきり。",
    value: "3",
    unit: "ways",
    note: "床・すき間・ハンディに対応",
  },
];

const features = [
  {
    number: "01",
    label: "LIGHTWEIGHT",
    value: "1.2",
    unit: "kg",
    title: "片手で、すいすい。",
    body: (
      <>
        軽い本体で、持ち上げる動作もスムーズ。
        <br />
        階段や高いところにも、気軽に届きます。
      </>
    ),
  },
  {
    number: "02",
    label: "JUST ENOUGH POWER",
    value: "2",
    unit: "modes",
    title: "汚れに合わせて、切り替える。",
    body: (
      <>
        日々のほこりは標準モードで。
        <br />
        しっかり掃除したい場所は強モードで。
      </>
    ),
  },
  {
    number: "03",
    label: "ONE CLEANER, MANY PLACES",
    value: "3",
    unit: "ways",
    title: "床も、ソファも、すき間も。",
    body: (
      <>
        ノズルを替えれば、ハンディクリーナーに。
        <br />
        これ一台で、お部屋をまるごと。
      </>
    ),
  },
];

const specs = [
  ["本体質量", "約1.2 kg（ヘッド・パイプ含む）"],
  ["運転時間", "標準：約40分 ／ 強：約15分"],
  ["充電時間", "約3.5時間"],
  ["集じん容量", "0.3 L"],
  ["サイズ", "幅240 × 奥行160 × 高さ1,050 mm"],
  ["付属品", "すき間ノズル、ブラシ、充電アダプター"],
];

const faqs = [
  [
    "フローリング以外でも使えますか？",
    "畳や毛足の短いカーペットにもお使いいただけます。床材の注意事項をご確認ください。",
  ],
  [
    "紙パックは必要ですか？",
    "紙パックは不要です。ダストカップにたまったごみを、直接捨てることができます。",
  ],
  [
    "フィルターは水洗いできますか？",
    "ダストカップとフィルターは水洗いできます。完全に乾燥させてから取り付けてください。",
  ],
];

function ArrowLink({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a className={`pill-button ${className}`} href="#purchase">
      <span>{children}</span>
      <span aria-hidden="true">↗</span>
    </a>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const targets = [...document.querySelectorAll<HTMLElement>(
      "main .hero-visual, main .metric, main .section-grid > div, main .section-heading, " +
      "main .feature-card, main .spec-intro, main .spec-row, main .faq-heading, " +
      "main .faq-item, main .purchase > div",
    )].filter((element) => element.getBoundingClientRect().top >= window.innerHeight);

    let observer: IntersectionObserver | undefined;
    const watchPending = () => {
      observer?.disconnect();
      // Use viewport height, not a percentage rootMargin (which is width-based).
      const inset = Math.min(Math.round(window.innerHeight * 0.45), 400);
      observer = new IntersectionObserver((entries, activeObserver) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          target.setAttribute("data-reveal", "shown");
          activeObserver.unobserve(target);
        }
      }, { rootMargin: `0px 0px -${inset}px 0px` });

      for (const target of targets) {
        if (target.dataset.reveal === "pending") observer.observe(target);
      }
    };

    targets.forEach((target) => target.setAttribute("data-reveal", "pending"));
    watchPending();
    window.addEventListener("resize", watchPending);
    return () => {
      window.removeEventListener("resize", watchPending);
      observer?.disconnect();
      targets.forEach((target) => target.removeAttribute("data-reveal"));
    };
  }, []);

  useEffect(() => {
    const closeMenu = () => setMenuOpen(false);
    window.addEventListener("hashchange", closeMenu);
    return () => window.removeEventListener("hashchange", closeMenu);
  }, []);

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="suu ホーム">
          <span className="brand-name">suu</span>
          <span className="brand-tagline">スー コードレスクリーナー</span>
        </a>
        <button
          className="menu-button"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={() => setMenuOpen((value) => !value)}
        >
          <span />
          <span />
          <span className="sr-only">メニューを開く</span>
        </button>
        <nav
          id="site-nav"
          className={`site-nav ${menuOpen ? "is-open" : ""}`}
          aria-label="メインナビゲーション"
        >
          <a href="#features" onClick={() => setMenuOpen(false)}>
            特徴
          </a>
          <a href="#care" onClick={() => setMenuOpen(false)}>
            お手入れ
          </a>
          <a href="#specifications" onClick={() => setMenuOpen(false)}>
            製品仕様
          </a>
          <ArrowLink>購入する</ArrowLink>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">LESS EFFORT. MORE LIVING.</p>
            <h1>
              お掃除を、
              <br />
              もっと軽やかに。
            </h1>
            <p className="hero-description">
              気づいたときに、すっと手に取れる。
              <br />
              軽さも、吸引力も、暮らしになじむ美しさも。
              <br />
              毎日の「きれい」が、自然につづく一台です。
            </p>
            <ArrowLink>suu を詳しく見る</ArrowLink>
            <div className="hero-model">
              <span>CORDLESS CLEANER&nbsp;&nbsp;/&nbsp;&nbsp;suu S1</span>
              <span>01 — DAILY CLEAN, SIMPLY.</span>
            </div>
          </div>
          <div className="hero-visual">
            <img src={images.product} alt="アイボリーのコードレス掃除機 suu S1" />
            <p>暮らしに、すっと。</p>
          </div>
        </section>

        <section className="metrics" aria-label="製品の主な特徴">
          {metrics.map((metric) => (
            <div className="metric" key={metric.value}>
              <p>{metric.lead}</p>
              <div>
                <strong>{metric.value}</strong>
                <span>{metric.unit}</span>
                <small>{metric.note}</small>
              </div>
            </div>
          ))}
        </section>

        <section className="story section-grid">
          <div className="story-image">
            <img src={images.home} alt="リビングに自然になじむ suu コードレスクリーナー" />
          </div>
          <div className="section-copy">
            <p className="section-index">01 / MADE FOR EVERYDAY</p>
            <h2>
              しまわなくていい。
              <br />
              だから、すぐ使える。
            </h2>
            <p>
              掃除機を取り出す、ちょっとしたひと手間。
              <br />
              そのひと手間をなくしたら、
              <br />
              お掃除はもっと気軽になるはず。
            </p>
            <p>
              部屋の景色になじむ、やさしい色とシンプルなかたち。
              <br />
              いつもの場所に置いて、気になるほこりに気づいたら、
              <br />
              さっとひと掃除。それが、suu のある暮らしです。
            </p>
            <p className="closing-line">気負わず、心地よく。毎日にちょうどいい。</p>
          </div>
        </section>

        <section id="features" className="features">
          <div className="section-heading">
            <p className="section-index">02 / SMALL DETAILS, BIG DIFFERENCE</p>
            <h2>軽さの先に、使いやすさを。</h2>
            <p>毎日のことだから。使うたびにうれしい、3つのこだわり。</p>
          </div>
          <div className="feature-grid">
            {features.map((feature) => (
              <article className="feature-card" key={feature.number}>
                <div className="card-label">
                  <span>{feature.number}</span>
                  <span>{feature.label}</span>
                </div>
                <div className="card-stat">
                  <strong>{feature.value}</strong>
                  <span>{feature.unit}</span>
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.body}</p>
              </article>
            ))}
          </div>
          <p className="fine-print">
            ※ 質量はパイプ・標準ヘッド装着時。運転時間は使用環境やモードによって異なります。
          </p>
        </section>

        <section id="care" className="care section-grid">
          <div className="section-copy">
            <p className="section-index">03 / EASY TO CARE</p>
            <h2>
              お掃除のあとも、
              <br />
              手間をかけない。
            </h2>
            <p>
              ダストカップを外して、たまったごみをぽん。
              <br />
              水洗いできるカップで、清潔に使いつづけられます。
              <br />
              毎日のお手入れも、シンプルに。
            </p>
            <p className="care-steps">
              取り外す <span>→</span> ごみを捨てる <span>→</span> カップを水洗い
            </p>
            <p className="fine-print">
              ※ 水洗い後は十分に乾燥させてください。本体は水洗いできません。
            </p>
          </div>
          <div className="care-image">
            <img src={images.care} alt="取り外して水洗いできるダストカップとパーツ" />
          </div>
        </section>

        <section id="specifications" className="specifications">
          <div className="spec-intro">
            <p className="section-index">04 / SPECIFICATIONS</p>
            <h2>
              ちょうどいい、
              <br />
              一台を。
            </h2>
            <p className="product-name">suu コードレスクリーナー S1</p>
            <p>カラー：アイボリー</p>
          </div>
          <div className="spec-grid">
            {specs.map(([label, value]) => (
              <div className="spec-row" key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
            <p className="fine-print">
              ※ 運転時間は満充電時の目安です。使用するモード・環境により異なります。
            </p>
          </div>
        </section>

        <section id="faq" className="faq">
          <div className="faq-heading">
            <p className="section-index">05 / QUESTIONS</p>
            <h2>よくあるご質問</h2>
          </div>
          <div className="faq-list">
            {faqs.map(([question, answer], index) => {
              const isOpen = openFaq === index;
              return (
                <div className={`faq-item ${isOpen ? "is-open" : ""}`} key={question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                  >
                    <span className="faq-number">Q{String(index + 1).padStart(2, "0")}</span>
                    <span>{question}</span>
                    <span className="faq-toggle" aria-hidden="true">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  <div id={`faq-answer-${index}`} className="faq-answer">
                    <p>{answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section id="purchase" className="purchase">
          <div className="purchase-copy">
            <p className="section-index">BRING A LITTLE LIGHTNESS HOME.</p>
            <h2>
              きれいな毎日を、
              <br />
              この一台から。
            </h2>
            <p className="purchase-model">suu S1&nbsp;&nbsp;/&nbsp;&nbsp;アイボリー</p>
            <div className="purchase-row">
              <p className="price">
                ¥29,800 <small>税込</small>
              </p>
              <button
                className="pill-button light"
                type="button"
                onClick={() => window.alert("こちらはコンセプト製品のデモページです。")}
              >
                <span>suu S1 を購入する</span>
                <span aria-hidden="true">↗</span>
              </button>
            </div>
            <p className="purchase-note">あなたの部屋に、心地よい新習慣を。</p>
          </div>
          <div className="purchase-image">
            <img src={images.product} alt="" />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-brand">
          <span className="brand-name">suu</span>
          <span>暮らしに、すっと。</span>
        </div>
        <nav aria-label="フッターナビゲーション">
          <a href="#features">製品について</a>
          <a href="#faq">よくあるご質問</a>
          <a href="mailto:hello@example.com">お問い合わせ</a>
        </nav>
        <p>
          本ページは架空の製品を紹介するコンセプトデザインです。記載の仕様・価格はサンプルです。
        </p>
        <p>© 2026 suu</p>
      </footer>
    </div>
  );
}
