import React, { useState } from 'react';
import { useToast } from '../../components/common/Toast';
import { contactService } from '../../services/contactService';
import { Mail, Send, MapPin, CheckCircle2, Clock } from 'lucide-react';

export const ContactPage = () => {
  const { addToast } = useToast();
  const [fullname, setFullname] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [resultInfo, setResultInfo] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedName = fullname.trim();
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      addToast('Vui lòng điền đầy đủ họ tên, email và nội dung', 'warning');
      return;
    }

    try {
      setLoading(true);
      const res = await contactService.submit({
        fullname: trimmedName,
        email: trimmedEmail,
        subject: trimmedSubject,
        message: trimmedMessage,
      });

      setResultInfo({
        email: trimmedEmail,
        subject: trimmedSubject || 'Góp ý / Hỗ trợ EduExam',
        replyEmailSent: Boolean(res?.replyEmailSent),
      });
      addToast(res?.message || 'Đã gửi phản hồi thành công!', 'success');
      setFullname('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (err) {
      console.error('Submit contact error:', err);
      addToast(err.message || 'Không thể gửi phản hồi lúc này. Vui lòng thử lại sau.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ paddingBottom: '80px', maxWidth: '960px' }}>
      {/* Header */}
      <div style={{ margin: '28px 0 40px' }}>
        <span className="section-eyebrow">Hỗ trợ &amp; Liên hệ</span>
        <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.5rem)', fontWeight: 800, marginBottom: '10px', letterSpacing: '-0.03em' }}>
          Liên hệ nhóm phát triển
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1rem', maxWidth: '600px' }}>
          Gửi phản hồi về câu hỏi, báo lỗi giao diện hoặc đề xuất chủ đề thi mới trực tiếp qua biểu mẫu bên dưới.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))',
          gap: 'clamp(24px, 4vw, 36px)',
          alignItems: 'start',
        }}
      >
        {/* Left: Contact Info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="glass-card" style={{ padding: '28px', backgroundColor: 'var(--bg-surface)' }}>
            <h2 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '18px' }}>Thông tin liên hệ</h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <a
                href="mailto:nguyenne.dev@gmail.com"
                style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}
              >
                <div style={{ padding: '10px', borderRadius: '12px', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', flexShrink: 0 }}>
                  <Mail size={19} />
                </div>
                <div>
                  <p style={{ fontWeight: 600, fontSize: '0.95rem' }}>Email</p>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>nguyenne.dev@gmail.com</p>
                </div>
              </a>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
                <div style={{ padding: '10px', borderRadius: '12px', backgroundColor: 'var(--success-bg)', color: 'var(--success)', flexShrink: 0 }}>
                  <MapPin size={19} />
                </div>
                <div>
                  <p style={{ fontWeight: 600, fontSize: '0.95rem' }}>Khu vực</p>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Hà Nội, Việt Nam</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
                <div style={{ padding: '10px', borderRadius: '12px', backgroundColor: 'var(--info-bg)', color: 'var(--info)', flexShrink: 0 }}>
                  <Clock size={19} />
                </div>
                <div>
                  <p style={{ fontWeight: 600, fontSize: '0.95rem' }}>Phản hồi</p>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Thứ 2 – Thứ 7, trong vòng 24 giờ</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="glass-card" style={{ padding: 'clamp(22px, 4vw, 32px)', backgroundColor: 'var(--bg-surface)' }}>
          {resultInfo ? (
            <div style={{ textAlign: 'center', padding: '24px 10px' }}>
              <div style={{ width: '56px', height: '56px', borderRadius: '50%', backgroundColor: 'var(--success-bg)', color: 'var(--success)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                <CheckCircle2 size={28} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '8px' }}>
                Đã tiếp nhận phản hồi
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.925rem', lineHeight: 1.6, marginBottom: '20px' }}>
                {resultInfo.replyEmailSent ? (
                  <>
                    Chúng tôi đã ghi nhận chủ đề <strong>{resultInfo.subject}</strong> và gửi email xác nhận tự động tới <strong>{resultInfo.email}</strong>.
                  </>
                ) : (
                  <>
                    Phản hồi của bạn (<strong>{resultInfo.subject}</strong>) đã được lưu trên hệ thống. Hiện máy chủ chưa gửi được email xác nhận tự động, đội ngũ sẽ xem trực tiếp và phản hồi lại tới <strong>{resultInfo.email}</strong>.
                  </>
                )}
              </p>
              <button onClick={() => setResultInfo(null)} className="btn btn-secondary btn-sm">
                Gửi phản hồi khác
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '18px' }}>Gửi phản hồi</h2>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-fullname">Họ và tên *</label>
                <input
                  id="contact-fullname"
                  type="text"
                  className="form-input"
                  placeholder="Nguyễn Văn A"
                  value={fullname}
                  onChange={(e) => setFullname(e.target.value)}
                  maxLength={120}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-email">Email của bạn *</label>
                <input
                  id="contact-email"
                  type="email"
                  className="form-input"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  maxLength={160}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-subject">Tiêu đề</label>
                <input
                  id="contact-subject"
                  type="text"
                  className="form-input"
                  placeholder="Góp ý đề thi / Báo lỗi kỹ thuật"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  maxLength={200}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-message">Nội dung *</label>
                <textarea
                  id="contact-message"
                  className="form-textarea"
                  rows={4}
                  placeholder="Mô tả chi tiết nội dung bạn muốn gửi..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  maxLength={3000}
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: '100%', padding: '13px', borderRadius: 'var(--radius-md)', fontSize: '0.975rem', marginTop: '8px' }}
                disabled={loading}
              >
                <Send size={17} /> {loading ? 'Đang gửi phản hồi...' : 'Gửi phản hồi'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
