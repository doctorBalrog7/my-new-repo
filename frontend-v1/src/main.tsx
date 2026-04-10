import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import NavigationBar from "./components/navigationBar/navigationBar.tsx";
import { BrowserRouter } from 'react-router-dom';
import { initThemeColors } from "./theme/colors";

const menuItems = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "GitHub", href: "https://github.com/getItInGear", external: true}
];

initThemeColors();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <NavigationBar items={menuItems} />
      <App />
    </BrowserRouter>
  </StrictMode>,
);
