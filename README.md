# 👨‍💻 Camila Vertiz Asmat - Professional Portfolio

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![Firebase](https://img.shields.io/badge/firebase-%23039BE5.svg?style=for-the-badge&logo=firebase)

A modern, bilingual (English/Spanish) web portfolio showcasing my experience as a Software Engineer and Full-Stack Developer. Built with React and Vite, featuring a premium glassmorphic interface and a custom "Verde Agua Pastel" dark aesthetic.

## ✨ Features

- **🌐 Bilingual Support**: Seamlessly toggle between English and Spanish using React states, instantly translating the entire curriculum without page reloads.
- **🎨 Premium UI/UX**: Designed with a bespoke, dark-mode "Verde Agua Pastel" (Pastel Sea-Green) palette utilizing CSS variables, soft box-shadows, and elegant glassmorphism.
- **🪄 Animations**: Uses `framer-motion` for smooth, staggering scroll reveals and background blob animations to keep the interface feeling dynamic and alive.
- **🛡️ Bot Protection**: Private contact details purposefully omitted or obfuscated via Javascript event-handlers to prevent email-scraping scripts and spam bots.
- **🚀 CI/CD Ready**: Configured explicitly for single-page application zero-downtime deployment through Firebase Hosting.

## 🛠️ Technology Stack

- **Core**: HTML5, Vanilla CSS3, Javascript (ES6+)
- **Framework & Build Tools**: [React](https://react.dev/) 18, [Vite](https://vitejs.dev/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Hosting**: [Firebase Hosting](https://firebase.google.com/products/hosting)

## 💻 Running the Project Locally

If you'd like to run or edit this portfolio locally, just clone the repository and start the development server.

```bash
# Clone the repository
git clone https://github.com/Camila-Vertiz/Camila-Vertiz-Portafolio.git

# Navigate into the project folder
cd Camila-Vertiz-Portafolio

# Install all dependencies
npm install

# Start the Vite development server!
npm run dev -- --open
```

## 🚀 Firebase Deployment

This project includes a `firebase.json` properly mapped for deploying the `dist` folder as an SPA (Single Page Application).

```bash
# 1. Build the production files
npm run build

# 2. Login to your Firebase account
npx firebase login

# 3. Deploy straight to Firebase Hosting!
npx firebase deploy
```

---

*Designed and engineered by [Camila Vertiz Asmat](https://www.linkedin.com/in/camila-vertiz).*
