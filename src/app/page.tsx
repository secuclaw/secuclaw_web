'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const translations = {
  en: {
    nav: { vision: "Vision", features: "Features", about: "About", contact: "Contact", getStarted: "Get Started" },
    hero: { title: "All-Perspective Security Decisions", subtitle: "Building the Next-Gen Intelligent Security Operating System", description: "Empowering individuals and organizations with comprehensive security decision-making capabilities. Where law, security, IT, and business converge.", ctaExplore: "Explore the Future", ctaDemo: "View Demo" },
    vision: { 
      title: "Perspective Determines Perception", 
      subtitle: "All-Perspective Security Decision Assistant for Everyone", 
      coreBelief: {
        title: "Core Belief",
        content: "In security, there is no absolute good or evil—only different perspectives."
      },
      traditional: {
        title: "Traditional Security Mindset",
        content: "Traditional security products approach threats solely from the 'defender' perspective, focusing on building defenses, detecting threats, and responding to incidents."
      },
      solution: {
        title: "The SecuClaw Solution",
        content: "True security commanders must possess 'all-perspective' thinking. SecuClaw combines Legal, Security, IT, and Business—creating a comprehensive security assistant with dual abilities of 'light and dark'. Powered by AI, it enables rapid decisions and cross-boundary collaboration."
      },
      lightTitle: "The Light Side", 
      lightDesc: "Defense, compliance, risk mitigation—building unbreakable digital fortresses", 
      darkTitle: "The Dark Side", 
      darkDesc: "Offense, penetration testing, threat hunting—thinking like the attacker to stay ahead",
      secuhubTitle: "SecuHub — Security Intelligence Synergy",
      secuhubEvolution: {
        title: "From Individual to Team",
        content: "Individual capability improvement is only one chapter. True security defense requires team wisdom resonance and seamless tool collaboration."
      },
      secuhubPlatform: {
        title: "Open Collaboration Hub",
        content: "SecuHub is an open collaboration hub for security teams—an AI-driven, human-machine symbiosis security operations platform."
      },
      secuhubIntelligence: {
        title: "Collective Intelligence",
        content: "Each SecuClaw is a decision node in a global intelligence network. Threat intelligence and experience flow through federated learning, forming collective wisdom."
      },
      secuhubFuture: {
        title: "Future Vision",
        content: "SecuHub is the 'digital nervous system' for security teams—moving defense from passive response to proactive cognition and collective intelligence."
      }
    },
    pillars: { title: "Four Pillars of SecuClaw", legal: { title: "Legal", description: "Compliance assessment, legal risk analysis, regulatory framework mapping" }, security: { title: "Security", description: "Threat detection, vulnerability assessment, incident response orchestration" }, it: { title: "IT", description: "Technical architecture review, system hardening, infrastructure security" }, business: { title: "Business", description: "Risk quantification, impact analysis, security ROI optimization" } },
    features: { title: "Capabilities", subtitle: "What SecuClaw Enables", items: [{ title: "Multi-Perspective Analysis", description: "Every security question answered from four angles simultaneously" }, { title: "Offensive & Defensive Simulation", description: "Think like attackers while building impenetrable defenses" }, { title: "Legal Compliance Integration", description: "Automatically map decisions to regulatory requirements" }, { title: "Business Risk Quantification", description: "Translate technical risks into business impact metrics" }, { title: "Real-Time Threat Intelligence", description: "Stay ahead of emerging threats with predictive analysis" }, { title: "Custom Decision Frameworks", description: "Build organization-specific security playbooks" }] },
    testimonials: { title: "What Security Leaders Say", items: [{ quote: "SecuClaw changed how our team approaches security decisions. The multi-perspective analysis revealed risks we never saw.", author: "Alex Chen", role: "CISO, TechCorp Asia" }, { quote: "Finally, a security tool that speaks the language of business. Our board now understands risk in terms they care about.", author: "Sarah Johnson", role: "VP Security, Global Finance" }, { quote: "The legal compliance integration alone is worth it. What used to take weeks now happens in real-time.", author: "Michael Park", role: "Security Director, Healthcare Systems" }] },
    cta: { title: "Begin Your All-Perspective Security Journey", subtitle: "Join the waitlist for early access", placeholder: "Enter your email", button: "Request Access" },
    footer: { description: "SecuClaw - Next-generation intelligent security operating system for all-perspective decision making.", product: "Product", company: "About", legal: "Legal", privacy: "Privacy Policy", terms: "Terms of Service", copyright: "© 2026 SecuClaw. All rights reserved." }
  },
  zh: {
    nav: { vision: "愿景", features: "功能", about: "关于", contact: "联系", getStarted: "开始使用" },
    hero: { title: "全视角安全决策", subtitle: "打造下一代智能安全操作系统", description: "赋予个人和组织全面的安全决策能力。法律、安全、IT与业务的深度融合。", ctaExplore: "探索未来", ctaDemo: "查看演示" },
    vision: { 
      title: "视角决定认知",
      subtitle: "打造下一代智能安全操作系统，让每个人、每个组织都拥有「全视角」安全决策助手",
      coreBelief: {
        title: "核心理念",
        content: "在安全领域，不存在绝对的正邪之分，只有视角的不同。"
      },
      traditional: {
        title: "传统安全思维",
        content: "传统安全产品往往只从「防御者」视角出发，专注于构建防线、检测威胁、响应事件。"
      },
      solution: {
        title: "SecuClaw 解决方案",
        content: "真正的安全指挥官必须具备「全视角」思维。SecuClaw 将法律，安全，IT，业务四类核心专业能力有机融合，打造兼具「光明与黑暗」双重极致能力的复合型安全助手。以 AI 为内核，赋予个体快速决策、跨界协同的能力。"
      },
      lightTitle: "光明面", 
      lightDesc: "防御，合规、风险缓解——构建坚不可摧的数字堡垒", 
      darkTitle: "黑暗面", 
      darkDesc: "攻击、渗透测试、威胁狩猎——像攻击者一样思考以保持领先",
      secuhubTitle: "SecuHub 安全智能协同体",
      secuhubEvolution: {
        title: "从个体到团队",
        content: "个体能力的提升只是安全进化的一环。真正的安全防御需要团队的智慧共振和工具的无缝协同。"
      },
      secuhubPlatform: {
        title: "开放式协作中枢",
        content: "SecuHub 是面向安全团队的开放式协作中枢——一个由 AI 驱动，人机共生的安全操作平台。"
      },
      secuhubIntelligence: {
        title: "群体智能",
        content: "每个 SecuClaw 是全局智能网络的一部分。威胁情报、攻防经验在联邦学习中实时流动，形成群体智慧。"
      },
      secuhubFuture: {
        title: "未来愿景",
        content: "SecuHub 是安全团队的「数字神经系统」，让防御从被动响应迈向主动认知与集体智能。"
      }
    },
    pillars: { title: "SecuClaw 四大支柱", legal: { title: "法律", description: "合规评估、法律风险分析、监管框架映射" }, security: { title: "安全", description: "威胁检测、漏洞评估、事件响应协调" }, it: { title: "IT", description: "技术架构审查、系统加固、基础设施安全" }, business: { title: "业务", description: "风险量化、影响分析、安全投资回报优化" } },
    features: { title: "核心能力", subtitle: "SecuClaw 赋能您的安全体系", items: [{ title: "多视角分析", description: "每个安全问题同时从四个角度进行解答" }, { title: "攻防守模拟", description: "像攻击者一样思考，同时构建坚不可摧的防御" }, { title: "法律合规集成", description: "自动将决策映射到监管要求" }, { title: "业务风险量化", description: "将技术风险转化为业务影响指标" }, { title: "实时威胁情报", description: "通过预测分析走在新兴威胁之前" }, { title: "自定义决策框架", description: "构建组织专属的安全 playbook" }] },
    testimonials: { title: "安全领袖如是说", items: [{ quote: "SecuClaw改变了我们团队处理安全决策的方式。多视角分析揭示了我们从未见过的风险。", author: "陈Alex", role: "首席安全官，亚洲科技集团" }, { quote: "终于有一款安全工具能说业务语言了。我们的董事会现在能理解他们关心的风险。", author: "Sarah Johnson", role: "副总裁（安全），全球金融" }, { quote: "单是法律合规集成就值回票价。过去需要数周的工作现在可以实时完成。", author: "朴Michael", role: "安全总监，医疗系统" }] },
    cta: { title: "开启您的全视角安全之旅", subtitle: "加入候补名单获取早期访问权限", placeholder: "输入您的邮箱", button: "申请访问" },
    footer: { description: "SecuClaw - 下一代智能安全操作系统，实现全视角安全决策。", product: "产品", company: "关于", legal: "法律", privacy: "隐私政策", terms: "服务条款", copyright: "© 2026 SecuClaw. 保留所有权利。" }
  }
};

