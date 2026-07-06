import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Code2, Cpu, Globe, GraduationCap, Briefcase } from 'lucide-react';
import './Home.css';

export default function Home() {
  const highlights = [
    {
      icon: <Code2 className="hl-icon purple" />,
      title: "Clean Architecture",
      desc: "현대적 패턴을 활용하여 가독성이 높고 유지보수 및 확장이 쉬운 코드를 작성합니다."
    },
    {
      icon: <Cpu className="hl-icon indigo" />,
      title: "Full Stack Development",
      desc: "안정적이고 최적화된 백엔드 인프라와 사용자 친화적인 프론트엔드를 견고하게 통합합니다."
    },
    {
      icon: <Globe className="hl-icon pink" />,
      title: "Performance First",
      desc: "효율적인 리소스 로딩, 검색 엔진 최적화(SEO) 및 빠른 사용자 응답 경험을 실현합니다."
    }
  ];

  return (
    <div className="home-page page-fade-in container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content animate-fade-in-up">
          <span className="hero-subtitle">안녕하세요, 반갑습니다!</span>
          <h1 className="hero-title">
            <span className="hero-title-line">안녕하세요, 풀스택 개발자</span>
            <span className="hero-title-line">
              <span className="gradient-text">임주영</span> 입니다.
            </span>
          </h1>
          <p className="hero-desc">
            Java/Spring 기반의 견고한 백엔드 아키텍처 설계와 React를 활용한 현대적인 프론트엔드 연동을 고루 다루는 개발자입니다. 소통과 기본기에 충실하며 함께 성장하는 것을 지향합니다.
          </p>
          <div className="hero-actions">
            <Link to="/projects" className="btn-primary">
              프로젝트 보기 <ArrowRight size={18} />
            </Link>
            <Link to="/contact" className="btn-secondary">
              연락하기
            </Link>
          </div>
        </div>

        {/* Visual Graphic Representation */}
        <div className="hero-graphic animate-fade-in delay-2">
          <div className="graphic-sphere"></div>
          <div className="graphic-ring ring-1"></div>
          <div className="graphic-ring ring-2"></div>
          <div className="floating-card c1">
            <Briefcase size={20} className="floating-icon" />
            <div>
              <h4>포지션</h4>
              <p>신입 개발자</p>
            </div>
          </div>
          <div className="floating-card c2">
            <GraduationCap size={20} className="floating-icon" />
            <div>
              <h4>교육 이력</h4>
              <p>AI 풀스택 이수</p>
            </div>
          </div>
          <div className="floating-card c3">
            <Code2 size={20} className="floating-icon" />
            <div>
              <h4>프로젝트 1</h4>
              <p>SoSo</p>
            </div>
          </div>
          <div className="floating-card c4">
            <Cpu size={20} className="floating-icon" />
            <div>
              <h4>프로젝트 2</h4>
              <p>Don'tWorry</p>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights / Features Section */}
      <section className="highlights-section animate-fade-in-up delay-3">
        <div className="section-header">
          <span className="section-subtitle">핵심 역량</span>
          <h2 className="section-title">제가 기여할 수 있는 가치</h2>
        </div>

        <div className="highlights-grid">
          {highlights.map((hl, idx) => (
            <div key={idx} className="glass-card highlight-card">
              <div className="hl-icon-wrapper">
                {hl.icon}
              </div>
              <h3 className="hl-title">{hl.title}</h3>
              <p className="hl-desc">{hl.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
