import { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import {
  SunIcon,
  MoonIcon,
  CodeIcon,
  RocketIcon,
  SparklesIcon,
} from "lucide-react";
function App() {
  const [darkMode, setDarkMode] = useState(() => {
    return (
      localStorage.getItem("darkMode") === "true" ||
      window.matchMedia("(prefers-color-scheme: dark)").matches
    );
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  // Check if we're on the home page to show landing content
  const isHomePage = window.location.pathname === "/";

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-gray-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
      <nav className="border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <RocketIcon className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
              <span className="ml-2 text-xl font-bold text-gray-900 dark:text-white">
                React Starter
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={toggleDarkMode}
                className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                aria-label="Toggle dark mode"
              >
                {darkMode ? (
                  <SunIcon className="h-6 w-6" />
                ) : (
                  <MoonIcon className="h-6 w-6" />
                )}
              </button>
              <a
                href="https://github.com/yourusername/react-starter"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                <CodeIcon className="h-5 w-5 mr-2" />
                GitHub
              </a>
            </div>
          </div>
        </div>
      </nav>

      {isHomePage ? (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="text-center">
            <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 dark:text-white sm:text-5xl md:text-6xl">
              <span className="block">Modern React Development</span>
              <span className="block text-indigo-600 dark:text-indigo-400">
                Made Simple
              </span>
            </h1>
            <p className="mt-3 max-w-md mx-auto text-base text-gray-500 dark:text-gray-400 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
              Start building exceptional web applications with our optimized
              React starter template. Powered by React 19, Tailwind CSS v4, and
              Hero UI v3.
            </p>
            <div className="mt-10 flex justify-center">
              <div className="rounded-md shadow">
                <a
                  href="#get-started"
                  className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 md:py-4 md:text-lg md:px-10"
                >
                  Get started
                </a>
              </div>
              <div className="ml-3 rounded-md shadow">
                <a
                  href="#learn-more"
                  className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-indigo-600 bg-white hover:bg-gray-50 dark:bg-gray-800 dark:text-indigo-400 dark:hover:bg-gray-700 md:py-4 md:text-lg md:px-10"
                >
                  Learn more
                </a>
              </div>
            </div>
          </div>

          <div className="mt-24">
            <h2 className="text-center text-3xl font-extrabold text-gray-900 dark:text-white">
              Key Features
            </h2>
            <div className="mt-12 grid gap-8 grid-cols-1 md:grid-cols-3">
              {[
                {
                  title: "React 19.2.3",
                  description:
                    "Leverage the latest React features with full bug fixes and performance improvements.",
                  icon: (
                    <CodeIcon className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
                  ),
                },
                {
                  title: "Tailwind CSS v4",
                  description:
                    "Next-generation utility-first CSS framework for rapid UI development.",
                  icon: (
                    <SparklesIcon className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
                  ),
                },
                {
                  title: "Hero UI v3",
                  description:
                    "Beautiful, accessible UI components that work seamlessly with React and Tailwind.",
                  icon: (
                    <RocketIcon className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
                  ),
                },
              ].map((feature, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg"
                >
                  <div className="flex justify-center items-center h-12 w-12 rounded-md bg-indigo-100 dark:bg-indigo-900 mx-auto">
                    {feature.icon}
                  </div>
                  <div className="mt-5">
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white text-center">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-base text-gray-500 dark:text-gray-400 text-center">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <Outlet />
      )}

      <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-500 dark:text-gray-400">
            © {new Date().getFullYear()} React Starter. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
