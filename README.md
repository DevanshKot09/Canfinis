# CanFinis Therapeutics - Official Web Platform

![Next.js](https://img.shields.io/badge/Next.js-16.2.10-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19.2.4-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![CSS3](https://img.shields.io/badge/Styling-Vanilla_CSS_&_Design_Tokens-1572B6?style=for-the-badge&logo=css3&logoColor=white)

---

## 🧬 Overview

**CanFinis Therapeutics** is a cutting-edge biotechnology start-up based in Kolkata, India. Founded by globally recognized technology experts, serial entrepreneurs, and clinical oncologists, CanFinis is dedicated to pioneering **Ex Vivo Platforms** and **Solid Tumor CAR-T Cell Therapies**.

This repository contains the source code for the official, high-performance web platform of CanFinis Therapeutics. Built using **Next.js 16 (App Router)**, **React 19**, and **TypeScript**, the site features modern dark-mode glassmorphism aesthetics, fluid micro-interactions, responsive scientific pipeline visualizations, and comprehensive team portfolios.

---

## ✨ Key Features & Highlights

### 🔬 Scientific Pipeline & Technology Showcase
- **Ex Vivo Tumor Microenvironment (TME) Platform**: Dynamic visual representation of ex vivo patient-derived tumor models for precision drug screening.
- **Solid Tumor CAR-T Pipeline**: Interactive stage progression tracker highlighting preclinical candidate development, target validation, and therapeutic innovations.
- **Biomarker & Drug Discovery Services**: Detailed breakdown of contract research, assay services, and clinical translation solutions.

### 👥 Leadership & Scientific Advisory Board
- Comprehensive profiles of scientific co-founders, advisory board members, and clinical leads.
- Interactive modal dialogs with rich executive bios, research citations, and academic background cards.

### 🎨 Premium Dark Aesthetic & UI/UX Design
- **Custom Design System**: Structured around CSS Custom Properties (`globals.css`), HSL color tokens, and smooth glow-shimmer gradients.
- **ScrollReveal Animations**: Custom React intersection observer hooks (`ScrollReveal.tsx`) powering bidirectional scroll transitions and staggered entrance animations.
- **Responsive Layout**: Pixel-perfect responsive design tailored for mobile devices, tablets, and ultra-wide desktop monitors.
- **Interactive Modals & Announcement Bar**: Non-intrusive notification banner and smooth modal popups for contact and team bios.

---

## 🛠️ Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | [Next.js 16.2](https://nextjs.org/) (App Router) |
| **UI Library** | [React 19](https://react.dev/) |
| **Language** | [TypeScript 5](https://www.typescriptlang.org/) |
| **Styling** | Vanilla CSS3 with Design System Tokens (`globals.css`) |
| **Icons & SVGs** | Clean inline vector icons & optimized assets |
| **Linting & Quality** | ESLint 9 + `eslint-config-next` |

---

## 📁 Repository Structure

```text
Canfinis_Site/
├── app/                        # Next.js App Router Page Routes
│   ├── canfinis-pipeline/     # Interactive Scientific Pipeline page
│   │   └── page.tsx
│   ├── team/                  # Team & Scientific Advisory Board page
│   │   └── page.tsx
│   ├── globals.css            # Core Design System, CSS Variables & Keyframes
│   ├── icon.png               # Web Favicon & Brand Icon
│   ├── layout.tsx             # Root Layout with Font & Metadata Configuration
│   └── page.tsx               # Homepage with Brand Story, Services & Stats
├── components/                 # Modular UI Components
│   ├── AnnouncementBar.tsx    # Dismissible Header Announcement Banner
│   ├── ContactSection.tsx     # Contact & Inquiry Form Component
│   ├── Footer.tsx             # Global Site Footer & Links
│   ├── HeroSection.tsx        # Dynamic Hero Banner with Particle Shimmer
│   ├── Navbar.tsx             # Sticky Glassmorphism Header Navigation
│   ├── PipelineSection.tsx    # Home Page Pipeline Teaser Component
│   ├── ScrollReveal.tsx       # Intersection Observer Scroll Animation Hook
│   ├── ServicesSection.tsx    # Services Grid Component
│   ├── StatsSection.tsx       # Company Impact & Platform Statistics
│   └── TeamSection.tsx        # Comprehensive Team Grid & Modal Dialogs
├── public/                     # Static Assets (Images, Team Photos, Backgrounds)
│   ├── hero-bg-canfinis.png
│   ├── Dr. Pinaki Roy.png
│   ├── maloy-ghosh.png
│   ├── badal-sahu.png
│   ├── deepak-rakheja.png
│   └── Davarpan Mitra.png
├── next.config.ts             # Next.js Configuration
├── package.json               # Project Dependencies & Scripts
├── tsconfig.json              # TypeScript Compiler Options
└── README.md                  # Project Documentation
```

---

## 🚀 Getting Started

Follow these steps to set up and run the project locally on your machine.

### Prerequisites
Make sure you have Node.js (v18.0 or higher) and npm installed:
- [Node.js Download](https://nodejs.org/)

### 1. Clone the Repository
```bash
git clone https://github.com/DevanshKot09/Canfinis.git
cd Canfinis
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### 4. Build for Production
To create an optimized production build:
```bash
npm run build
```

To run the production build locally:
```bash
npm run start
```

---

## 📄 License & Attribution

© **CanFinis Therapeutics**. All rights reserved.  
Confidential and proprietary property of CanFinis Therapeutics, Kolkata, West Bengal, India.

For inquiries, scientific collaboration, or investor relations, please visit [CanFinis Therapeutics](https://github.com/DevanshKot09/Canfinis).
