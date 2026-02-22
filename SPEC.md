# SecuClaw Website Specification

## Project Overview

**Project Name:** SecuClaw Official Website  
**Domain:** secuclaw.com  
**Type:** Marketing/Promotional Website  
**Core Purpose:** Introduce SecuClaw - the next-generation intelligent security operating system that provides "all-perspective" security decision-making capabilities.  
**Target Users:** Security professionals, IT leaders, business executives, legal/compliance teams, and organizations seeking holistic security solutions.

---

## UI/UX Specification

### Design Philosophy

> "在安全领域，不存在绝对的正邪之分，只有视角的不同"  
> "In security, there is no absolute good or evil, only different perspectives."

The design embodies the duality concept - light and shadow, offense and defense, law and technology. Unlike generic security products that use defensive/blue aesthetics, SecuClaw embraces its "claw" nature - sharp, decisive, dual-natured.

### Color Palette

```css
:root {
  /* Primary - Deep Dark */
  --bg-primary: #0a0a0f;
  --bg-secondary: #12121a;
  --bg-tertiary: #1a1a25;
  
  /* Accent - Electric Cyan (contrast to typical security blue) */
  --accent-primary: #00ffd5;
  --accent-secondary: #00b8a3;
  --accent-glow: rgba(0, 255, 213, 0.15);
  
  /* Warm Accent - Signal Orange (for balance) */
  --accent-warm: #ff6b35;
  --accent-warm-glow: rgba(255, 107, 53, 0.15);
  
  /* Text */
  --text-primary: #ffffff;
  --text-secondary: #a0a0b0;
  --text-muted: #606070;
  
  /* Border/Divider */
  --border-subtle: rgba(255, 255, 255, 0.08);
  --border-active: rgba(0, 255, 213, 0.3);
}
```

### Typography

- **Headings:** "JetBrains Mono" - monospace, tech-forward, distinctive
- **Body:** "Plus Jakarta Sans" - modern, readable, geometric
- **Accent/Code:** "Fira Code" - for technical elements

**Font Sizes:**
- Hero Title: 72px (desktop) / 40px (mobile)
- Section Title: 48px (desktop) / 32px (mobile)
- Subheading: 24px
- Body: 16px
- Small/Caption: 14px

### Layout Structure

**Responsive Breakpoints:**
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

**Page Sections (in order):**
1. Navigation Bar (sticky)
2. Hero Section
3. Core Vision Section (The "全视角" Concept)
4. Four Pillars (法律、安全、IT、业务)
5. Features/Capabilities
6. Social Proof (Testimonials/Testimony)
7. Call to Action
8. Footer

### Visual Effects

- **Background:** Subtle grid pattern with animated gradient orbs
- **Glow Effects:** Cyan accent glows on interactive elements
- **Claw Motif:** Subtle claw/scratch mark visual elements in backgrounds
- **Transitions:** Smooth 300ms ease-out transitions
- **Scroll Animations:** Fade-up reveals on scroll

---

## Component Specification

### 1. Navigation Bar

- **Layout:** Fixed top, blur backdrop
- **Left:** Logo (SecuClaw wordmark + claw icon)
- **Center:** Navigation links (Vision, Features, About, Contact)
- **Right:** Language selector dropdown + CTA button "Get Started"
- **Mobile:** Hamburger menu with slide-out drawer

### 2. Hero Section

- **Headline:** "全视角安全决策" (All-Perspective Security Decisions)
- **Subheadline:** "打造下一代智能安全操作系统" (Building the Next-Gen Intelligent Security OS)
- **Description:** Brief 2-sentence description of the vision
- **CTA Buttons:** 
  - Primary: "探索未来" (Explore the Future) - links to vision section
  - Secondary: "查看演示" (View Demo) - placeholder for demo
- **Visual:** Abstract claw/grid animation in background

### 3. Core Vision Section

