import type { InferGetStaticPropsType } from "next";
import Head from "next/head";
import { useEffect } from "react";
import { Photo } from "@/components/Photo";
import { locations, questions, rooms, site } from "@/lib/content";

/** Ship plain HTML with no React in the browser. */
export const config: { maxDuration?: number; unstable_runtimeJS: boolean } = { unstable_runtimeJS: false };

const isDev = process.env.NODE_ENV === "development";

export async function getStaticProps() {
  const { clientScript } = await import("@/lib/inline");
  return { props: { clientScript } };
}

/** Goes to the chosen hotel, or to the list of hotels if none is chosen yet. The label follows (see client.js). */
const Go = () => (
  <button className="button" type="submit" form="book" data-go>
    See locations
  </button>
);

const maps = (query: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

export default function Page({ clientScript }: InferGetStaticPropsType<typeof getStaticProps>) {
  // `next dev` always loads React, so there the script has to wait until React has checked the page.
  // In production React never loads: this effect doesn't run and the inline script below does the work.
  useEffect(() => {
    if (isDev) new Function(clientScript)();
  }, [clientScript]);

  const title = `Azzurro Hotels Sydney: pod beds from $${site.fromPrice} a night, four locations`;
  const description =
    "Curtained pod beds and private rooms at four hotels in Sydney: Darling Harbour, Central Sydney, Potts Point and Paddington.";

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="description" content={description} />
        <meta name="theme-color" content="#f6f8f9" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={`${process.env.NEXT_PUBLIC_SITE_URL ?? ""}/share.jpg`} />
      </Head>

      <header className="top">
        <span className="logo">
          Azzurro<i>.</i>
        </span>
        <nav aria-label="Page">
          <a href="#locations">Locations</a>
          <a href="#rooms">Rooms</a>
          <a href="#dinner">Dinner</a>
          <a href="#questions">Questions</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="view">
            <Photo name="pods-tall" wide="pods-wide" alt="Pod room with curtained beds and white linen" sizes="100vw" first />
            <div className="hero-copy">
              <h1>Your own pod in the heart of Sydney.</h1>
              <p>Four hotels, rated {site.rating} on Google. Pod beds from ${site.fromPrice} a night.</p>
            </div>
          </div>

          <form id="book" className="book" action={site.locationsUrl} method="get">
            {/* No name, so it isn't sent: it only decides which hotel's page opens */}
            <label className="where">
              Location
              <select id="where" defaultValue="">
                <option value="">All four hotels</option>
                {locations.map((l) => (
                  <option key={l.id} value={l.bookingUrl} data-id={l.id}>
                    {l.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Check-in
              <input id="checkIn" name="checkIn" type="date" required />
            </label>
            <label>
              Check-out
              <input id="checkOut" name="checkOut" type="date" required />
            </label>
            <label>
              Guests
              <select id="guests" name="guests" defaultValue="1">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? "guest" : "guests"}
                  </option>
                ))}
              </select>
            </label>
            <button className="button" type="submit" data-go>
              See locations
            </button>
            <p>All prices include GST. Dinner is included at our three pod hotels.</p>
          </form>
        </section>

        <section className="intro">
          <p className="statement">
            Three pod hotels with dinner every night. <span>One restored 1936 pub with rooms for two.</span>
          </p>
          <dl>
            <div>
              <dt>a night, pods from</dt>
              <dd>${site.fromPrice}</dd>
            </div>
            <div>
              <dt>Azzurro on Google</dt>
              <dd>{site.rating}</dd>
            </div>
            <div>
              <dt>Sydney locations</dt>
              <dd>4</dd>
            </div>
          </dl>
        </section>

        <section id="locations" className="locations">
          <h2>Four places to stay</h2>
          <ul>
            {locations.map((l) => (
              <li key={l.id}>
                <div className="photo">
                  <Photo name={l.id} alt={l.alt} sizes="(min-width: 1240px) 580px, (min-width: 800px) 46vw, 92vw" />
                </div>
                <div className="caption">
                  <h3>{l.name}</h3>
                  <span>
                    {l.rating} ({l.reviews} reviews)
                  </span>
                </div>
                <p>{l.text}</p>
                <dl>
                  <div>
                    <dt>Rooms</dt>
                    <dd>{l.kind}</dd>
                  </div>
                  <div>
                    <dt>Dinner</dt>
                    <dd>{l.dinner ? "Included every night" : "Not included"}</dd>
                  </div>
                  <div>
                    <dt>On foot</dt>
                    <dd>{l.walks.join(", ")}</dd>
                  </div>
                </dl>
                <div className="act">
                  <button className="button" type="submit" form="book" formAction={l.bookingUrl} aria-label={`See prices at ${l.name}`}>
                    See prices
                  </button>
                  <a href={maps(`${l.address} NSW`)} target="_blank" rel="noopener">
                    {l.address}
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="rooms" className="rooms">
          <h2>Find your kind of room</h2>
          <ul>
            {rooms.map((r) => (
              <li key={r.name}>
                <div className="photo">
                  <Photo name={r.photo} alt="" sizes="(min-width: 800px) 280px, 64vw" />
                </div>
                <h3>{r.name}</h3>
                <p>{r.text}</p>
                <p className="review">{r.where}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="dinner" className="dinner">
          <div className="photo">
            <Photo name="pasta" alt="Tray of baked pasta with tomato sauce, cheese and herbs" sizes="(min-width: 800px) 75vw, 100vw" />
          </div>
          <div className="panel">
            <h2>Dinner, every night</h2>
            <p>Included with every stay at Darling Harbour, Central Sydney and Potts Point. Just tell reception by 4pm.</p>
            <p className="review">&ldquo;Their chef makes great pasta!&rdquo; Nicole DelaPunta, Google review, Darling Harbour</p>
          </div>
        </section>

        <section id="questions" className="questions">
          <div className="lead">
            <h2>Before you book</h2>
            <form action={site.whatsapp} method="get" target="_blank" rel="noopener">
              <label htmlFor="own">Ask us anything else. A person replies on WhatsApp, day or night.</label>
              <div>
                <input id="own" name="text" type="text" required maxLength={300} autoComplete="off" enterKeyHint="send" />
                <button type="submit">Send</button>
              </div>
            </form>
          </div>
          <div className="list">
            {questions.map((q, i) => (
              <details key={q.ask} name="questions" open={i === 0}>
                <summary>{q.ask}</summary>
                <p>{q.answer}</p>
                {q.review && <p className="review">{q.review}</p>}
              </details>
            ))}
          </div>
        </section>

        <section id="closing" className="closing">
          <blockquote>
            &ldquo;First time trying this hostel as a backpacker, and I must say the place is so good for its price.&rdquo;
          </blockquote>
          <p>Myz Lariosa, Google review, Darling Harbour</p>
          <Go />
          <p>
            <a href="#book" data-trip>
              Choose your dates
            </a>
          </p>
        </section>
      </main>

      <footer>
        <span className="logo">
          Azzurro<i>.</i>
        </span>
        <p>
          Pod hotel bookings are non-refundable. Guests must be 18 or older with photo ID. Terms:{" "}
          <a href={site.termsUrl}>pod hotels</a>, <a href={site.olympicTermsUrl}>Olympic Hotel</a>
        </p>
        <address>
          <a href={`tel:${site.phone.replace(/ /g, "")}`}>{site.phone}</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.privacyUrl}>Privacy</a>
        </address>
      </footer>

      <div id="bar" className="bar">
        <p>
          Pod beds from ${site.fromPrice}
          <a href="#book" data-trip>
            Choose your dates
          </a>
        </p>
        <Go />
      </div>

      {!isDev && <script dangerouslySetInnerHTML={{ __html: clientScript }} />}
    </>
  );
}
