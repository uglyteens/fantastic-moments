import { readMoments } from "../lib/moments.js";

function formatDate(value) {
  const [year, month, day] = value.split("-");
  return `${year} 年 ${month.padStart(2, "0")} 月 ${day.padStart(2, "0")} 日`;
}

export default function Home() {
  const moments = readMoments({ basePath: process.env.PAGES_BASE_PATH });

  return (
    <main>
      <header className="intro">
        <h1>Fantastic Moments</h1>
        <p>那些值得留下的瞬间，共 {moments.length} 则。</p>
      </header>

      <ol className="timeline">
        {moments.map((moment, index) => (
          <li key={moment.images[0].src} className="timelineItem">
            <time dateTime={moment.date}>{formatDate(moment.date)}</time>
            <span className="marker" aria-hidden="true" />
            <article>
              <h2>{moment.title}</h2>
              {moment.description && <p className="description">{moment.description}</p>}
              <div className="photos">
                {moment.images.map((image) => (
                  <img
                    key={image.src}
                    src={image.src}
                    alt={image.alt || moment.title}
                    loading={index === 0 ? "eager" : "lazy"}
                  />
                ))}
              </div>
              {moment.tags.length > 0 && (
                <p className="tags" aria-label="标签">
                  {moment.tags.join(" / ")}
                </p>
              )}
            </article>
          </li>
        ))}
      </ol>
    </main>
  );
}
