import { publishedNews, categories, formatDate, getYouTubeEmbedUrl } from "../data/news";

export default function NewsPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <div className="mb-10">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-600">
          Notícias
        </p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">
          Histórico de notícias
        </h1>
        <p className="mt-3 max-w-2xl text-base text-slate-600">
          Consulte as notícias, campanhas e destaques publicados pela Clínica Medicyn.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
        {publishedNews.map((item) => (
          <article
            key={item.id}
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
          >
            <div className="aspect-[16/10] w-full bg-slate-100">
              {item.mediaType === 'image' && item.image ? (
                <img loading="lazy" decoding="async"
                  src={item.image}
                  alt={item.imageAlt ?? item.title}
                  className={`h-full w-full ${item.imageFit === "contain" ? "object-contain p-6" : "object-cover"}`}
                />
              ) : item.mediaType === 'youtube' && item.videoUrl ? (
                <iframe loading="lazy"
                  src={getYouTubeEmbedUrl(item.videoUrl)}
                  title={item.title}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-slate-500">
                  Sem media disponível
                </div>
              )}
            </div>

            <div className="p-6">
              <div className="mb-3 flex items-center gap-3 text-sm text-slate-500">
                <span>{formatDate(item.date)}</span>
                <span className="h-1 w-1 rounded-full bg-slate-300" />
                <span className="capitalize">{categories[item.category]}</span>
              </div>

              <h2 className="text-xl font-semibold text-slate-900">
                {item.title}
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                {item.excerpt}
              </p>

              {item.content ? (
                <p className="mt-4 text-sm leading-6 text-slate-500">
                  {item.content}
                </p>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}