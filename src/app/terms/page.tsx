'use client';

import { useState } from 'react';
import Link from 'next/link';

const translations = {
  en: {
    nav: { home: "Home", terms: "Terms of Service", back: "← Back" },
    title: "Terms of Service",
    lastUpdated: "Last Updated",
    acceptance: "Acceptance of Terms",
    acceptanceText: "By accessing and using the SecuClaw website, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by these terms, please do not use this service.",
    services: "Description of Services",
    servicesText: "SecuClaw provides a next-generation intelligent security operating system designed to empower individuals and organizations with comprehensive security decision-making capabilities. The service includes AI-powered security analysis, multi-perspective threat assessment, and collaborative security tools.",
    intellectualProperty: "Intellectual Property Rights",
    intellectualPropertyText: "All content, features, and functionality of SecuClaw are owned by SecuClaw and are protected by international copyright, trademark, patent, trade secret, and other intellectual property laws. You may not copy, modify, distribute, sell, or lease any part of our service without prior written consent.",
    userObligations: "User Obligations",
    userObligationsText: "You agree to use the service only for lawful purposes and in accordance with these Terms. You agree not to: (a) Use the service in any way that violates any applicable law or regulation; (b) Attempt to gain unauthorized access to any part of the service; (c) Transmit any viruses, worms, or other harmful materials.",
    disclaimer: "Disclaimer of Warranties",
    disclaimerText: "THE SERVICE IS PROVIDED ON AN AS IS AND AS AVAILABLE BASIS. SECUCLAW MAKES NO WARRANTIES, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT. WE DO NOT WARRANT THAT THE SERVICE WILL BE UNINTERRUPTED OR ERROR-FREE.",
    limitation: "Limitation of Liability",
    limitationText: "IN NO EVENT SHALL SECUCLAW BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING OUT OF OR RELATED TO YOUR USE OF THE SERVICE. OUR TOTAL LIABILITY SHALL NOT EXCEED THE AMOUNT PAID BY YOU, IF ANY, FOR ACCESSING THE SERVICE.",
    indemnification: "Indemnification",
    indemnificationText: "You agree to indemnify, defend, and hold harmless SecuClaw and its officers, directors, employees, and agents from and against any claims, liabilities, damages, losses, or expenses arising out of your use of the service or violation of these Terms.",
    changes: "Changes to Terms",
    changesText: "We reserve the right to modify these Terms at any time. We will provide notice of material changes by posting the updated Terms on this page and updating the Last Updated date. Your continued use of the service after such changes constitutes acceptance of the new Terms.",
    termination: "Termination",
    terminationText: "We may terminate or suspend your access to the service immediately, without prior notice or liability, for any reason, including breach of these Terms. Upon termination, your right to use the service will immediately cease.",
    governingLaw: "Governing Law",
    governingLawText: "These Terms shall be governed by and construed in accordance with the laws of the jurisdiction in which SecuClaw operates, without regard to its conflict of law provisions. Any disputes shall be resolved through binding arbitration in accordance with applicable arbitration rules.",
    contactUs: "Contact Us",
    contactUsText: "If you have any questions about these Terms of Service, please contact us. We are committed to resolving any concerns about our terms and conditions.",
    copyright: "© 2026 SecuClaw. All rights reserved."
  },
  zh: {
    nav: { home: "首页", terms: "服务条款", back: "← 返回" },
    title: "服务条款",
    lastUpdated: "最后更新",
    acceptance: "接受条款",
    acceptanceText: "访问和使用 SecuClaw 网站即表示您接受并同意受本协议条款和规定的约束。如果您不同意遵守这些条款，请勿使用本服务。",
    services: "服务描述",
    servicesText: "SecuClaw 提供下一代智能安全操作系统，旨在赋予个人和组织全面的安全决策能力。该服务包括 AI 驱动的安全分析、多视角威胁评估和协作安全工具。",
    intellectualProperty: "知识产权",
    intellectualPropertyText: "SecuClaw 拥有本服务的所有内容、功能和特性，并受国际版权、商标、专利、商业秘密和其他知识产权法的保护。未经事先书面同意，您不得复制、修改、分售、出售或出租本服务的任何部分。",
    userObligations: "用户义务",
    userObligationsText: "您同意仅将本服务用于合法目的并遵守这些条款。您同意不会：(a) 以任何违反适用法律或法规的方式使用本服务；(b) 试图未经授权访问本服务的任何部分；(c) 传播任何病毒、蠕虫或其他有害材料。",
    disclaimer: "免责声明",
    disclaimerText:"本服务按「原样」和「可用」的基础提供。SECUCLAW 不提供任何明示或暗示的保证，包括但不限于对适销性、特定目的适用性和非侵权的暗示保证。我们不保证服务将不间断或无错误。",
    limitation: "责任限制",
    limitationText:"对于因您使用本服务或违反这些条款而导致的任何间接、偶发、特殊、后果性或惩罚性损害，SECUCLAW 概不负责。我们的总责任不应超过您为访问本服务所支付的金额（如果有）。",
    indemnification: "赔偿",
    indemnificationText:"您同意赔偿并保护 SecuClaw 及其高管、董事、员工和代理免受因您使用本服务或违反这些条款而产生的任何索赔、责任、损害、损失或费用。",
    changes: "条款变更",
    changesText:"我们保留随时修改这些条款的权利。我们将通过在本页面发布更新后的条款并更新最后更新日期来提供重大变更通知。在您继续使用本服务后，即表示您接受新条款。",
    termination: "终止",
    terminationText:"我们可能会立即终止或暂停您对本服务的访问，恕不另行通知或承担责任，包括任何违反这些条款的行为。终止后，您使用本服务的权利将立即终止。",
    governingLaw: "管辖法律",
    governingLawText:"这些条款应依据 SecuClaw 运营管辖区的法律进行解释和管辖，不考虑其法律冲突规定。任何争议应根据适用仲裁规则通过有约束力的仲裁解决。",
    contactUs: "联系我们",
    contactUsText:"如果您对这些服务条款有任何疑问，请联系我们。我们致力于解决有关条款和条件的任何疑虑。",
    copyright: "© 2026 SecuClaw. 保留所有权利。"
  }
};

