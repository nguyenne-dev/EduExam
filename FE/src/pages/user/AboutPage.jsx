import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Layers, BarChart3, ArrowRight } from 'lucide-react';

export const AboutPage = () => {
  return (
    <div className="container" style={{ paddingBottom: '80px', maxWidth: '920px' }}>
      {/* Header */}
      <div style={{ margin: '28px 0 44px' }}>
        <span className="section-eyebrow">Giới thiệu</span>
        <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', fontWeight: 800, marginBottom: '14px', letterSpacing: '-0.03em' }}>
          Hệ thống thi trắc nghiệm trực tuyến EduExam
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.7, maxWidth: '660px' }}>
          EduExam hỗ trợ người học luyện tập theo từng chủ đề, làm bài có đồng hồ tính thời gian và xem lại toàn bộ đáp án đúng sai ngay sau khi nộp bài.
        </p>
      </div>

      {/* Key Capabilities */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(260px, 100%), 1fr))', gap: '20px', marginBottom: '48px' }}>
        <div className="glass-card" style={{ padding: '28px', backgroundColor: 'var(--bg-surface)' }}>
          <div style={{ width: '42px', height: '42px', borderRadius: '12px', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
            <ShieldCheck size={22} />
          </div>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '8px' }}>Chấm điểm phía máy chủ</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.925rem', lineHeight: 1.6 }}>
            Trình duyệt chỉ gửi danh sách lựa chọn của thí sinh; máy chủ trực tiếp đối chiếu đáp án chuẩn để tính điểm và ghi nhận thời lượng làm bài.
          </p>
        </div>

        <div className="glass-card" style={{ padding: '28px', backgroundColor: 'var(--bg-surface)' }}>
          <div style={{ width: '42px', height: '42px', borderRadius: '12px', backgroundColor: 'var(--info-bg)', color: 'var(--info)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
            <Layers size={22} />
          </div>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '8px' }}>Lưu nguyên vẹn bài làm</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.925rem', lineHeight: 1.6 }}>
            Mỗi bài nộp lưu kèm bản sao nội dung câu hỏi và 4 phương án tại thời điểm thi, giúp xem lại lịch sử chính xác ngay cả khi đề gốc thay đổi.
          </p>
        </div>

        <div className="glass-card" style={{ padding: '28px', backgroundColor: 'var(--bg-surface)' }}>
          <div style={{ width: '42px', height: '42px', borderRadius: '12px', backgroundColor: 'var(--success-bg)', color: 'var(--success)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
            <BarChart3 size={22} />
          </div>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '8px' }}>Thống kê & quản lý đề thi</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.925rem', lineHeight: 1.6 }}>
            Người dùng theo dõi lịch sử điểm theo từng lần thi, còn quản trị viên quản lý chủ đề, câu hỏi và xem phổ điểm toàn hệ thống.
          </p>
        </div>
      </div>

      {/* CTA Box */}
      <div
        className="glass-card"
        style={{
          padding: '28px 32px',
          backgroundColor: 'var(--bg-surface)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '18px',
        }}
      >
        <div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '4px' }}>
            Chọn một chủ đề để bắt đầu làm bài
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.925rem' }}>
            Xem danh sách các bộ câu hỏi hiện có và kiểm tra kết quả ngay sau khi hoàn thành.
          </p>
        </div>
        <Link to="/topics" className="btn btn-primary">
          Xem chủ đề thi <ArrowRight size={17} />
        </Link>
      </div>
    </div>
  );
};

export default AboutPage;
