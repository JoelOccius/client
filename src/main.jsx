/*import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)*/

/*import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { LanguageProvider } from './i18n/LanguageContext.jsx';
import "./index.css";  // 👉 Tailwind la
import "./i18n";


ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    
    <BrowserRouter>
    <LanguageProvider> 
      <App />
    </LanguageProvider>  
    </BrowserRouter>
  
  </React.StrictMode>
);*/

// client/src/main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App";
import { LanguageProvider } from "./i18n/LanguageContext.jsx";
import "./index.css";
import "./i18n";

// Kreye router la, mete App kòm rasin (catch-all path),
// epi OPT-IN future flags yo pou retire avètisman yo.
const router = createBrowserRouter(
  [
    {
      path: "/*",
      element: (
        <LanguageProvider>
          <App />
        </LanguageProvider>
      ),
    },
  ],
  {
    future: {
      v7_startTransition: true,
      v7_relativeSplatPath: true,
    },
  }
);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);


