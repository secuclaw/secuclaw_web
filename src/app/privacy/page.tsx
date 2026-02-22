'use client';

import { useState } from 'react';
import Link from 'next/link';

const translations = {
  en: {
    nav: { home: "Home", privacy: "Privacy Policy", back: "← Back" },
    title: "Privacy Policy",
    lastUpdated: "Last Updated",
    introduction: "Introduction",
    introductionText: "SecuClaw is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website.",
    dataCollection: "Data Collection",
    dataCollectionText: "<strong>Email Registration for Project Queue:</strong> When you voluntarily register your email address for our project waiting list or appointment booking, we collect only your email address. This is used solely to notify you when your project becomes available or to send you appointment-related information. We do not require any other personal information to use this service.",
    emailPurpose: "Purpose of Email Collection",
    emailPurposeText: "Your email is collected exclusively for the following purposes: (1) To place you in our project queue and notify you when your turn arrives; (2) To send you appointment confirmations and reminders; (3) To provide you with project-related updates. We do not use your email for marketing, advertising, or share it with third parties.",
    lawfulness: "Lawfulness of Processing",
    lawfulnessText: "We process your email address based on your explicit consent. By registering your email for the project queue, you consent to our collection and processing of your email address for the purposes stated above. You may withdraw your consent at any time by contacting us or using any unsubscribe option provided in our communications.",
    cookies: "Cookies",
    cookiesText: "Our website uses minimal cookies solely to remember your language preference and cookie consent status. These are essential for the proper functioning of the website and do not track your activity across other sites.",
    thirdParty: "Third-Party Services",
    thirdPartyText: "We do not share your email address with any third parties. Your information is stored securely and is accessible only to authorized SecuClaw personnel.",
    dataSecurity: "Data Security",
    dataSecurityText: "We implement appropriate technical and organizational security measures to protect your email address and any other information you provide. Data is encrypted in transit and at rest. <strong>Data Storage Location:</strong> Your email address and related data are stored on servers located in the United States. By using our services, you consent to the transfer of your data to and storage in the United States.",
    dataRetention: "Data Retention",
    dataRetentionText: "Your email address will be retained in our system for as long as necessary to fulfill the purposes for which it was collected, or until you request its deletion. If you request removal from the queue, your email will be deleted within 30 days.",
    childrenPrivacy: "Children's Privacy",
    childrenPrivacyText: "Our website is not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13.",
    userRights: "Your Rights",
    userRightsText: "Under applicable data protection laws (including GDPR), you have the right to: (1) Access your personal data; (2) Correct inaccurate data; (3) Request deletion of your data; (4) Object to processing; (5) Request data portability. To exercise these rights, please contact us.",
    contactUs: "Contact Us",
    contactUsText: "If you have any questions about this Privacy Policy or wish to exercise your data rights, please contact us. We are committed to resolving any concerns about our privacy practices.",
    copyright: "© 2026 SecuClaw. All rights reserved."
  },
  zh: {
    nav: { home: "首页", privacy: "隐私政策", back: "← 返回" },
    title: "隐私政策",
    lastUpdated: "最后更新",
    introduction: "简介",
    introductionText: "SecuClaw 致力于保护您的隐私。本隐私政策说明我们在您访问我们的网站时如何收集、使用、披露和保护您的信息。",
    dataCollection: "数据收集",
    dataCollectionText: "<strong>邮箱登记用于项目排队：</strong>当您自愿注册您的邮箱地址以加入我们的项目等待列表或预约时，我们仅收集您的邮箱地址。该信息仅用于在您的项目可用时通知您或向您发送与预约相关的信息。使用此服务不需要提供任何其他个人信息。",
    emailPurpose: "邮箱收集目的",
    emailPurposeText: "收集您的邮箱仅用于以下目的：(1) 将您加入项目排队并在轮到您时通知您；(2) 向您发送预约确认和提醒；(3) 向您提供项目相关更新。我们不会将您的邮箱用于营销、广告或与第三方共享。",
    lawfulness: "处理的合法性",
    lawfulnessText: "我们根据您的明确同意处理您的邮箱地址。注册项目排队即表示您同意我们收集和处理您的邮箱地址用于上述目的。您可以随时联系我们或使用我们通信中提供的任何取消订阅选项来撤回同意。",
    cookies: "Cookie",
    cookiesText: "我们的网站使用最少的 Cookie，仅用于记住您的语言偏好和 Cookie 同意状态。这些对网站的正常运行至关重要，不会跨站点跟踪您的活动。",
    thirdParty: "第三方服务",
    thirdPartyText: "我们不会与任何第三方共享您的邮箱地址。您的信息会得到安全存储，仅授权的 SecuClaw 人员可以访问。",
    dataSecurity: "数据安全",
    dataSecurityText: "我们实施适当的技术和组织安全措施来保护您的邮箱地址和您提供的任何其他信息。数据在传输和存储时均经过加密。<strong>数据存储地点：</strong>您的邮箱地址及相关数据存储在位于美国的服务器上。使用我们的服务即表示您同意将您的数据传输至并存储在美国。",
    dataRetention: "数据保留",
    dataRetentionText: "您的邮箱地址将在系统保留至实现收集目的所需的时间，或直到您要求删除。如果您要求退出排队，您的邮箱将在 30 天内删除。",
    childrenPrivacy: "儿童隐私",
    childrenPrivacyText: "我们的网站不面向 13 岁以下儿童。我们不会故意收集 13 岁以下儿童的个人信息。",
    userRights: "您的权利",
    userRightsText: "根据适用的数据保护法律（包括 GDPR），您有权：(1) 访问您的个人数据；(2) 更正不准确的数据；(3) 要求删除您的数据；(4) 反对处理；(5) 要求数据可携带性。如需行使这些权利，请联系我们。",
    contactUs: "联系我们",
    contactUsText: "如果您对本隐私政策有任何疑问或希望行使您的数据权利，请联系我们。我们致力于解决有关隐私惯例的任何疑虑。",
    copyright: "© 2026 SecuClaw. 保留所有权利。"
  }
};

