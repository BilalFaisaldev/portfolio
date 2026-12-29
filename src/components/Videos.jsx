import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Play, Film, Clock, Search, ArrowRight, Sparkles } from 'lucide-react';
import { videos, videoCategories } from '../data/videoData';
import VideoModal from './VideoModal';

export default function Videos({ limit = null }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeVideo, setActiveVideo] = useState(null);

  const filteredVideos = useMemo(() => {
    const list = videos.filter((v) => {
      const matchesCategory =
        activeCategory === 'All' || v.category === activeCategory;
      const matchesSearch =
        v.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        v.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        v.tech.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
    return limit ? list.slice(0, limit) : list;
  }, [activeCategory, searchTerm, limit]);

  return (
    <section id="videos" className={limit ? '' : 'pro-page-section'}>
      <div className="pro-section-eyebrow">
        <Film size={14} />
        <span>AI VIDEOS &amp; MOTION PRODUCTIONS</span>
      </div>
      <h2 className="section-title">
        AI &amp; Video <span>Studio</span>
      </h2>

      {!limit && (
        <div className="project-controls">
          <div className="category-tabs">
            {videoCategories.map((cat) => {
              const count =
                cat === 'All'
                  ? videos.length
                  : videos.filter((v) => v.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  className={`tab-btn ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>

          <div className="search-input-wrap">
            <Search className="search-icon-inside" />
            <input
              type="text"
              placeholder="Search AI videos or tags..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      )}

      <div className="videos-grid">
        {filteredVideos.length === 0 ? (
          <div
            style={{
              padding: '3rem',
              textAlign: 'center',
              color: '#888',
              background: 'var(--surface)',
              borderRadius: '6px',
              border: '1px solid var(--border)',
              gridColumn: '1 / -1',
            }}
          >
            No videos found matching "{searchTerm}".
          </div>
        ) : (
          filteredVideos.map((v) => (
            <article
              className="video-card"
              key={v.id}
              onClick={() => setActiveVideo(v)}
            >
              <div
                className="video-thumbnail-wrap"
                style={{ background: v.thumbnailGradient }}
              >
                {v.posterUrl ? (
                  <img
                    src={v.posterUrl}
                    alt={v.title}
                    loading="lazy"
                    className="video-thumb-preview-media"
                  />
                ) : (
                  v.videoType === 'mp4' && (
                    <video
                      src={v.videoUrl}
                      muted
                      playsInline
                      preload="metadata"
                      className="video-thumb-preview-media"
                    />
                  )
                )}
                <div className="video-thumb-pattern" />

                <button
                  type="button"
                  className="video-play-pulse-btn"
                  aria-label={`Play ${v.title}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveVideo(v);
                  }}
                >
                  <Play size={22} fill="currentColor" />
                </button>

                <span className="video-duration-pill">
                  <Clock size={12} />
                  <span>{v.duration}</span>
                </span>
                <span className="video-hd-badge">{v.badge}</span>
              </div>

              <div className="video-card-body">
                <div className="video-card-meta">
                  <span className="work-category-badge" style={{ marginBottom: 0 }}>
                    {v.category}
                  </span>
                  <span className="video-card-date">{v.date}</span>
                </div>

                <h3 className="work-title" style={{ marginTop: '0.75rem' }}>
                  {v.title}
                </h3>
                <p className="work-desc">{v.description}</p>

                <div className="work-tech" style={{ marginTop: 'auto' }}>
                  {v.tech.map((t, idx) => (
                    <span className="tech-pill" key={idx}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))
        )}

        {!limit && (
          <div className="video-card video-coming-soon-card">
            <div className="video-coming-soon-inner">
              <div className="video-coming-soon-icon">
                <Sparkles size={24} />
              </div>
              <span className="work-category-badge">AI GENERATED REELS</span>
              <h3 className="work-title" style={{ marginTop: '0.5rem' }}>
                More AI Videos Coming Soon
              </h3>
              <p className="work-desc" style={{ marginBottom: 0 }}>
                New AI-generated visuals, cinematic reels, and motion experiments will be added here regularly.
              </p>
            </div>
          </div>
        )}
      </div>

      {limit && videos.length > limit && (
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '2.5rem' }}>
          <Link to="/videos" className="pro-btn-primary">
            <span>Explore AI &amp; Video Studio</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      )}

      <VideoModal
        video={activeVideo}
        isOpen={Boolean(activeVideo)}
        onClose={() => setActiveVideo(null)}
      />
    </section>
  );
}
