
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft, ArrowRight, BookOpen, CalendarDays, ChevronRight,
  Clock3, Search, X,
} from "lucide-react";
import { API } from "../../admin/adminApi";
import "./blogs.css";

const formatDate = (value) => {
  if (!value) return "Recently published";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Recently published"
    : new Intl.DateTimeFormat("en-IN", {
        day: "numeric", month: "short", year: "numeric",
      }).format(date);
};

const imageUrl = (path) =>
  !path ? "/og-image.webp" : path.startsWith("http") ? path : `${API}${path}`;

function getPageNumbers(current, total) {
  if (total <= 5) return Array.from({ length: total }, (_, index) => index + 1);
  const start = Math.max(1, Math.min(current - 2, total - 4));
  return Array.from({ length: 5 }, (_, index) => start + index);
}

export default function BlogIndex() {
  const [blogs, setBlogs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState("");
  const [query, setQuery] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ total: 0, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    const params = new URLSearchParams({ page: String(page), limit: "9" });
    if (category) params.set("category", category);
    if (search) params.set("q", search);

    setLoading(true);
    fetch(`${API}/api/blogs?${params.toString()}`)
      .then(async (response) => {
        const result = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(result.message || "Unable to load travel articles.");
        return result;
      })
      .then((result) => {
        if (!active) return;
        setBlogs(result.blogs || []);
        setCategories(result.categories || []);
        setPagination(result.pagination || { total: 0, totalPages: 1 });
        setError("");
      })
      .catch((err) => { if (active) setError(err.message); })
      .finally(() => { if (active) setLoading(false); });

    return () => { active = false; };
  }, [page, category, search]);

  function submitSearch(event) {
    event.preventDefault();
    setPage(1);
    setSearch(query.trim());
  }

  function changePage(nextPage) {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const totalPages = Math.max(1, pagination.totalPages || 1);
  const pageNumbers = getPageNumbers(page, totalPages);

  return (
    <main className="blog-index-page">
      <section className="blog-index-hero">
        <div className="blog-index-hero-overlay" />
        <div className="blog-index-hero-inner">
          <div className="blog-breadcrumb blog-breadcrumb-light" aria-label="Breadcrumb">
            <Link to="/">Home</Link><ChevronRight size={14} />
            <span aria-current="page">Travel Blog</span>
          </div>
          <p className="blog-eyebrow">Nestroam Journal</p>
          <h1>Stories, guides &amp; mountain inspiration</h1>
          <p>
            Explore the Himalayas through practical travel guides, destination stories,
            itineraries and ideas for your next escape.
          </p>
          
        </div>
      </section>

      <section className="blog-index-content">
        <div className="blog-section-heading">
          <div>
            <p className="inline-flex items-center justify-center bg-[#8fc31f] text-[#1d2d50] text-[14px] font-semibold px-8 py-2 rounded-full mb-4 md:mb-6">Explore our stories</p>
            <h2>Latest articles &amp; travel guides</h2>
            <p>Fresh ideas and useful information to help you plan a better trip.</p>
          </div>
          <form onSubmit={submitSearch} className="blog-search-form" role="search">
            <Search size={19} aria-hidden="true" />
            <label className="sr-only" htmlFor="blog-search">Search articles</label>
            <input
              id="blog-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search articles..."
            />
            {query && (
              <button
                type="button"
                className="blog-search-clear"
                aria-label="Clear search"
                onClick={() => { setQuery(""); setSearch(""); setPage(1); }}
              >
                <X size={16} />
              </button>
            )}
            <button type="submit" className="blog-search-submit">Search</button>
          </form>
        </div>

        {categories.length > 0 && (
          <div className="blog-category-row" aria-label="Filter articles by category">
            <button
              type="button"
              onClick={() => { setCategory(""); setPage(1); }}
              className={`blog-category-pill ${!category ? "is-active" : ""}`}
              aria-pressed={!category}
            >
              All articles
            </button>
            {categories.map((item) => (
              <button
                type="button"
                key={item}
                onClick={() => { setCategory(item); setPage(1); }}
                className={`blog-category-pill ${category === item ? "is-active" : ""}`}
                aria-pressed={category === item}
              >
                {item}
              </button>
            ))}
          </div>
        )}

        {search && (
          <div className="blog-results-note">
            <span>Results for <strong>“{search}”</strong></span>
            <button type="button" onClick={() => { setQuery(""); setSearch(""); setPage(1); }}>Clear search</button>
          </div>
        )}

        {error && <p role="alert" className="blog-error">{error}</p>}

        {loading ? (
          <div className="blog-card-grid" aria-label="Loading articles">
            {Array.from({ length: 6 }, (_, index) => <div key={index} className="blog-card-skeleton" />)}
          </div>
        ) : blogs.length === 0 ? (
          <div className="blog-empty-state">
            <BookOpen size={38} />
            <h3>No articles found</h3>
            <p>Try a different search or category. New travel stories will appear here.</p>
            {(search || category) && (
              <button
                type="button"
                onClick={() => { setQuery(""); setSearch(""); setCategory(""); setPage(1); }}
              >
                View all articles
              </button>
            )}
          </div>
        ) : (
          <>
            <div className="blog-grid-meta">
              <span>{pagination.total || blogs.length} articles</span>
              <span>Page {page} of {totalPages}</span>
            </div>
            <div className="blog-card-grid">
              {blogs.map((blog) => (
                <article key={blog.id} className="blog-card">
                  <Link to={`/blogs/${blog.slug}`} className="blog-card-image">
                    <img
                      src={imageUrl(blog.featured_image)}
                      alt={blog.featured_image_alt || blog.title}
                      loading="lazy"
                    />
                    <span className="blog-card-category">{blog.category || "Travel Guides"}</span>
                  </Link>
                  <div className="blog-card-content">
                    <div className="blog-card-meta">
                      <span><CalendarDays size={14} />{formatDate(blog.published_at || blog.created_at)}</span>
                      <span><Clock3 size={14} />{blog.read_time || 1} min read</span>
                    </div>
                    <h3><Link to={`/blogs/${blog.slug}`}>{blog.title}</Link></h3>
                    <p>{blog.excerpt || "Explore this story from Nestroam Holidays Pvt Ltd."}</p>
                    <Link to={`/blogs/${blog.slug}`} className="blog-read-link">
                      Read article <ArrowRight size={16} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            {totalPages > 1 && (
              <nav className="blog-pagination" aria-label="Blog pagination">
                <button
                  type="button"
                  className="blog-page-arrow"
                  disabled={page <= 1}
                  onClick={() => changePage(page - 1)}
                >
                  <ArrowLeft size={16} /><span>Previous</span>
                </button>

                {pageNumbers[0] > 1 && (
                  <>
                    <button type="button" className="blog-page-number" onClick={() => changePage(1)}>1</button>
                    {pageNumbers[0] > 2 && <span className="blog-page-ellipsis">…</span>}
                  </>
                )}

                {pageNumbers.map((number) => (
                  <button
                    type="button"
                    key={number}
                    className={`blog-page-number ${page === number ? "is-current" : ""}`}
                    onClick={() => changePage(number)}
                    aria-label={`Page ${number}`}
                    aria-current={page === number ? "page" : undefined}
                  >
                    {number}
                  </button>
                ))}

                {pageNumbers[pageNumbers.length - 1] < totalPages && (
                  <>
                    {pageNumbers[pageNumbers.length - 1] < totalPages - 1 && (
                      <span className="blog-page-ellipsis">…</span>
                    )}
                    <button type="button" className="blog-page-number" onClick={() => changePage(totalPages)}>
                      {totalPages}
                    </button>
                  </>
                )}

                <button
                  type="button"
                  className="blog-page-arrow"
                  disabled={page >= totalPages}
                  onClick={() => changePage(page + 1)}
                >
                  <span>Next</span><ArrowRight size={16} />
                </button>
              </nav>
            )}
          </>
        )}
      </section>

      <section className="blog-index-cta">
        <div>
          <p className="blog-section-kicker">Your next story starts here</p>
          <h2>Ready to explore the Himalayas?</h2>
          <p>Find a trip that fits your pace, interests and travel dates.</p>
        </div>
        <Link to="/tour-packages">Explore tour packages <ArrowRight size={17} /></Link>
      </section>
    </main>
  );
}
