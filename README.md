# Cinematic Java Developer Portfolio

<div align="center">

![Portfolio Banner](https://img.shields.io/badge/Portfolio-Live-A83232?style=for-the-badge)

**A high-fidelity, interactive portfolio showcasing backend expertise through cinematic frontend experiences.**

[View Live Project](https://valletivarish.github.io/portfolio/) • [Explore Source Code](https://github.com/valletivarish/portfolio)

</div>

---

## Overview

This portfolio serves as a comprehensive showcase of backend engineering capabilities, presented through a modern and immersive interface. It transcends the traditional static portfolio, offering a journey through system architecture and clean code principles.

### Key Features

- **Cinematic Loading Sequence** - A focus-driven introductory sequence implemented with Framer Motion to establish an engineering-centric tone.
- **Orchestrated Motion** - Physics-based timeline reveals and smooth transitions managed via GSAP ScrollTrigger.
- **Interactive Command Line Interface** - A custom terminal emulation in the contact section, allowing developers to interact with the profile through commands.
- **Visual Fidelity** - Implementation of film-grain overlays and subtle feedback loops for a refined user experience.
- **Adaptive Architecture** - Fully responsive design ensures consistency across high-resolution displays and mobile devices.

---

## Technology Stack

### Backend Expertise
- **Languages** - Java (Versions 8, 11, 17, 21)
- **Frameworks** - Spring Boot, Spring Security, Spring Data JPA
- **Messaging & Event Streaming** - Apache Kafka, RabbitMQ
- **Persistence & Caching** - MySQL, PostgreSQL, MongoDB, Redis
- **Infrastructure & DevOps** - AWS (S3, EC2, Lambda), Docker, Kubernetes

### Frontend Implementation
- **Core Library** - React 18.3 with TypeScript
- **Styling** - Tailwind CSS and Vanilla CSS
- **Animation Orchestration** - GSAP (ScrollTrigger) and Framer Motion
- **Build Tooling** - Vite and ESLint

---

## Architectural Structure

The project follows a modular component-based architecture:

```bash
portfolio/
├── src/
│   ├── components/
│   │   ├── LoadingIntro.tsx      # Cinematic introductory sequence
│   │   ├── HeroSection.tsx       # Entrance and scatter animation logic
│   │   ├── AboutSection.tsx      # Narrated sticky-scroll journey implementation
│   │   ├── ExperienceSection.tsx # Physics-based timeline reveal logic
│   │   ├── ProjectsSection.tsx   # Structural case study presentation
│   │   └── ContactSection.tsx    # Interactive terminal CLI emulation
│   ├── App.tsx                    # Global orchestration and state management
│   └── index.css                  # Design tokens and visual filters
```

---

## Getting Started

### Prerequisites
- Node.js (Version 18 or higher)
- Git

### Installation and Deployment

1. **Clone the Repository**
   ```bash
   git clone https://github.com/valletivarish/portfolio.git
   cd portfolio
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Initialize Development Environment**
   ```bash
   npm run dev
   ```

The application will be accessible via the local development server URL provided in the terminal.

---

<div align="center">

**Copyright © 2026 Varish Valleti**  
*Where logic meets elegance.*

---

**Built with React, TypeScript, and Tailwind CSS**

</div>
