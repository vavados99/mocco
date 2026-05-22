import Image from 'next/image';

export function ManifestoStrip() {
  return (
    <section
      id="about-mocco"
      className="manifesto-strip"
      aria-label="Маніфест Mocco"
    >
      <div className="manifesto-inner">
        <article className="manifesto-card">
          <figure className="manifesto-photo-plate">
            <div className="manifesto-photo-frame">
              <Image
                src="/images/manifesto-rooftop.jpg"
                alt="Вечірня вітрина Mocco у партнерській кав'ярні Харкова на тлі панорами міста"
                fill
                sizes="(min-width:1024px) 880px, 100vw"
                className="manifesto-photo-img"
              />
            </div>
            <figcaption className="manifesto-photo-caption">
              ВІТРИНА ПАРТНЕРА · ХАРКІВ · РАНКОВА ЗМІНА
            </figcaption>
          </figure>

          <div className="manifesto-copy">
            <span className="manifesto-eyebrow">
              <span aria-hidden="true">✦</span>
              МАНІФЕСТ MOCCO
            </span>

            <h2 className="manifesto-title">
              Справжній десерт не треба пояснювати.
            </h2>

            <p className="manifesto-accent">
              Його хочеться спробувати ще раз.
            </p>

            <p className="manifesto-body">
              Ми робимо десерти з простих речей, які неможливо підробити:
              тягучої карамелі, ніжного крему, хрусткого горіха й тіста,
              що має свій характер. Щоб у кав&apos;ярні був не просто
              солодкий додаток, а теплий момент, за яким гість повертається.
            </p>

            <span className="manifesto-signature">
              — Mocco Desserts, Харків
            </span>
          </div>
        </article>
      </div>
    </section>
  );
}
