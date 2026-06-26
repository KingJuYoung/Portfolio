import React, { useState } from 'react';
import { ExternalLink, Search, Code, Cpu, ShieldAlert } from 'lucide-react';
import { Github } from '../components/BrandIcons';
import './Projects.css';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('전체');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['전체'];

  const projectsData = [
    {
      title: "SoSo (소상공인 매장 통합 관리 및 B2B 협업 플랫폼)",
      category: "Full Stack",
      desc: "소상공인(외식업주)과 식자재 납품 거래처를 이어주는 스마트 자재 관리, 공동구매 및 실시간 알림, 자동 결제 자동화 플랫폼입니다. Qdrant Vector Store 및 Spring AI를 활용한 RAG 기반 AI 경영 상담 챗봇 기능도 탑재하고 있습니다.",
      tech: ["React 19", "Zustand", "Tailwind CSS v4", "Spring Boot", "MyBatis", "MySQL", "Qdrant", "Spring AI", "Portone", "Websocket"],
      github: "https://github.com/KingJuYoung/SoSo_Back",
      demo: "https://emsemsdl.shop/",
      mockType: "soso"
    },
    {
      title: "Project Don'tWorry (구인구직 & 노무 관리 플랫폼)",
      category: "Full Stack",
      desc: "아르바이트생과 소상공인을 위한 일자리 매칭, 근무 일지 및 출퇴근 기록 관리, 근태 이력에 따른 시급제 급여 자동 정산 플랫폼입니다. 이메일 인증 및 SMTP 알림 서비스를 제공합니다.",
      tech: ["Java 11", "Spring MVC", "Oracle DB", "Spring JDBC", "Gson", "JavaMail", "JSP"],
      github: "https://github.com/KingJuYoung/DonWorry_Project",
      demo: "http://54.180.115.252/",
      mockType: "dontworry"
    }
  ];

  const filteredProjects = projectsData.filter(project => {
    const matchesCategory = activeCategory === '전체' || project.category === activeCategory;
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.tech.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  // Render mock UI screens inside projects instead of plain image placeholders
  const renderMockUI = (type) => {
    switch (type) {
      case 'soso':
        return (
          <div className="project-mockup dashboard-mock" style={{ background: '#0a0d14' }}>
            <div className="mock-header">
              <span className="dot"></span><span className="dot"></span><span className="dot"></span>
              <span style={{ fontSize: '0.65rem', color: '#6b7280', marginLeft: '6px', fontFamily: 'monospace' }}>soso_dashboard</span>
            </div>
            <div className="mock-body" style={{ flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)', padding: '6px', borderRadius: '4px' }}>
                <span style={{ fontSize: '0.65rem', color: '#ef4444', fontWeight: 'bold' }}>⚠️ 안전재고 부족</span>
                <span style={{ fontSize: '0.6rem', color: '#fff' }}>우유 (배치 차감 임계치 미달)</span>
              </div>
              <div style={{ flex: 1, background: 'rgba(255, 255, 255, 0.02)', borderRadius: '4px', padding: '6px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span style={{ fontSize: '0.6rem', color: '#8b5cf6', fontWeight: 'bold' }}>💬 AI 매장 챗봇 (RAG)</span>
                <p style={{ fontSize: '0.55rem', color: '#9ca3af', margin: 0, lineHeight: 1.2 }}>
                  "선입선출 분석 결과, 유통기한이 3일 남은 우유 배치가 소진되었습니다. 다음 공동구매 일정을 추천합니다."
                </p>
              </div>
            </div>
          </div>
        );
      case 'dontworry':
        return (
          <div className="project-mockup kanban-mock" style={{ background: '#0a0d14' }}>
            <div className="mock-header">
              <span className="dot"></span><span className="dot"></span><span className="dot"></span>
              <span style={{ fontSize: '0.65rem', color: '#6b7280', marginLeft: '6px', fontFamily: 'monospace' }}>dontworry_wages</span>
            </div>
            <div className="mock-body" style={{ gap: '8px' }}>
              <div className="mock-col" style={{ background: 'rgba(16, 185, 129, 0.05)', border: '1px solid rgba(16, 185, 129, 0.1)' }}>
                <span className="mock-col-title" style={{ color: '#10b981' }}>근무 기록</span>
                <div className="mock-task" style={{ background: 'rgba(255, 255, 255, 0.02)', border: 'none' }}>
                  <span style={{ fontSize: '0.6rem', color: '#fff' }}>김알바 (근태 정상)</span>
                  <span className="task-tag purple" style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#10b981', fontSize: '0.55rem' }}>09:00 ~ 18:00</span>
                </div>
              </div>
              <div className="mock-col">
                <span className="mock-col-title">급여 정산</span>
                <div className="mock-task" style={{ background: 'rgba(255, 255, 255, 0.02)', border: 'none' }}>
                  <span style={{ fontSize: '0.55rem', color: '#9ca3af' }}>정산 월급</span>
                  <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: '#fff' }}>₩ 1,248,500</span>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return <div className="project-mockup default-mock"><Code size={36} /></div>;
    }
  };

  return (
    <div className="projects-page page-fade-in container">
      {/* Intro section */}
      <section className="projects-intro-section">
        <div className="section-header">
          <span className="section-subtitle">포트폴리오</span>
          <h2 className="section-title">대표 프로젝트</h2>
        </div>

        {/* Filter & Search Bar */}
        <div className="projects-controls animate-fade-in-up">
          <div className="category-tabs">
            {categories.map(cat => (
              <button
                key={cat}
                className={`tab-btn ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="search-wrapper">
            <Search size={18} className="search-icon" />
            <input
              type="text"
              placeholder="프로젝트 또는 기술 검색..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="projects-grid-section animate-fade-in-up delay-2">
        {filteredProjects.length > 0 ? (
          <div className="projects-grid">
            {filteredProjects.map((project, idx) => (
              <div key={idx} className="glass-card project-card">
                {/* Visual Mockup Container */}
                <div className="project-preview-container">
                  {renderMockUI(project.mockType)}
                </div>

                {/* Project Details */}
                <div className="project-details">
                  <span className="project-category">{project.category}</span>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.desc}</p>

                  {/* Tech stack */}
                  <div className="project-tech-flex">
                    {project.tech.map((t, tIdx) => (
                      <span key={tIdx} className="tech-tag">{t}</span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="project-links">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link-btn"
                    >
                      <Github size={18} /> Code
                    </a>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link-btn primary"
                    >
                      <ExternalLink size={18} /> Live Demo
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-results glass-card">
            <ShieldAlert size={48} className="no-results-icon" />
            <h3>검색 결과가 없습니다</h3>
            <p>입력하신 검색어와 일치하는 프로젝트가 없습니다. 'React', 'Spring' 등 다른 기술 키워드로 검색해 보세요.</p>
          </div>
        )}
      </section>
    </div>
  );
}
