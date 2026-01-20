# 🚀 Java Developer Portfolio

<div align="center">

![Portfolio Banner](https://img.shields.io/badge/Portfolio-Live-success?style=for-the-badge)
![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

**A modern, cinematic portfolio showcasing enterprise-grade Java development expertise**

[View Live Demo](#) • [Report Bug](#) • [Request Feature](#)

</div>

---

## ✨ Features

- 🎬 **Cinematic Loading Intro** - Smooth, sequential text animations with grain overlay
- 🎨 **Premium Design** - Dark theme with modern typography and micro-animations
- ⚡ **Performance Optimized** - Built with Vite for lightning-fast load times
- 📱 **Fully Responsive** - Seamless experience across all devices
- 🎯 **Auto-Scroll** - Intelligent 10-second auto-scroll after intro completion
- 🔒 **Scroll Lock** - Prevents scrolling during the loading sequence
- 🎭 **Framer Motion** - Buttery smooth animations and transitions
- 📊 **GSAP ScrollTrigger** - Advanced scroll-based animations

## 🛠️ Tech Stack

### Frontend
- **Framework:** React 18.3 with TypeScript
- **Build Tool:** Vite 6.0
- **Styling:** Tailwind CSS 3.4
- **Animations:** Framer Motion + GSAP
- **Fonts:** JetBrains Mono, Inter (Google Fonts)

### Development
- **Package Manager:** npm
- **Linting:** ESLint 9
- **Type Checking:** TypeScript 5.6

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm installed
- Git for version control

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/valletivarish/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   Navigate to http://localhost:5173
   ```

### Build for Production

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
portfolio/
├── src/
│   ├── components/
│   │   ├── LoadingIntro.tsx      # Cinematic intro animation
│   │   └── LandingSection.tsx    # Main landing content
│   ├── App.tsx                    # Main app with auto-scroll logic
│   ├── main.tsx                   # Application entry point
│   └── index.css                  # Global styles + Tailwind
├── public/                        # Static assets
├── index.html                     # HTML template
├── tailwind.config.js             # Tailwind configuration
├── tsconfig.json                  # TypeScript configuration
└── vite.config.ts                 # Vite configuration
```

## 🎨 Design Philosophy

This portfolio embodies a **calm, confident, engineering-focused** aesthetic:

- **Minimalist** - No clutter, just clean typography and purposeful animations
- **Cinematic** - Film-inspired grain overlay and smooth transitions
- **Professional** - Enterprise-grade feel suitable for Java development showcase
- **Modern** - Cutting-edge web technologies and design patterns

## 🎯 Key Components

### LoadingIntro
Sequential text animation with:
- Fade in/out transitions
- Centered typography
- Scroll locking during sequence
- Grain overlay effect

### LandingSection
Main content area featuring:
- GSAP ScrollTrigger animations
- Interactive buttons with Framer Motion
- Responsive layout
- Scroll indicator

### Auto-Scroll Feature
- Triggers after 10 seconds of inactivity
- Cancels on user interaction
- Smooth scroll behavior

## 📝 Customization

### Update Text Sequence
Edit `src/components/LoadingIntro.tsx`:
```typescript
const textSequence = [
  "Your first line.",
  "Your second line.",
  "Your third line.",
  "Scroll to begin"
];
```

### Modify Colors
Edit `tailwind.config.js` or use Tailwind utility classes directly in components.

### Adjust Timing
- **Text display duration:** Change `1500` in LoadingIntro.tsx
- **Auto-scroll delay:** Change `10000` in App.tsx

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Varish Valleti**
- GitHub: [@valletivarish](https://github.com/valletivarish)

---

<div align="center">

**Built with ❤️ using React, TypeScript, and Tailwind CSS**

⭐ Star this repo if you find it helpful!

</div>
