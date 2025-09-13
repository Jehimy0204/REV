import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const [isActive, setIsActive] = useState(false); // toggle login/signup
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="login-wrapper">
      <div className={`container ${isActive ? "active" : ""}`}>

        {/* Formulario de Registro */}
        <div className="form-container sign-up">
          <form>
            <h1>Crear una cuenta</h1>
            <input type="text" placeholder="Nombre" />
            <input type="email" placeholder="Correo Electrónico" />
            <input
              type="password"
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button type="button">Registrarse</button>
          </form>
        </div>

        {/* Formulario de Login */}
        <div className="form-container sign-in">
          <form>
            <h1>Iniciar sesión</h1>
            <input
              type="email"
              placeholder="Correo Electrónico"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <Link to="/password" className="fp">
              ¿Olvidaste tu contraseña?
            </Link>
            <button type="button">Iniciar sesión</button>
          </form>
        </div>

        {/* Panel de alternancia */}
        <div className="toggle-container">
          <div className="toggle">
            <div className="toggle-panel toggle-left">
              <h1>¡Bienvenido de nuevo!</h1>
              <p>Introduce tus datos para seguir en nuestra comunidad verde.</p>
              <button onClick={() => setIsActive(false)}>Iniciar sesión</button>
            </div>
            <div className="toggle-panel toggle-right">
              <h1>¡Hola!</h1>
              <p>Regístrate para unirte a nuestra comunidad verde y revolucionaria.</p>
              <button onClick={() => setIsActive(true)}>Registrarse</button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
