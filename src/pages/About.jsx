import React from 'react';
import { Calendar, Briefcase, GraduationCap, MapPin, Terminal, Award, Layout, Server, Settings2, ShieldCheck, Database, GitBranch } from 'lucide-react';
import './About.css';
import aboutPhoto from '../assets/aboutphoto.png';

export default function About() {
  const timelineData = [
    {
      type: "work",
      date: "2026.05 - 2026.06",
      title: "2차 프로젝트: SoSo",
      company: "팀 프로젝트 리더 & 풀스택 개발",
      desc: "소상공인 식자재 자재 관리 및 자동결제 연동 B2B 플랫폼. 선입선출(FIFO) 기반 유통기한 차감 알고리즘, Portone 결제 모듈 연동 및 정기 대금 정산 스케줄링, Qdrant/Spring AI RAG 챗봇 구축.",
      icon: <Briefcase size={18} />
    },
    {
      type: "work",
      date: "2026.03 - 2026.04",
      title: "1차 프로젝트: Don'tWorry",
      company: "팀 프로젝트 리더 & 풀스택 개발",
      desc: "근로자와 소상공인을 위한 노무 관리 서비스. 일별 업무일지 기록, 근태 이력 연동 급여 자동 정산 엔진, 회원 가입 시 이메일 인증(SMTP) 및 구인구직 공고 매칭 기능 구현.",
      icon: <Briefcase size={18} />
    },
    {
      type: "edu",
      date: "2025.12 - 2026.07",
      title: "AI 풀스택 개발자 양성과정 이수",
      company: "한국정보교육원",
      desc: "Java/Spring MVC 및 Spring Boot 기반 웹 애플리케이션 프레임워크 학습. React 상태 관리(Zustand)와 TailwindCSS v4 기반 프론트엔드 구축. AI/RAG 개념 및 Vector DB(Qdrant) 연동 교육 이수.",
      icon: <GraduationCap size={18} />
    },
    {
      type: "edu",
      date: "1999년 6월 8일생",
      title: "신입 백엔드 & 풀스택 개발자",
      company: "임주영 (Juyoung Lim)",
      desc: "끊임없는 학습으로 백엔드 시스템 설계 역량을 구축하고 있습니다. 기술의 근본적인 원리를 파악하여 견고하고 확장성 있는 코드를 짜는 것을 지향합니다.",
      icon: <Terminal size={18} />
    }
  ];

  const skillCategories = [
    {
      title: "Backend Development",
      icon: <Server className="cat-icon" />,
      skills: [
        { name: "Java", level: 85, desc: "객체지향 설계 원칙(SOLID) 준수, 자료구조 및 알고리즘 활용" },
        { name: "Spring (Spring Boot)", level: 85, desc: "RESTful API 설계, Spring Security 및 MyBatis 기반 DB 매핑 구현" },
        { name: "Oracle / MySQL", level: 80, desc: "정규화 모델링, 조인 및 서브쿼리 최적화, 인덱스 기초 설계" }
      ]
    },
    {
      title: "Frontend Development",
      icon: <Layout className="cat-icon" />,
      skills: [
        { name: "React", level: 70, desc: "컴포넌트 설계, React Hooks 활용, 상태 관리 패턴 구축" },
        { name: "JavaScript", level: 60, desc: "ES6+ 문법, 비동기 제어 구조(Promise, async/await) 활용" },
        { name: "HTML5 / CSS3", level: 85, desc: "반응형 웹 UI 구현, 웹 표준 및 웹 접근성 고려" }
      ]
    },
    {
      title: "Cloud & DevOps",
      icon: <Settings2 className="cat-icon" />,
      skills: [
        { name: "AWS / GCP", level: 75, desc: "EC2/Compute Engine 가상 서버 세팅, S3 스토리지 연동, 배포 관리" },
        { name: "Docker", level: 55, desc: "Dockerfile 스크립트 작성, 다중 컨테이너 docker-compose 환경 격리" },
        { name: "Git", level: 85, desc: "Git Flow 전략 기반 브랜치 관리 및 협업 충돌 해결" }
      ]
    }
  ];

  return (
    <div className="about-page page-fade-in container">
      {/* Intro section */}
      <section className="about-intro-section">
        <div className="section-header">
          <span className="section-subtitle">소개</span>
          <h2 className="section-title">소개글</h2>
        </div>

        <div className="about-grid">
          <div className="about-bio animate-fade-in-up">
            <h3 className="bio-subtitle">
              기본기에 충실하고 <span className="gradient-text">함께 성장하는 개발자</span> 임주영입니다.
            </h3>
            <p className="bio-text">
              1999년 6월 8일생 신입 개발자로서, Java/Spring 백엔드 기술과 React 프론트엔드 기술을 균형 있게 다룹니다.
              데이터베이스(Oracle, MySQL) 설계에 깊은 관심을 가지고 있으며,
              안정적이고 확장성 있는 웹 인프라(AWS, GCP, Docker)를 구축하는 데 보람을 느낍니다.
            </p>
            <p className="bio-text">
              비즈니스 요구사항을 명확한 아키텍처로 변환하고 효율적인 데이터베이스 쿼리를 설계하는 능력을 갈고닦고 있습니다.
              Git을 기반으로 한 체계적인 버전 관리와 협업 문화를 중요시하며, 적극적인 커뮤니케이션으로 함께 문제를 해결합니다.
            </p>

            <div className="profile-details-grid">
              <div className="detail-item">
                <MapPin size={18} className="detail-icon" />
                <span>대한민국 서울</span>
              </div>
              <div className="detail-item">
                <Terminal size={18} className="detail-icon" />
                <span>Backend & Full Stack</span>
              </div>
              <div className="detail-item">
                <Calendar size={18} className="detail-icon" />
                <span>1999년 6월 8일생</span>
              </div>
              <div className="detail-item">
                <Award size={18} className="detail-icon" />
                <span>준비된 신입 개발자</span>
              </div>
            </div>
          </div>

          <div className="about-graphic animate-slide-in-right">
            <div className="avatar-frame">
              <img
                src={aboutPhoto}
                alt="임주영 프로필 사진"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  borderRadius: '16px',
                  border: '1px solid rgba(255, 255, 255, 0.1)'
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Details Section (Experience & Skills Side-by-side) */}
      <section className="about-details-section animate-fade-in-up delay-2">
        <div className="details-two-columns">

          {/* Left Column: Education & Experience */}
          <div className="details-left-col">
            <div className="section-header text-left">
              <span className="section-subtitle">My Journey</span>
              <h2 className="section-title">교육 및 활동 이력</h2>
            </div>

            <div className="timeline-container">
              <div className="timeline-line"></div>
              {timelineData.map((item, idx) => (
                <div key={idx} className={`timeline-item ${item.type === 'work' ? 'work-item' : 'edu-item'}`}>
                  <div className="timeline-dot-wrapper">
                    <div className="timeline-dot">
                      {item.icon}
                    </div>
                  </div>
                  <div className="glass-card timeline-card">
                    <span className="timeline-date">{item.date}</span>
                    <h3 className="timeline-title">{item.title}</h3>
                    <h4 className="timeline-subtitle">{item.company}</h4>
                    <p className="timeline-desc">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Skills */}
          <div className="details-right-col">
            <div className="section-header text-left">
              <span className="section-subtitle">Technical Stack</span>
              <h2 className="section-title">기술 스택</h2>
            </div>

            <div className="about-skills-container">
              {skillCategories.map((cat, catIdx) => (
                <div key={catIdx} className="glass-card about-skill-card">
                  <div className="about-skill-header">
                    <div className="about-cat-icon-wrapper">
                      {cat.icon}
                    </div>
                    <h3 className="about-skill-title">{cat.title}</h3>
                  </div>

                  <div className="about-skills-list">
                    {cat.skills.map((skill, skillIdx) => (
                      <div key={skillIdx} className="about-skill-item">
                        <div className="about-skill-info">
                          <span className="about-skill-name">{skill.name}</span>
                          <span className="about-skill-level">{skill.level}%</span>
                        </div>
                        <div className="about-skill-bar-track">
                          <div
                            className="about-skill-bar-fill"
                            style={{ width: `${skill.level}%` }}
                          ></div>
                        </div>
                        <p className="about-skill-desc">{skill.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              {/* Badges section */}
              <div className="glass-card about-other-skills-card">
                <h3 className="about-other-title">기타 도구 및 협업 방법론</h3>
                <div className="about-badges-flex">
                  <span className="about-badge"><GitBranch size={14} /> Git Flow</span>
                  <span className="about-badge"><ShieldCheck size={14} /> JUnit Testing</span>
                  <span className="about-badge"><Database size={14} /> MyBatis / JPA</span>
                  <span className="about-badge">Spring AI</span>
                  <span className="about-badge">Qdrant (Vector DB)</span>
                  <span className="about-badge">Zustand (State)</span>
                  <span className="about-badge">WebSocket (STOMP)</span>
                  <span className="about-badge">Portone Payment</span>
                  <span className="about-badge">RESTful APIs</span>
                  <span className="about-badge">Spring Security</span>
                  <span className="about-badge">GCP Compute Engine</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
