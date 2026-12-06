const sections = [
  { title: "فوتبال", english: "FOOTBALL", description: "مسابقات، نقل‌وانتقالات، مصدومیت‌ها و حواشی فوتبال", symbol: "⚽" },
  { title: "سینما", english: "CINEMA", description: "فیلم، سریال، بازیگران و تازه‌های صنعت سرگرمی", symbol: "🎬" },
  { title: "گیم", english: "GAMING", description: "بازی‌های ویدیویی، معرفی‌ها و به‌روزرسانی‌ها", symbol: "🎮" }
];
export default function Home() {
  return <main className="site-shell">
    <header className="topbar"><a className="brand" href="/">نبض<span>خبر</span><i>●</i></a><nav><a href="/football">فوتبال</a><a href="/cinema">سینما</a><a href="/gaming">گیم</a></nav><span className="live"><b /> نسخه آزمایشی</span></header>
    <section className="hero"><div className="eyebrow">رسانه مستقل خبری</div><h1>خبرها را با <em>نبض</em> دنبال کن.</h1><p>رویدادهای مهم دنیای فوتبال، سینما و بازی؛ با منبع مشخص و وضعیت شفاف خبر.</p><a className="hero-link" href="#categories">مشاهده دسته‌بندی‌ها <span>←</span></a><div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" /></section>
    <section className="notice"><span>●</span><p>این نسخه نمایشی است؛ هنوز خبر زنده‌ای از منابع خارجی دریافت یا منتشر نمی‌شود.</p></section>
    <section className="section-head" id="categories"><div><small>EXPLORE THE NEWS</small><h2>دسته‌بندی‌های خبری</h2></div><span>۰۳ بخش اصلی</span></section>
    <section className="category-grid">{sections.map((item) => <a className="category-card" href={`/${item.english.toLowerCase()}`} key={item.english}><span className="category-symbol">{item.symbol}</span><small>{item.english}</small><h3>{item.title}</h3><p>{item.description}</p><span className="card-arrow">←</span></a>)}</section>
    <section className="trust"><div><small>EDITORIAL STANDARD</small><h2>خبر دقیق، منبع روشن.</h2><p>هر خبر در نبض خبر باید منبع، زمان انتشار و برچسب وضعیت داشته باشد. خبر تأییدنشده به‌عنوان خبر رسمی نمایش داده نمی‌شود.</p></div><div className="status-list"><span><b className="green" /> رسمی</span><span><b className="amber" /> غیررسمی</span><span><b className="gray" /> تأییدنشده</span><span><b className="red" /> تکذیب‌شده</span></div></section>
    <footer><a className="brand" href="/">نبض<span>خبر</span><i>●</i></a><p>اخبار مثل نبض میتپد</p><small>© نبض خبر — نسخه اولیه</small></footer>
  </main>;
}
