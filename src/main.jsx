import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from "react-router-dom";

import './App.css';
import App from "./App.jsx";

import './Login.css';
import Login from "./Login.jsx";

import './SignUp.css'
import SignUp from './SignUp.jsx';

import Validacion from './Validacion.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/SignUp" element={<SignUp />} />
      </Routes>
    </BrowserRouter>  
  </StrictMode>
);
