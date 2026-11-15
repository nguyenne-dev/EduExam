import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { topicService } from '../../services/topicService';
import { Search, BookOpen, ArrowRight, Filter } from 'lucide-react';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export const TopicsPage = () => {
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchTopics = async () => {
      try {
        const data = await topicService.getAllTopics();
        setTopics(data);
      } catch (err) {
        console.error('Lỗi khi lấy danh sách chủ đề:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchTopics();
  }, []);

  const filteredTopics = topics.filter((topic) => {
    const titleMatch = topic.title?.toLowerCase().includes(searchQuery.toLowerCase());
    const descMatch = topic.description?.toLowerCase().includes(searchQuery.toLowerCase());
    return titleMatch || descMatch;
  });

  return (
    <div className="container" style={{ paddingBottom: '70px', paddingTop: '20px' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px', margin: '24px 0 36px' }}>
        <div style={{ maxWidth: '600px' }}>
          <span className="section-eyebrow">Danh mục đề thi</span>
          <h1 style={{ fontSize: 'clamp(1.9rem, 3.8vw, 2.6rem)', fontWeight: 900, marginBottom: '10px', letterSpacing: '-0.03em' }}>
            Chủ đề thi trắc nghiệm
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: 1.65 }}>
            Chọn chủ đề bạn muốn kiểm tra để vào phòng thi và xem kết quả ngay sau khi nộp bài.
          </p>
        </div>

        {/* Search Bar */}
        <div style={{ position: 'relative', width: '100%', maxWidth: '340px' }}>
          <Search
            size={18}
            color="var(--text-subtle)"
            style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
          />
          <input
            type="text"
            className="form-input"
            aria-label="Tìm kiếm chủ đề thi"
            placeholder="Tìm chủ đề theo tên hoặc nội dung..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              paddingLeft: '44px',
              paddingRight: '16px',
              height: '46px',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.95rem',
              backgroundColor: 'var(--bg-surface)',
            }}
          />
        </div>
      </div>

      {/* Topics Grid */}
      {loading ? (
        <LoadingSpinner message="Đang tải danh sách chủ đề..." />
      ) : filteredTopics.length === 0 ? (
        <div
          className="bento-card"
          style={{
            padding: '56px 20px',
            textAlign: 'center',
            backgroundColor: 'var(--bg-surface)',
            maxWidth: '500px',
            margin: '0 auto',
          }}
        >
          <div style={{
            width: '56px',
            height: '56px',
            borderRadius: '50%',
            backgroundColor: 'var(--bg-subtle)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '14px',
            color: 'var(--text-muted)',
          }}>
            <Filter size={24} />
          </div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '8px' }}>Không tìm thấy chủ đề phù hợp</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '20px' }}>
            Không có kết quả nào khớp với từ khóa &ldquo;{searchQuery}&rdquo;.
          </p>
          <button
            onClick={() => setSearchQuery('')}
            className="btn btn-secondary btn-sm"
            style={{ borderRadius: 'var(--radius-full)' }}
          >
            Xóa tìm kiếm
          </button>
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(320px, 100%), 1fr))',
            gap: '22px',
          }}
        >
          {filteredTopics.map((topic, index) => (
            <div
              key={topic._id}
              className="bento-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '20px',
                backgroundColor: 'var(--bg-surface)',
                padding: '26px',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                  <div style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '12px',
                    background: index % 2 === 0 ? 'var(--primary-gradient)' : 'var(--accent-gradient)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                  }}>
                    <BookOpen size={20} />
                  </div>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-subtle)' }}>
                    #{String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <h2 style={{ fontSize: '1.22rem', fontWeight: 800, marginBottom: '8px' }}>
                  {topic.title}
                </h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {topic.description || 'Bộ câu hỏi trắc nghiệm theo chủ đề.'}
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--border-subtle)', paddingTop: '16px' }}>
                <span style={{ fontSize: '0.825rem', color: 'var(--text-subtle)', fontWeight: 600 }}>
                  Nộp bài chấm điểm ngay
                </span>
                <Link to={`/quiz/${topic._id}`} className="btn btn-primary btn-sm" style={{ borderRadius: 'var(--radius-full)' }}>
                  Làm bài <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TopicsPage;
