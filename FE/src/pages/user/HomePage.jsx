import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { topicService } from '../../services/topicService';
import { 
  ArrowRight, 
  CheckCircle2, 
  XCircle,
  X,
  RotateCcw,
  Zap, 
  BookOpen, 
  TrendingUp,
  Clock,
  ShieldCheck,
  Check,
  LayoutDashboard
} from 'lucide-react';
import EduExamLogo from '../../components/common/EduExamLogo';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export const HomePage = () => {
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(true);

  // Interactive Hero Micro-Challenge state: starts unselected (null) so user chooses themselves
  const [heroSelectedOption, setHeroSelectedOption] = useState(null);
  const [heroAnswerRevealed, setHeroAnswerRevealed] = useState(false);

  useEffect(() => {
    const fetchTopics = async () => {
      try {
        const data = await topicService.getAllTopics();
        setTopics(data.slice(0, 6)); // Lấy tối đa 6 chủ đề nổi bật
      } catch (err) {
        console.error('Lỗi khi tải chủ đề trang chủ:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchTopics();
  }, []);

  const handleHeroOptionClick = (key) => {
    setHeroSelectedOption(key);
    setHeroAnswerRevealed(true);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '72px', paddingBottom: '60px' }}>
      
      {/* 1. Hero Section */}
      <section className="container" style={{ paddingTop: 'clamp(24px, 4vw, 48px)', paddingBottom: '16px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(320px, 100%), 1fr))',
          alignItems: 'center',
          gap: 'clamp(32px, 5vw, 56px)',
        }}>
          <div>
            <span className="section-eyebrow">Thi trắc nghiệm trực tuyến</span>

            <h1 style={{ fontSize: 'clamp(2.2rem, 4.6vw, 3.6rem)', fontWeight: 900, lineHeight: 1.12, marginBottom: '20px', letterSpacing: '-0.035em' }}>
              Luyện tập và kiểm tra kiến thức theo từng chủ đề
            </h1>

            <p style={{ fontSize: '1.08rem', color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '32px', maxWidth: '540px' }}>
              Chọn bộ đề theo môn học, làm bài với đồng hồ tính giờ và phím tắt, sau đó xem lại chi tiết từng câu đúng sai ngay khi nộp bài.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
              <Link to="/topics" className="btn btn-primary btn-lg" style={{ borderRadius: 'var(--radius-full)' }}>
                Chọn chủ đề thi <ArrowRight size={19} />
              </Link>
              <Link to="/about" className="btn btn-secondary btn-lg" style={{ borderRadius: 'var(--radius-full)' }}>
                Xem cách hoạt động
              </Link>
            </div>

            {/* Micro checklist */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px', marginTop: '36px', color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: 600 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckCircle2 size={17} color="var(--success)" /> Chấm điểm trên máy chủ
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckCircle2 size={17} color="var(--success)" /> Lưu lịch sử từng lần làm
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckCircle2 size={17} color="var(--success)" /> Xem lại đáp án chi tiết
              </div>
            </div>
          </div>

          {/* Hero Visual Card: Interactive Sample Question */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div
              className="bento-card"
              style={{
                width: '100%',
                maxWidth: '500px',
                padding: 'clamp(20px, 4vw, 32px)',
                borderRadius: 'var(--radius-2xl)',
                background: 'var(--bg-surface)',
                position: 'relative',
                boxShadow: 'var(--shadow-lg)',
                border: '1px solid var(--border-card)'
              }}
            >
              {/* Header inside hero card */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <EduExamLogo size={38} showText={false} />
                  <div>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 800 }}>Câu hỏi mẫu</h3>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Chọn một đáp án để kiểm tra nhanh</p>
                  </div>
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-subtle)' }}>
                  DEMO
                </span>
              </div>

              {/* Sample Interactive Question */}
              <div
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  padding: '20px',
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid var(--border-subtle)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase' }}>
                    Javascript Core • Câu 1
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    <Clock size={13} /> 00:15
                  </span>
                </div>
                <p style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '16px', lineHeight: 1.5 }}>
                  JavaScript chạy trên môi trường đơn luồng (Single-threaded) dựa vào cơ chế nào?
                </p>

                {/* Tactile Options */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {[
                    { key: 'A', text: 'Event Loop & Call Stack', correct: true },
                    { key: 'B', text: 'Multi-threading Worker', correct: false },
                    { key: 'C', text: 'Hardware Thread Pool', correct: false },
                  ].map((opt) => {
                    const isSelected = heroSelectedOption === opt.key;
                    const isAnswered = heroSelectedOption !== null;
                    const isCorrect = isSelected && opt.correct;
                    const isWrong = isSelected && !opt.correct;

                    let bg = 'var(--bg-surface)';
                    let border = 'var(--border-subtle)';
                    let badgeBg = 'var(--bg-subtle)';
                    let badgeColor = 'var(--text-main)';
                    let textColor = 'var(--text-main)';
                    let shadow = 'none';

                    if (isSelected) {
                      if (isCorrect) {
                        bg = 'var(--success-bg)';
                        border = 'var(--success)';
                        badgeBg = 'var(--success)';
                        badgeColor = '#ffffff';
                        textColor = 'var(--success)';
                        shadow = '0 0 16px rgba(16, 185, 129, 0.25)';
                      } else {
                        bg = 'var(--danger-bg)';
                        border = 'var(--danger)';
                        badgeBg = 'var(--danger)';
                        badgeColor = '#ffffff';
                        textColor = 'var(--danger)';
                        shadow = '0 0 16px rgba(244, 63, 94, 0.25)';
                      }
                    } else if (isAnswered && opt.correct && heroSelectedOption !== 'A') {
                      // Subtly outline the correct answer when user picked the wrong one
                      border = 'var(--success-border)';
                    }

                    return (
                      <button
                        type="button"
                        key={opt.key}
                        onClick={() => handleHeroOptionClick(opt.key)}
                        style={{
                          width: '100%',
                          textAlign: 'left',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                          padding: '12px 16px',
                          borderRadius: 'var(--radius-md)',
                          backgroundColor: bg,
                          border: `2px solid ${border}`,
                          cursor: 'pointer',
                          transition: 'all var(--transition-fast)',
                          boxShadow: shadow,
                        }}
                      >
                        <div
                          style={{
                            width: '28px',
                            height: '28px',
                            borderRadius: '8px',
                            backgroundColor: badgeBg,
                            color: badgeColor,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 800,
                            fontSize: '0.85rem',
                            flexShrink: 0
                          }}
                        >
                          {opt.key}
                        </div>
                        <span style={{ fontSize: '0.9rem', fontWeight: isSelected ? 700 : 500, flex: 1, color: textColor }}>
                          {opt.text}
                        </span>
                        {isSelected && isCorrect && (
                          <div style={{ width: '22px', height: '22px', borderRadius: '50%', backgroundColor: 'var(--success)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                            <Check size={13} />
                          </div>
                        )}
                        {isSelected && isWrong && (
                          <div style={{ width: '22px', height: '22px', borderRadius: '50%', backgroundColor: 'var(--danger)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                            <X size={13} />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Instant Feedback Banner */}
                {heroAnswerRevealed ? (
                  heroSelectedOption === 'A' ? (
                    <div style={{ marginTop: '14px', padding: '10px 14px', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--success-bg)', border: '1px solid var(--success-border)', color: 'var(--success)', fontSize: '0.85rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <CheckCircle2 size={16} /> Chính xác! JavaScript sử dụng Event Loop & Call Stack để xử lý bất đồng bộ.
                    </div>
                  ) : (
                    <div style={{ marginTop: '14px', padding: '10px 14px', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--danger-bg)', border: '1px solid var(--danger-border)', color: 'var(--danger)', fontSize: '0.85rem', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <XCircle size={16} /> Chưa chính xác! Đáp án đúng là A (Event Loop).
                      </span>
                      <button
                        onClick={() => { setHeroSelectedOption(null); setHeroAnswerRevealed(false); }}
                        style={{ fontSize: '0.78rem', color: 'var(--text-main)', background: 'var(--bg-surface)', padding: '3px 8px', borderRadius: '4px', border: '1px solid var(--border-subtle)', cursor: 'pointer', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                      >
                        <RotateCcw size={11} /> Thử lại
                      </button>
                    </div>
                  )
                ) : (
                  <div style={{ marginTop: '14px', padding: '6px 4px', fontSize: '0.825rem', color: 'var(--text-muted)' }}>
                    Chọn một phương án A, B hoặc C để kiểm tra phản hồi.
                  </div>
                )}
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 2. Core Features Bento Grid */}
      <section className="container">
        <div style={{ maxWidth: '640px', marginBottom: '36px' }}>
          <span className="section-eyebrow">Tính năng chính</span>
          <h2 style={{ fontSize: 'clamp(1.8rem, 3.2vw, 2.3rem)', fontWeight: 900, letterSpacing: '-0.03em' }}>
            Làm bài, chấm điểm và theo dõi kết quả
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1rem', marginTop: '10px', lineHeight: 1.65 }}>
            Mỗi bài thi được tổ chức gọn theo từng bước: chọn đề, trả lời bằng chuột hoặc phím tắt, nộp bài và đối chiếu đáp án.
          </p>
        </div>

        <div className="bento-grid">
          {/* Bento 1: Quiz Engine (Col 8) */}
          <div className="bento-card bento-col-8" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '280px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                <div style={{ padding: '10px', borderRadius: '12px', backgroundColor: 'var(--primary-light)', color: 'var(--primary)' }}>
                  <Zap size={22} />
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-subtle)', textTransform: 'uppercase' }}>
                  Phòng thi trực tuyến
                </span>
              </div>
              <h3 style={{ fontSize: '1.45rem', fontWeight: 800, marginBottom: '10px' }}>
                Phím tắt trả lời và ma trận câu hỏi
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.7, maxWidth: '580px' }}>
                Bấm phím <span className="kbd-key">A</span> <span className="kbd-key">B</span> <span className="kbd-key">C</span> <span className="kbd-key">D</span> để chọn đáp án, dùng mũi tên để chuyển câu và phím <span className="kbd-key">F</span> để gắn cờ câu cần xem lại trước khi nộp.
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginTop: '20px', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-main)' }}>
                <span className="kbd-key">←</span> <span className="kbd-key">→</span> Chuyển câu
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-main)' }}>
                <span className="kbd-key">F</span> Gắn cờ
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-main)' }}>
                <span className="kbd-key">A</span>–<span className="kbd-key">D</span> Chọn đáp án
              </div>
            </div>
          </div>

          {/* Bento 2: Analytics & Score (Col 4) */}
          <div className="bento-card bento-col-4" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'inline-flex', padding: '10px', borderRadius: '12px', backgroundColor: 'var(--success-bg)', color: 'var(--success)', marginBottom: '16px' }}>
                <TrendingUp size={22} />
              </div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '10px' }}>
                Chấm điểm trên máy chủ
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                Máy chủ trực tiếp đối chiếu đáp án chuẩn, tính điểm và lưu bản sao đề thi (Snapshot) để bảo toàn lịch sử bài làm.
              </p>
            </div>
            <div style={{ marginTop: '18px', fontSize: '0.825rem', fontWeight: 600, color: 'var(--success)' }}>
              Ràng buộc trả lời đủ 100% câu hỏi khi nộp
            </div>
          </div>

          {/* Bento 3: Admin Hub (Col 4) */}
          <div className="bento-card bento-col-4" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'inline-flex', padding: '10px', borderRadius: '12px', backgroundColor: 'var(--info-bg)', color: 'var(--info)', marginBottom: '16px' }}>
                <LayoutDashboard size={22} />
              </div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '10px' }}>
                Quản lý đề thi &amp; phổ điểm
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                Trang quản trị hỗ trợ thêm chủ đề, quản lý câu hỏi và thống kê tỉ lệ đạt của thí sinh theo từng lần nộp bài.
              </p>
            </div>
            <div style={{ marginTop: '18px', fontSize: '0.825rem', fontWeight: 600, color: 'var(--info)' }}>
              Phân quyền rõ ràng User / Admin
            </div>
          </div>

          {/* Bento 4: History & Security (Col 8) */}
          <div className="bento-card bento-col-8" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                <div style={{ padding: '10px', borderRadius: '12px', backgroundColor: 'var(--warning-bg)', color: 'var(--warning)' }}>
                  <ShieldCheck size={22} />
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-subtle)', textTransform: 'uppercase' }}>
                  Tài khoản &amp; Lịch sử
                </span>
              </div>
              <h3 style={{ fontSize: '1.45rem', fontWeight: 800, marginBottom: '10px' }}>
                Lưu lịch sử và xem lại đáp án đúng sai
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.7, maxWidth: '600px' }}>
                Mọi lượt làm bài được lưu cùng thời lượng thực tế và phần giải thích từng câu để bạn tự kiểm tra lại những câu còn nhầm lẫn.
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginTop: '18px', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                <CheckCircle2 size={16} color="var(--success)" /> Xác thực JWT &amp; Email
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                <CheckCircle2 size={16} color="var(--success)" /> Lọc câu đúng / câu sai khi xem lại
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Topics */}
      <section className="container">
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <span className="section-eyebrow">Chủ đề hiện có</span>
            <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.2rem)', fontWeight: 900, letterSpacing: '-0.03em' }}>Chủ đề thi nổi bật</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem', marginTop: '6px' }}>Chọn một bộ đề bên dưới để bắt đầu làm bài ngay</p>
          </div>
          <Link to="/topics" className="btn btn-outline" style={{ borderRadius: 'var(--radius-full)' }}>
            Xem tất cả chủ đề <ArrowRight size={16} />
          </Link>
        </div>

        {loading ? (
          <LoadingSpinner message="Đang tải danh sách chủ đề..." />
        ) : topics.length === 0 ? (
          <div className="glass-card" style={{ padding: '44px', textAlign: 'center', color: 'var(--text-muted)' }}>
            Chưa có chủ đề nào được tạo.
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(min(320px, 100%), 1fr))',
              gap: '22px',
            }}
          >
            {topics.map((topic, index) => (
              <div
                key={topic._id}
                className="bento-card"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '20px',
                  backgroundColor: 'var(--bg-surface)'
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

                  <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '8px' }}>
                    {topic.title}
                  </h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {topic.description || 'Bài thi trắc nghiệm theo chủ đề.'}
                  </p>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--border-subtle)', paddingTop: '16px' }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-subtle)', fontWeight: 600 }}>
                    Nộp bài chấm điểm ngay
                  </span>
                  <Link to={`/quiz/${topic._id}`} className="btn btn-primary btn-sm" style={{ borderRadius: 'var(--radius-full)' }}>
                    Làm bài ngay <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 4. Closing Banner */}
      <section className="container">
        <div
          className="bento-card"
          style={{
            padding: 'clamp(32px, 5vw, 56px) clamp(20px, 5vw, 40px)',
            background: 'var(--primary-gradient)',
            color: '#fff',
            borderRadius: 'var(--radius-2xl)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '24px',
            border: '1px solid rgba(255, 255, 255, 0.16)'
          }}
        >
          <div style={{ maxWidth: '580px' }}>
            <h2 style={{ fontSize: 'clamp(1.7rem, 3.5vw, 2.3rem)', fontWeight: 900, color: '#fff', marginBottom: '10px', letterSpacing: '-0.03em' }}>
              Bắt đầu làm bài kiểm tra đầu tiên
            </h2>
            <p style={{ fontSize: '1.02rem', opacity: 0.92, lineHeight: 1.65 }}>
              Xem toàn bộ danh mục chủ đề và theo dõi kết quả từng lần làm trong hồ sơ của bạn.
            </p>
          </div>
          <Link
            to="/topics"
            className="btn btn-lg"
            style={{
              backgroundColor: '#ffffff',
              color: 'var(--primary)',
              fontWeight: 800,
              borderRadius: 'var(--radius-full)',
              padding: '14px 28px',
              fontSize: '1rem'
            }}
          >
            Xem danh sách đề thi <ArrowRight size={18} />
          </Link>
        </div>
      </section>

    </div>
  );
};

export default HomePage;
