import React from 'react';
import { Mail, MapPin } from 'lucide-react';
import { Github } from '../components/BrandIcons';
import './Contact.css';

export default function Contact() {
  return (
    <div className="contact-page page-fade-in container">
      <section className="contact-intro-section">
        <div className="section-header">
          <span className="section-subtitle">연락처</span>
          <h2 className="section-title">궁금한 점이 있다면 연락주세요</h2>
        </div>
      </section>

      <div className="contact-center-panel animate-fade-in-up">
        <p className="info-desc">
          궁금한 점이 있으신가요?<br />
          아래 연락처 및 GitHub 채널을 통해 편하게 연락주시면 신속하게 답변해 드리겠습니다.
        </p>

        <div className="info-cards-list">
          {/* Email Card */}
          <a href="mailto:dlawndud6544@naver.com" className="glass-card info-card card-link">
            <Mail className="info-icon" />
            <div>
              <h4>이메일 (Email)</h4>
              <span className="info-link">dlawndud6544@naver.com</span>
            </div>
          </a>

          {/* GitHub Card */}
          <a href="https://github.com/KingJuYoung" target="_blank" rel="noopener noreferrer" className="glass-card info-card card-link">
            <Github className="info-icon" />
            <div>
              <h4>깃허브 (GitHub)</h4>
              <span className="info-link">github.com/KingJuYoung</span>
            </div>
          </a>

          {/* Location Card */}
          <div className="glass-card info-card">
            <MapPin className="info-icon" />
            <div>
              <h4>근무 희망 지역 (Location)</h4>
              <span>대한민국 서울</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
