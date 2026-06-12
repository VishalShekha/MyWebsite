# 🚀 Terminal Portfolio Website

A modern, interactive developer portfolio built with a terminal-inspired UI. This project combines the aesthetics of a command-line interface with modern web technologies to create a unique and memorable portfolio experience.

---

## ✨ Features

### 🖥️ Terminal-Inspired Interface
- Retro terminal aesthetic with modern UX
- Monospace typography
- Blinking cursor animations
- Command-line inspired interactions
- Terminal window controls (minimize, maximize, close)

### 📂 Portfolio Sections
- Home – Interactive terminal introduction
- Experience – Professional timeline and achievements
- Education – File-system styled academic journey
- Certifications – Credential showcase
- Projects – Interactive project explorer
- Skills – Categorized technical expertise
- Resume – Downloadable CV and preview
- Contact – Terminal-style contact form
- More – Achievements, blogs, hackathons, and interests

### ⚡ Advanced Features
- Interactive command palette (`Ctrl + K`)
- Built-in terminal emulator
- Custom commands:
  ```bash
  help
  about
  projects
  skills
  experience
  resume
  contact
  clear
  ```
- Smooth page transitions
- Responsive design
- Dark mode terminal theme
- SEO optimized
- Accessibility friendly

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|----------|
| Next.js | React Framework |
| TypeScript | Type Safety |
| Tailwind CSS | Styling |
| Framer Motion | Animations |
| React Icons | Icons |
| Vercel | Deployment |

---

## 📸 Preview

```bash
> whoami
Your Name

> role
Software Engineer

> status
Available for opportunities
```

The portfolio mimics a real terminal environment while maintaining a professional and clean appearance.

---

## 📁 Project Structure

```text
terminal-portfolio/
│
├── public/
│   ├── images/
│   ├── favicon.ico
│   └── resume.pdf
│
├── src/
│   ├── app/
│   ├── components/
│   │   ├── Navbar/
│   │   ├── Terminal/
│   │   ├── Experience/
│   │   ├── Education/
│   │   ├── Certifications/
│   │   ├── Projects/
│   │   ├── Skills/
│   │   └── Contact/
│   │
│   ├── data/
│   ├── hooks/
│   ├── lib/
│   └── styles/
│
├── README.md
├── package.json
├── tsconfig.json
└── tailwind.config.ts
```

---

## 🚀 Getting Started

### Clone the Repository

```bash
git clone https://github.com/yourusername/terminal-portfolio.git
```

### Navigate to the Project

```bash
cd terminal-portfolio
```

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

---

## ⚙️ Customization

### Personal Information

Update your details inside:

```text
src/data/profile.ts
```

Example:

```typescript
export const profile = {
  name: "Your Name",
  role: "Software Engineer",
  location: "India",
  email: "you@example.com",
};
```

### Experience

Edit:

```text
src/data/experience.ts
```

### Projects

Edit:

```text
src/data/projects.ts
```

### Certifications

Edit:

```text
src/data/certifications.ts
```

### Resume

Replace:

```text
public/resume.pdf
```

with your own resume file.

---

## 🌐 Deployment

### Deploy on GitHub Actions

---

## 🎨 Design Philosophy

This portfolio is designed to:

- Showcase technical expertise through the interface itself.
- Create a memorable first impression.
- Blend developer culture with professional presentation.
- Provide an engaging experience for recruiters and visitors.
- Maintain accessibility and performance standards.

---

## 📈 Future Enhancements

- AI-powered terminal assistant
- Interactive coding challenges
- Real-time GitHub activity
- Blog integration
- Visitor analytics dashboard
- Multi-theme support
- Interactive project demos

---

## 🤝 Contributing

Contributions, suggestions, and improvements are welcome.

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to your branch
5. Open a Pull Request

---

## 👨‍💻 Author

**Vishal Shekha**
