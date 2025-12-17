# 🚀 React Tailwind v4 Hero UI Starter

<div align="center">

![React](https://img.shields.io/badge/React-19.2.3-61DAFB?style=for-the-badge&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css)
![Hero UI](https://img.shields.io/badge/Hero_UI-v3-000000?style=for-the-badge)
![Vite](https://img.shields.io/badge/Vite-7.3.0-646CFF?style=for-the-badge&logo=vite)

_A modern, production-ready React starter template featuring the latest technologies_

</div>

---

## ✨ Overview

This starter template provides a solid foundation for building modern React applications with cutting-edge technologies. It combines the power of **React 19**, **Tailwind CSS v4**, and **Hero UI v3** to deliver a seamless development experience with beautiful, accessible components.

### 🎯 Key Features

- **⚡ Lightning Fast**: Powered by Vite for instant hot module replacement and optimized builds
- **🌙 Dark Mode Ready**: Built-in dark mode support with smooth transitions
- **📱 Responsive Design**: Mobile-first approach with Tailwind CSS utilities
- **🎨 Beautiful Components**: Pre-styled Hero UI components that work out of the box
- **🔧 TypeScript Support**: Full TypeScript configuration for better development experience
- **🚀 Modern React**: Leveraging React 19 features and concurrent rendering
- **📦 Optimized Bundle**: Tree-shaking and code splitting for production builds

## 🛠️ Tech Stack

| Technology                                                                                                   | Version       | Description                           |
| ------------------------------------------------------------------------------------------------------------ | ------------- | ------------------------------------- |
| ![React](https://img.shields.io/badge/React-19.2.3-61DAFB?style=flat-square&logo=react)                      | 19.2.3        | Latest React with concurrent features |
| ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=flat-square&logo=tailwind-css)     | v4.1.18       | Next-generation utility-first CSS     |
| ![Hero UI](https://img.shields.io/badge/Hero_UI-v3-000000?style=flat-square)                                 | v3.0.0-beta.2 | Beautiful, accessible UI components   |
| ![Vite](https://img.shields.io/badge/Vite-7.3.0-646CFF?style=flat-square&logo=vite)                          | 7.3.0         | Fast build tool and dev server        |
| ![React Router](https://img.shields.io/badge/React_Router-7.10.1-CA4245?style=flat-square&logo=react-router) | 7.10.1        | Declarative routing for React         |

## 🚀 Quick Start

### Prerequisites

- Node.js (version 19 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/ezoltech/react-tailwindv4-heroui-starter.git
   cd react-tailwindv4-heroui-starter
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**

   Navigate to `http://localhost:5173` to see your app running!

## 📁 Project Structure

```
react-tailwindv4-heroui-starter/
├── public/
│   └── vite.svg
├── src/
│   ├── assets/
│   │   └── react.svg
│   ├── components/          # Reusable UI components
│   ├── App.jsx             # Main App component
│   ├── App.css             # App-specific styles
│   ├── index.css           # Global styles and Tailwind imports
│   └── main.jsx            # Application entry point
├── index.html              # HTML template
├── package.json            # Dependencies and scripts
├── vite.config.js          # Vite configuration
└── README.md               # Project documentation
```

## 🎨 Customization

### Styling

This template uses Tailwind CSS v4 for styling. Customize the design by:

1. Modifying Tailwind configuration in `tailwind.config.js` (if you add one)
2. Updating CSS variables in `src/index.css`
3. Using Hero UI's theming system for component customization

### Components

Hero UI components are ready to use. Import and customize them:

```jsx
import { Button, Card, Input } from "@heroui/react";

function MyComponent() {
  return (
    <Card className="p-6">
      <Input placeholder="Enter your text" />
      <Button color="primary">Submit</Button>
    </Card>
  );
}
```

## 📜 Available Scripts

| Command           | Description              |
| ----------------- | ------------------------ |
| `npm run dev`     | Start development server |
| `npm run build`   | Build for production     |
| `npm run preview` | Preview production build |
| `npm run lint`    | Run ESLint               |

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [React](https://reactjs.org/) - A JavaScript library for building user interfaces
- [Tailwind CSS](https://tailwindcss.com/) - A utility-first CSS framework
- [Hero UI](https://heroui.com/) - Beautiful, modern React components
- [Vite](https://vitejs.dev/) - Next generation frontend tooling
- [Lucide React](https://lucide.dev/) - Beautiful & consistent icon toolkit

---

<div align="center">

**Made with ❤️ using React, Tailwind CSS, and Hero UI**

[⭐ Star this repo](https://github.com/yourusername/react-tailwindv4-heroui-starter/stargazers) if you found it helpful!

</div>