export default function PrivacyPage() {
  const [lang, setLang] = useState('en');
  const t = translations[lang as keyof typeof translations] || translations.en;

  const sections = [
    { key: 'introduction', icon: '📋' },
    { key: 'dataCollection', icon: '🔒' },
    { key: 'emailPurpose', icon: '📧' },
    { key: 'lawfulness', icon: '⚖️' },
    { key: 'cookies', icon: '🍪' },
    { key: 'thirdParty', icon: '🔗' },
    { key: 'dataSecurity', icon: '🛡️' },
    { key: 'dataRetention', icon: '💾' },
    { key: 'childrenPrivacy', icon: '👶' },
    { key: 'userRights', icon: '✅' },
    { key: 'contactUs', icon: '📧' }
  ];

  return (
    <div className="privacy-page">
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

      <main className="privacy-content">
        <div className="container">
          <header className="privacy-header">
            <h1>{t.title}</h1>
            <p className="last-updated">{t.lastUpdated}: February 21, 2026</p>
          </header>

          <div className="privacy-sections">
            {sections.map((section) => (
              <section key={section.key} className="privacy-section">
                <h2>
                  <span className="section-icon">{section.icon}</span>
                  {t[section.key as keyof typeof t]}
                </h2>
                <p dangerouslySetInnerHTML={{ 
                  __html: t[section.key + 'Text' as keyof typeof t] || '' 
                }} />
              </section>
            ))}
          </div>

          <div className="gdpr-badge">
            <span className="badge-icon">✓</span>
            <span>{lang === 'en' ? 'GDPR Compliant' : '符合 GDPR 标准'}</span>
          </div>
        </div>
      </main>

      <footer className="footer">
        <div className="container">
          <p>{t.copyright}</p>
        </div>
      </footer>

      <style jsx>{`
        .privacy-page {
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
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
        }
        .logo {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
        }
        .logo-icon {
          font-size: 28px;
          color: var(--accent-primary);
        }
        .logo-text {
          font-family: var(--font-heading);
          font-size: 22px;
          font-weight: 700;
          background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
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
        .privacy-content {
          padding: 120px 24px 80px;
          max-width: 800px;
          margin: 0 auto;
        }
        .privacy-header {
          text-align: center;
          margin-bottom: 60px;
        }
        .privacy-header h1 {
          font-size: 48px;
          font-weight: 700;
          margin-bottom: 16px;
          background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .last-updated {
          color: var(--text-muted);
          font-size: 14px;
        }
        .privacy-sections {
          display: flex;
          flex-direction: column;
          gap: 40px;
        }
        .privacy-section {
          background: var(--bg-secondary);
          border: 1px solid var(--border-subtle);
          border-radius: 16px;
          padding: 32px;
        }
        .privacy-section h2 {
          font-size: 20px;
          font-weight: 600;
          margin-bottom: 16px;
          color: var(--accent-primary);
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .section-icon {
          font-size: 24px;
        }
        .privacy-section p {
          color: var(--text-secondary);
          line-height: 1.8;
          font-size: 15px;
        }
        .gdpr-badge {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          margin-top: 48px;
          padding: 16px 24px;
          background: rgba(0, 255, 213, 0.1);
          border: 1px solid rgba(0, 255, 213, 0.3);
          border-radius: 12px;
          color: var(--accent-primary);
          font-weight: 500;
        }
        .badge-icon {
          font-size: 20px;
        }
        .footer {
          padding: 32px 0;
          border-top: 1px solid var(--border-subtle);
          text-align: center;
        }
        .footer p {
          color: var(--text-muted);
          font-size: 14px;
        }
        @media (max-width: 768px) {
          .privacy-header h1 {
            font-size: 32px;
          }
          .privacy-section {
            padding: 24px;
          }
        }
      `}</style>
    </div>
  );
}
