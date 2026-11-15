import React from 'react';
import { Link } from 'react-router-dom';
import EduExamLogo from './EduExamLogo';

export const Footer = () => {
  return (
    <footer
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderTop: '1px solid var(--border-subtle)',
        marginTop: '84px',
        paddingTop: '56px',
        paddingBottom: '32px',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: '36px',
            marginBottom: '44px',
          }}
        >
          {/* Brand Col */}
          <div style={{ maxWidth: '320px' }}>
            <Link to="/" style={{ display: 'inline-flex', marginBottom: '14px' }}>
              <EduExamLogo size={38} showText={true} />
            </Link>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.65' }}>
              Hệ thống thi trắc nghiệm trực tuyến theo chủ đề, chấm điểm phía máy chủ và lưu lại chi tiết từng bài làm để người học tự ôn tập.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '16px', color: 'var(--text-main)' }}>
              Điều hướng
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              <Link to="/">Trang chủ</Link>
              <Link to="/topics">Chủ đề thi</Link>
              <Link to="/submissions">Lịch sử làm bài</Link>
              <Link to="/about">Giới thiệu</Link>
              <Link to="/contact">Liên hệ</Link>
            </div>
          </div>

          {/* Topics Preview */}
          <div>
            <h4 style={{ fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '16px', color: 'var(--text-main)' }}>
              Nhóm chủ đề
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              <Link to="/topics">Web &amp; JavaScript</Link>
              <Link to="/topics">React &amp; Frontend</Link>
              <Link to="/topics">Backend &amp; Node.js</Link>
              <Link to="/topics">Cơ sở dữ liệu &amp; Thuật toán</Link>
            </div>
          </div>

          {/* Account Links */}
          <div>
            <h4 style={{ fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '16px', color: 'var(--text-main)' }}>
              Tài khoản
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              <Link to="/login">Đăng nhập</Link>
              <Link to="/register">Đăng ký</Link>
              <Link to="/profile">Hồ sơ cá nhân</Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: '1px solid var(--border-subtle)',
            paddingTop: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
            color: 'var(--text-subtle)',
            fontSize: '0.85rem',
          }}
        >
          <p>© {new Date().getFullYear()} EduExam Platform</p>
          <p>Hà Nội, Việt Nam</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