- **Title:** "视角决定认知，认知决定决策" (Perspective Determines Perception, Perception Determines Decision)
- **Content:** Explain the core philosophy - security needs multi-perspective thinking
- **Visual:** Split screen - "光明" (Light/Defense) vs "黑暗" (Dark/Offense) visual metaphor
- **Layout:** Centered text with decorative elements

### 4. Four Pillars Section

**Four capability pillars displayed as cards:**

1. **法律 (Legal)**
   - Icon: Scale/balance
   - Description: Compliance assessment, legal risk analysis
   
2. **安全 (Security)**
   - Icon: Shield
   - Description: Threat detection, vulnerability assessment
   
3. **IT (Technology)**
   - Icon: Circuit/tech
   - Description: Technical architecture, system hardening
   
4. **业务 (Business)**
   - Icon: Chart/growth
   - Description: Business impact, risk vs reward analysis

- **Layout:** 2x2 grid (desktop), single column (mobile)
- **Interaction:** Hover effect with glow border

### 5. Features Section

- **Layout:** Alternating text + visual sections
- **Features to highlight:**
  1. Multi-perspective analysis engine
  2. Offensive & defensive simulation
  3. Legal compliance integration
  4. Business risk quantification
  5. Real-time threat intelligence
  6. Customizable decision frameworks

### 6. Social Proof Section

- **Title:** "安全从业者如是说" (What Security Professionals Say)
- **Content:** 3 placeholder testimonials
- **Layout:** Horizontal scrolling cards (desktop), stacked (mobile)

### 7. Call to Action Section

- **Headline:** "开启您的全视角安全之旅" (Start Your All-Perspective Security Journey)
- **Subtext:** Join the waitlist / Get early access
- **CTA:** Email input + Submit button

### 8. Footer

- **Columns:**
  1. Logo + brief description
  2. Product links
  3. Company links
  4. Social links
- **Bottom:** Copyright + legal links

---

## Internationalization (i18n)

### Supported Languages

| Code | Language | Native Name |
|------|----------|-------------|
| en | English | English |
| zh | Chinese (Simplified) | 简体中文 |
| ja | Japanese | 日本語 |
| ko | Korean | 한국어 |
| es | Spanish | Español |
| de | German | Deutsch |

### Translation Keys Structure

```
{
  "nav": { "vision", "features", "about", "contact", "getStarted" },
  "hero": { "title", "subtitle", "description", "ctaExplore", "ctaDemo" },
  "vision": { "title", "subtitle", "lightTitle", "lightDesc", "darkTitle", "darkDesc" },
  "pillars": { "title", "legal", "security", "it", "business" },
  "features": { ... },
  "cta": { "title", "subtitle", "placeholder", "button" },
  "footer": { ... }
}
```

---

## Technical Specification

### Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** CSS Modules + CSS Variables
- **i18n:** next-intl
- **Animations:** Framer Motion
- **Deployment Target:** Vercel-ready

### Project Structure

```
secuclaw_web/
├── app/
│   ├── [locale]/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   └── layout.tsx
├── components/
│   ├── Navbar/
│   ├── Hero/
│   ├── Vision/
│   ├── Pillars/
│   ├── Features/
│   ├── Testimonials/
│   ├── CTA/
│   └── Footer/
├── messages/
│   ├── en.json
│   ├── zh.json
│   ├── ja.json
│   ├── ko.json
│   ├── es.json
│   └── de.json
├── public/
│   └── (static assets)
├── next.config.js
├── package.json
└── tsconfig.json
```

---

## Acceptance Criteria

1. ✅ Website loads without errors
2. ✅ All sections render correctly on desktop and mobile
3. ✅ Language switcher changes all visible text
4. ✅ Hover effects and animations work smoothly
5. ✅ No console errors (error level)
6. ✅ Lighthouse accessibility score > 80
7. ✅ All text is properly translated in each language
8. ✅ Visual design matches the dark theme + cyan accent specification
