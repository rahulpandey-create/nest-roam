
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowRight, CalendarDays, ChevronRight, Clock3, UserRound,
} from "lucide-react";
import { API } from "../../admin/adminApi";
import "./blogs.css";

const formatDate = (value) => {
  if (!value) return "Recently published";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Recently published"
    : new Intl.DateTimeFormat("en-IN", {
        day: "numeric", month: "long", year: "numeric",
      }).format(date);
};

const imageUrl = (path) =>
  !path ? "/og-image.webp" : path.startsWith("http") ? path : `${API}${path}`;

export default function BlogArticle() {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");

    fetch(`${API}/api/blogs/${encodeURIComponent(slug)}`)
      .then(async (response) => {
        const result = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(result.message || "This article could not be found.");
        return result.blog;
      })
      .then((item) => {
        if (!active) return;
        setBlog(item);
        fetch(`${API}/api/blogs?limit=4&category=${encodeURIComponent(item.category || "")}`)
          .then((response) => response.json().catch(() => ({})))
          .then((result) => {
            if (active) {
              setRelated(
                (result.blogs || [])
                  .filter((entry) => entry.slug !== item.slug)
                  .slice(0, 3)
              );
            }
          })
          .catch(() => { if (active) setRelated([]); });
      })
      .catch((err) => { if (active) setError(err.message); })
      .finally(() => { if (active) setLoading(false); });

    return () => { active = false; };
  }, [slug]);

  if (loading) {
    return (
      <main className="blog-article-page">
        <div className="blog-article-loading">
          <div className="blog-loading-line" />
          <div className="blog-loading-line short" />
          <div className="blog-loading-image" />
        </div>
      </main>
    );
  }

  if (error || !blog) {
    return (
      <main className="blog-article-page">
        <div className="blog-article-error">
          <p className="blog-section-kicker">Article unavailable</p>
          <h1>We couldn't find that travel story.</h1>
          <p>{error || "The article may have been unpublished or removed."}</p>
          <Link to="/blogs" className="blog-primary-link">
            Back to all articles <ArrowRight size={16} />
          </Link>
        </div>
      </main>
    );
  }

  const heroImage = imageUrl(blog.featured_image);

  return (
    <main className="blog-article-page">
      <section className="blog-article-hero">
        <div className="blog-article-hero-inner">
          <div className="blog-breadcrumb blog-breadcrumb-light" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} />
            <Link to="/blogs">Travel Blog</Link>
            <ChevronRight size={14} />
            <span aria-current="page">{blog.title}</span>
          </div>

          <p className="blog-eyebrow">{blog.category || "Travel Guides"}</p>
          <h1>{blog.title}</h1>

          {blog.excerpt && (
            <p className="blog-article-excerpt">{blog.excerpt}</p>
          )}

          <div className="blog-article-meta">
            <span>
              <CalendarDays size={15} />
              {formatDate(blog.published_at || blog.created_at)}
            </span>
            <span>
              <Clock3 size={15} />
              {blog.read_time || 1} min read
            </span>
            <span>
              <UserRound size={15} />
              By {blog.author_name || "Nestroam Holidays Pvt Ltd"}
            </span>
          </div>
        </div>
      </section>

      <div className="blog-article-layout">
        <article className="blog-article-main">
          <img
            src={heroImage}
            alt={blog.featured_image_alt || blog.title}
            className="blog-article-featured-image"
            fetchPriority="high"
          />

          <div
            className="blog-article-body"
            dangerouslySetInnerHTML={{ __html: blog.content || "" }}
          />

          {Array.isArray(blog.tags) && blog.tags.length > 0 && (
            <div className="blog-article-tags">
              <strong>Explore topics</strong>
              {blog.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          )}

          <div className="blog-article-bottom-nav">
            <Link to="/blogs">← Back to all articles</Link>
            <Link to="/tour-packages">
              Explore tour packages <ArrowRight size={15} />
            </Link>
          </div>
        </article>

        <aside className="blog-article-sidebar">
          <section className="blog-sidebar-cta">
            <p className="blog-sidebar-kicker">Nestroam Holidays Pvt Ltd</p>
            <h2>Make your next mountain trip happen.</h2>
            <p>
              Discover thoughtfully planned journeys, local experiences and
              flexible itineraries.
            </p>
            <Link to="/tour-packages">
              Explore packages <ArrowRight size={16} />
            </Link>
          </section>

          <section className="blog-featured-stories">
            <div className="blog-sidebar-heading">
              <h2>Featured stories</h2>
              <Link to="/blogs">View all</Link>
            </div>

            {related.length > 0 ? (
              <div className="blog-featured-list">
                {related.map((item) => (
                  <Link
                    key={item.id}
                    to={`/blogs/${item.slug}`}
                    className="blog-featured-item"
                  >
                    <img
                      src={imageUrl(item.featured_image)}
                      alt={item.featured_image_alt || item.title}
                      loading="lazy"
                    />
                    <span>
                      <small>{item.category || "Travel Guides"}</small>
                      <strong>{item.title}</strong>
                      <small className="blog-featured-read">
                        <Clock3 size={12} /> {item.read_time || 1} min read
                      </small>
                    </span>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="blog-sidebar-empty">More travel stories coming soon.</p>
            )}
          </section>
        </aside>
      </div>

      <section className="blog-article-cta">
        <p className="inline-flex items-center justify-center  bg-[#8fc31f] text-[#1a2a4c] text-[14px] font-semibold px-8 py-2 rounded-full mb-4 md:mb-6" style={{ color: '#1a2a4c' }}> Keep exploring</p>
        <h2 className="mt-4">Your next Himalayan story is waiting.</h2>
        <p>Browse more travel inspiration or start planning your journey.</p>
        <div>
          <Link to="/blogs" className="blog-cta-secondary">More articles</Link>
          <Link to="/tour-packages" className="blog-cta-primary">
            Plan your trip <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}