export default function TermsPage() {
  const [lang, setLang] = useState('en');
  const t = translations[lang as keyof typeof translations] || translations.en;

  const sections = [
    { key: 'acceptance', icon: '📜' },
    { key: 'services', icon: '⚡' },
    { key: 'intellectualProperty', icon: '💡' },
    { key: 'userObligations', icon: '⚔️' },
    { key: 'disclaimer', icon: '⚠️' },
    { key: 'limitation', icon: '🔒' },
    { key: 'indemnification', icon: '🛡️' },
    { key: 'changes', icon: '📝' },
    { key: 'termination', icon: '🚫' },
    { key: 'governingLaw', icon: '⚖️' },
    { key: 'contactUs', icon: '📧' }
  ];

  return (
    <div className="terms-page">
      <nav className="navbar">
        <div className="container nav-container">
          <Link href="/" className="logo">
            <span className="logo-icon">◈</span>
            <span className="logo-text">SecuClaw</span>
          </Link>
          <div className="nav-actions">
            <Link href="/" className="back-button">{t.nav.back}</Link>
            <select 
              value={lang} 
              onChange={(e) => setLang(e.target.value)}
              className="lang-select"
            >
              <option value="en">English</option>
              <option value="zh">中文</option>
            </select>
          </div>
        </div>
      </nav>

      <main className="terms-content">
        <div className="container">
          <h1 className="terms-title">{t.title}</h1>
          <p className="terms-updated">{t.lastUpdated}: February 22, 2026</p>

          <div className="terms-grid">
            {sections.map((section, index) => (
              <div key={section.key} className="terms-card">
                <div className="terms-icon">{section.icon}</div>
                <div className="terms-section">
                  <h2>{(t as any)[section.key]}</h2>
                  <p>{(t as any)[`${section.key}Text`]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-bottom">
            <p>{t.copyright}</p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        .terms-page {
          min-height: 100vh;
          background: var(--bg-primary);
        }
        
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 100;
          background: rgba(10, 10, 15, 0.9);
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
        
        .back-button {
          color: var(--text-secondary);
          text-decoration: none;
          font-size: 14px;
          transition: color 0.2s;
        }
        
        .back-button:hover {
          color: var(--accent-primary);
        }
        
        .lang-select:focus {
          outline: none;
          border-color: var(--accent-primary);
        }
        
        .terms-content {
          padding: 120px 0 80px;
        }
        
        .terms-title {
          font-size: 48px;
          text-align: center;
          margin-bottom: 16px;
          background: linear-gradient(135deg, #fff, var(--accent-primary));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        
        .terms-updated {
          text-align: center;
          color: var(--text-secondary);
          margin-bottom: 48px;
        }
        
        .terms-grid {
          display: flex;
          flex-direction: column;
          gap: 24px;
          max-width: 800px;
          margin: 0 auto;
        }
        
        .terms-card {
          display: flex;
          gap: 20px;
          padding: 28px;
          background: var(--bg-secondary);
          border: 1px solid var(--border-subtle);
          border-radius: 16px;
          transition: all 0.3s;
        }
        
        .terms-card:hover {
          border-color: var(--accent-primary);
          transform: translateY(-2px);
        }
        
        .terms-icon {
          font-size: 32px;
          flex-shrink: 0;
        }
        
        .terms-section h2 {
          font-size: 20px;
          margin-bottom: 12px;
          color: var(--accent-primary);
        }
        
        .terms-section p {
          color: var(--text-secondary);
          line-height: 1.7;
          font-size: 15px;
        }
        
        .footer {
          padding: 40px 0;
          border-top: 1px solid var(--border-subtle);
        }
        
        .footer-bottom {
          text-align: center;
        }
        
        .footer-bottom p {
          color: var(--text-muted);
          font-size: 13px;
        }
        
        @media (max-width: 768px) {
          .terms-title {
            font-size: 32px;
          }
          
          .terms-card {
            flex-direction: column;
            gap: 12px;
          }
        }
      `}</style>
    </div>
  );
}
