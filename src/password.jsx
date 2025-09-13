import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Password.css'

export default function ForgotPassword() {
  const [email, setEmail] = useState('');

  const handleResetPassword = () => {
    console.log('Restablecer contraseña para:', email);
    alert(`Se ha enviado un enlace de restablecimiento a ${email} (simulado).`);
  };

  return (
    <div className="forgot-wrapper">
      <motion.div
        className="forgot-container"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
      >
        <div className="icon-circle">
          <Lock className="lock-icon" />
        </div>
        <h1>¿Problemas para iniciar sesión?</h1>
        <p>Ingresa tu correo electrónico y te enviaremos un enlace para restablecer tu contraseña.</p>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button
          onClick={handleResetPassword}
          disabled={!email.trim()}
          className={email.trim() ? 'btn-active' : 'btn-disabled'}
        >
          Restablecer contraseña
        </button>

        <Link to="/" className="back-link">
          Volver a la página de inicio de sesión
        </Link>
      </motion.div>
    </div>
  );
}