const languages = [
  { code: 'en', name: 'English' },
  { code: 'zh', name: '中文' },
  { code: 'ja', name: '日本語' },
  { code: 'ko', name: '한국어' },
  { code: 'es', name: 'Español' },
  { code: 'de', name: 'Deutsch' }
];

export default function Home() {
  const [lang, setLang] = useState('en');
  const t = translations[lang as keyof typeof translations] || translations.en;
  
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [showCookieBanner, setShowCookieBanner] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('secuclaw_cookie_consent');
    if (!consent) {
      setShowCookieBanner(true);
    }
  }, []);

  const handleCookieAccept = () => {
    localStorage.setItem('secuclaw_cookie_consent', 'accepted');
    setShowCookieBanner(false);
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      // Save to localStorage
      const waitlist = JSON.parse(localStorage.getItem('secuclaw_waitlist') || '[]');
      if (!waitlist.includes(email)) {
        waitlist.push(email);
        localStorage.setItem('secuclaw_waitlist', JSON.stringify(waitlist));
      }
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <main>
      <nav className="navbar">
        <div className="container nav-container">
          <div className="logo">
            <span className="logo-icon">◈</span>
            <span className="logo-text">SecuClaw</span>
          </div>
          <div className="nav-links">
            <button onClick={() => scrollTo('vision')}>{t.nav.vision}</button>
            <button onClick={() => scrollTo('features')}>{t.nav.features}</button>
            <button onClick={() => scrollTo('testimonials')}>{t.nav.about}</button>
            <button onClick={() => scrollTo('cta')}>{t.nav.contact}</button>
          </div>
          <div className="nav-actions">
            <select 
              value={lang} 
              onChange={(e) => setLang(e.target.value)}
              className="lang-select"
            >
              {languages.map(l => (
                <option key={l.code} value={l.code}>{l.name}</option>
              ))}
            </select>
            <button className="btn-primary">{t.nav.getStarted}</button>
          </div>
        </div>
      </nav>

      <section className="hero">
        <div className="container hero-content">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="hero-title"
          >
            {t.hero.title}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="hero-subtitle"
          >
            {t.hero.subtitle}
          </motion.p>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hero-description"
          >
            {t.hero.description}
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="hero-ctas"
          >
            <button className="btn-primary" onClick={() => scrollTo('vision')}>
              {t.hero.ctaExplore}
            </button>
            <button className="btn-secondary" style={{ marginLeft: '24px' }}>
              {t.hero.ctaDemo}
            </button>
          </motion.div>
        </div>
        <div className="hero-bg">
          <div className="hero-orb hero-orb-1"></div>
          <div className="hero-orb hero-orb-2"></div>
        </div>
      </section>

      <section id="vision" className="vision">
        <div className="container">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title"
          >
            {t.vision.title}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-subtitle vision-subtitle"
          >
            <span className="chinese-text">{t.vision.subtitle}</span>
          </motion.p>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="vision-description"
          >
            {t.vision.subtitle}
          </motion.p>
          <div className="duality-grid">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="duality-card duality-light"
            >
              <div className="duality-icon">☀</div>
              <h3>{t.vision.lightTitle}</h3>
              <p>{t.vision.lightDesc}</p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="duality-card duality-dark"
            >
              <div className="duality-icon">☾</div>
              <h3>{t.vision.darkTitle}</h3>
              <p>{t.vision.darkDesc}</p>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="secuhub" className="secuhub">
        <div className="container">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title"
          >
            {t.vision.secuhubTitle}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="secuhub-description"
          >
            {t.vision.secuhubEvolution.content}
          </motion.p>
        </div>
      </section>

      <section id="pillars" className="pillars">
        <div className="container">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title"
          >
            {t.pillars.title}
          </motion.h2>
          <div className="pillars-grid">
            {[
              { key: 'legal', icon: '⚖' },
              { key: 'security', icon: '🛡' },
              { key: 'it', icon: '⚡' },
              { key: 'business', icon: '📈' }
            ].map((pillar, i) => (
              <motion.div
                key={pillar.key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="pillar-card"
              >
                <div className="pillar-icon">{pillar.icon}</div>
                <h3>{(t.pillars as any)[pillar.key].title}</h3>
                <p>{(t.pillars as any)[pillar.key].description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="features">
        <div className="container">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title"
          >
            {t.features.title}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-subtitle"
          >
            {t.features.subtitle}
          </motion.p>
          <div className="features-grid">
            {t.features.items.map((feature: any, i: number) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="feature-card"
              >
                <div className="feature-number">{String(i + 1).padStart(2, '0')}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="testimonials">
        <div className="container">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title"
          >
            {t.testimonials.title}
          </motion.h2>
          <div className="testimonials-grid">
            {t.testimonials.items.map((item: any, i: number) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="testimonial-card"
              >
                <p className="quote">&ldquo;{item.quote}&rdquo;</p>
                <div className="author">
                  <div className="author-avatar">{item.author[0]}</div>
                  <div>
                    <div className="author-name">{item.author}</div>
                    <div className="author-role">{item.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="cta" className="cta">
        <div className="container">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="cta-content"
          >
            <h2>{t.cta.title}</h2>
            <p>{t.cta.subtitle}</p>
            {submitted ? (
              <div className="cta-success" style={{
                padding: '16px 24px',
                background: 'rgba(0, 255, 213, 0.1)',
                border: '1px solid rgba(0, 255, 213, 0.3)',
                borderRadius: '8px',
                color: 'var(--accent-primary)',
                fontWeight: 500
              }}>
                {lang === 'en' ? '✓ Thanks for signing up! We\'ll be in touch soon.' : '✓ 感谢注册！我们会尽快与您联系。'}
              </div>
            ) : (
              <form className="cta-form" onSubmit={handleSubmit}>
                <input 
                  type="email" 
                  placeholder={t.cta.placeholder} 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required 
                />
                <button type="submit" className="btn-primary">{t.cta.button}</button>
              </form>
            )}
          </motion.div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="logo">
                <span className="logo-icon">◈</span>
                <span className="logo-text">SecuClaw</span>
              </div>
              <p>{t.footer.description}</p>
            </div>
            <div className="footer-links">
              <h4>{t.footer.product}</h4>
              <a href="#">Features</a>
              <a href="#">Docs</a>
            </div>
            <div className="footer-links">
              <h4>{t.footer.company}</h4>
              <a href="#">About</a>
              <a href="#">Careers</a>
            </div>
            <div className="footer-links">
              <h4>{t.footer.legal}</h4>
              <a href="/privacy">{t.footer.privacy}</a>
              <a href="/terms">{t.footer.terms}</a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>{t.footer.copyright}</p>
            <div className="footer-github">
              <a href="https://github.com/secuclaw/secuclaw" target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Cookie Consent Banner */}
      {showCookieBanner && (
        <div className="cookie-banner">
          <div className="cookie-content">
            <p>
              {lang === 'en' 
                ? "We use cookies to improve your experience. By continuing to visit this site you agree to our use of cookies."
                : "我们使用 Cookie 来改善您的体验。继续访问即表示您同意我们使用 Cookie。"}
              <a href="/privacy" style={{ marginLeft: '8px', textDecoration: 'underline' }}>
                {lang === 'en' ? 'Learn more' : '了解更多'}
              </a>
            </p>
            <button onClick={handleCookieAccept} className="cookie-btn">
              {lang === 'en' ? 'Accept' : '接受'}
            </button>
          </div>
        </div>
      )}

      <style jsx>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 100;
          background: rgba(10, 10, 15, 0.8);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border-subtle);
        }
        .nav-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 72px;
        }
        .logo {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .logo-icon {
          font-size: 28px;
          color: var(--accent-primary);
          text-shadow: 0 0 20px var(--accent-primary);
        }
        .logo-text {
          font-family: var(--font-heading);
          font-size: 22px;
          font-weight: 700;
          background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .nav-links {
          display: flex;
          gap: 32px;
        }
        .nav-links button {
          color: var(--text-secondary);
          font-size: 15px;
          transition: color 0.2s;
        }
        .nav-links button:hover {
          color: var(--accent-primary);
        }
        .nav-actions {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .lang-select {
          background: var(--bg-secondary);
          border: 1px solid var(--border-subtle);
          color: var(--text-primary);
          padding: 8px 12px;
          border-radius: 8px;
          font-size: 14px;
          cursor: pointer;
        }
        .lang-select:focus {
          outline: none;
          border-color: var(--accent-primary);
        }

        .hero {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          padding: 120px 24px 80px;
        }
        .hero-content {
          text-align: center;
          max-width: 800px;
          position: relative;
          z-index: 1;
        }
        .hero-title {
          font-size: 64px;
          font-weight: 700;
          margin-bottom: 20px;
          background: linear-gradient(135deg, #fff 0%, var(--accent-primary) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          line-height: 1.1;
        }
        .hero-subtitle {
          font-size: 24px;
          color: var(--accent-primary);
          margin-bottom: 20px;
          font-weight: 500;
        }
        .hero-description {
          font-size: 18px;
          color: var(--text-secondary);
          max-width: 600px;
          margin: 0 auto 40px;
          line-height: 1.7;
        }
        .hero-ctas {
          display: flex;
          gap: 32px;
          justify-content: center;
          align-items: center;
        }
        .hero-bg {
          position: absolute;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
        }
        .hero-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.5;
        }
        .hero-orb-1 {
          width: 600px;
          height: 600px;
          background: var(--accent-primary);
          top: -200px;
          left: -200px;
          animation: float 15s ease-in-out infinite;
        }
        .hero-orb-2 {
          width: 500px;
          height: 500px;
          background: var(--accent-warm);
          bottom: -200px;
          right: -200px;
          animation: float 18s ease-in-out infinite reverse;
        }
        @keyframes float {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(30px, 30px); }
        }

        .vision {
          padding: 120px 0;
          background: var(--bg-secondary);
        }
        .vision-subtitle {
          margin-bottom: 40px !important;
        }
        .chinese-text {
          font-size: 28px;
          color: var(--accent-primary);
          font-family: var(--font-heading);
        }
        .vision-description {
          font-size: 18px;
          color: var(--text-secondary);
          max-width: 700px;
          margin: 0 auto 60px;
          line-height: 1.8;
          text-align: center;
        }
        .duality-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 32px;
          max-width: 900px;
          margin: 0 auto;
        }
        .duality-card {
          padding: 40px;
          border-radius: 20px;
          text-align: center;
        }
        .duality-light {
          background: linear-gradient(135deg, rgba(0, 255, 213, 0.1) 0%, rgba(0, 255, 213, 0.05) 100%);
          border: 1px solid rgba(0, 255, 213, 0.2);
        }
        .duality-dark {
          background: linear-gradient(135deg, rgba(255, 107, 53, 0.1) 0%, rgba(255, 107, 53, 0.05) 100%);
          border: 1px solid rgba(255, 107, 53, 0.2);
        }
        .duality-icon {
          font-size: 48px;
          margin-bottom: 16px;
        }
        .duality-card h3 {
          font-size: 24px;
          margin-bottom: 12px;
        }
        .duality-card p {
          color: var(--text-secondary);
          font-size: 15px;
        }
        .duality-light h3 { color: var(--accent-primary); }
        .duality-dark h3 { color: var(--accent-warm); }

        .secuhub {
          padding: 120px 0;
          background: linear-gradient(180deg, var(--bg-secondary) 0%, var(--bg-primary) 100%);
          position: relative;
          overflow: hidden;
        }
        .secuhub::before {
          content: '';
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, transparent 70%);
          pointer-events: none;
        }
        .secuhub-description {
          font-size: 18px;
          color: var(--text-secondary);
          max-width: 800px;
          margin: 0 auto;
          line-height: 1.9;
          text-align: center;
        }

        .pillars {
          padding: 120px 0;
        }
        .pillars-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }
        .pillar-card {
          background: var(--bg-secondary);
          border: 1px solid var(--border-subtle);
          border-radius: 16px;
          padding: 32px 24px;
          text-align: center;
          transition: all 0.3s;
        }
        .pillar-card:hover {
          border-color: var(--accent-primary);
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(0, 255, 213, 0.1);
        }
        .pillar-icon {
          font-size: 40px;
          margin-bottom: 16px;
        }
        .pillar-card h3 {
          font-size: 20px;
          margin-bottom: 12px;
          color: var(--accent-primary);
        }
        .pillar-card p {
          font-size: 14px;
          color: var(--text-secondary);
          line-height: 1.6;
        }

        .features {
          padding: 120px 0;
          background: var(--bg-secondary);
        }
        .features-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        .feature-card {
          background: var(--bg-tertiary);
          border: 1px solid var(--border-subtle);
          border-radius: 16px;
          padding: 32px;
          position: relative;
          transition: all 0.3s;
        }
        .feature-card:hover {
          border-color: var(--accent-primary);
        }
        .feature-number {
          font-family: var(--font-heading);
          font-size: 48px;
          font-weight: 700;
          color: var(--border-subtle);
          position: absolute;
          top: 16px;
          right: 24px;
        }
        .feature-card h3 {
          font-size: 20px;
          margin-bottom: 12px;
          padding-right: 60px;
        }
        .feature-card p {
          font-size: 14px;
          color: var(--text-secondary);
          line-height: 1.6;
        }

        .testimonials {
          padding: 120px 0;
        }
        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        .testimonial-card {
          background: var(--bg-secondary);
          border: 1px solid var(--border-subtle);
          border-radius: 16px;
          padding: 32px;
        }
        .quote {
          font-size: 16px;
          line-height: 1.7;
          color: var(--text-secondary);
          margin-bottom: 24px;
          font-style: italic;
        }
        .author {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .author-avatar {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          color: var(--bg-primary);
        }
        .author-name {
          font-weight: 600;
          font-size: 15px;
        }
        .author-role {
          font-size: 13px;
          color: var(--text-muted);
        }

        .cta {
          padding: 120px 0;
          background: var(--bg-secondary);
        }
        .cta-content {
          text-align: center;
          max-width: 600px;
          margin: 0 auto;
        }
        .cta h2 {
          font-size: 40px;
          margin-bottom: 16px;
        }
        .cta p {
          color: var(--text-secondary);
          margin-bottom: 32px;
        }
        .cta-form {
          display: flex;
          gap: 12px;
          max-width: 450px;
          margin: 0 auto;
        }
        .cta-form input {
          flex: 1;
          padding: 14px 20px;
          background: var(--bg-tertiary);
          border: 1px solid var(--border-subtle);
          border-radius: 8px;
          color: var(--text-primary);
          font-size: 16px;
        }
        .cta-form input:focus {
          outline: none;
          border-color: var(--accent-primary);
        }
        .cta-form input::placeholder {
          color: var(--text-muted);
        }

        .footer {
          padding: 80px 0 40px;
          border-top: 1px solid var(--border-subtle);
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          gap: 48px;
          margin-bottom: 48px;
        }
        .footer-brand p {
          color: var(--text-secondary);
          font-size: 14px;
          margin-top: 16px;
          max-width: 280px;
        }
        .footer-links h4 {
          font-size: 14px;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 20px;
          color: var(--text-muted);
        }
        .footer-links a {
          display: block;
          color: var(--text-secondary);
          font-size: 14px;
          margin-bottom: 12px;
          transition: color 0.2s;
        }
        .footer-links a:hover {
          color: var(--accent-primary);
        }
        .footer-bottom {
          text-align: center;
          padding-top: 32px;
          border-top: 1px solid var(--border-subtle);
        }
        .footer-bottom p {
          color: var(--text-muted);
          font-size: 13px;
        }
        .footer-github {
          display: flex;
          justify-content: center;
          margin-top: 16px;
        }
        .footer-github a {
          color: var(--text-secondary);
          font-size: 14px;
          transition: color 0.2s;
        }
        .footer-github a:hover {
          color: var(--accent-primary);
        }

        /* Cookie Banner */
        .cookie-banner {
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          background: var(--bg-secondary);
          border-top: 1px solid var(--border-subtle);
          padding: 16px 24px;
          animation: slideUp 0.3s ease-out;
        }
        @keyframes slideUp {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
        .cookie-content {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
        }
        .cookie-content p {
          color: var(--text-secondary);
          font-size: 14px;
          margin: 0;
        }
        .cookie-content a {
          color: var(--accent-primary);
        }
        .cookie-btn {
          background: var(--accent-primary);
          color: var(--bg-primary);
          border: none;
          padding: 10px 24px;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          white-space: nowrap;
        }
        .cookie-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 255, 213, 0.3);
        }

        @media (max-width: 1024px) {
          .pillars-grid { grid-template-columns: repeat(2, 1fr); }
          .features-grid { grid-template-columns: repeat(2, 1fr); }
          .testimonials-grid { grid-template-columns: repeat(2, 1fr); }
          .footer-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 768px) {
          .nav-links { display: none; }
          .hero-title { font-size: 40px; }
          .hero-subtitle { font-size: 20px; }
          .hero-ctas { flex-direction: column; }
          .duality-grid { grid-template-columns: 1fr; }
          .pillars-grid { grid-template-columns: 1fr; }
          .features-grid { grid-template-columns: 1fr; }
          .testimonials-grid { grid-template-columns: 1fr; }
          .cta-form { flex-direction: column; }
          .footer-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </main>
  );
}
