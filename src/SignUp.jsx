import React, { useState } from "react";
import "./SignUp.css";

function SignUp() {
  const [isActive, setIsActive] = useState(false);

  return (
    <div className="login-wrapper">
      <div className={`container ${isActive ? "active" : ""}`} id="container">
        {/* Formulario de Registro */}
        <div className="form-container sign-up">
          <form>
            <h1>Crear una cuenta</h1>
            <input type="text" placeholder="Nombre" />
            <input type="email" placeholder="Correo Electrónico" />
            <input type="password" placeholder="Contraseña" />
            <button type="button">Registrarse</button>
          </form>
        </div>

        {/* Formulario de Login */}
        <div className="form-container sign-in">
          <form>
            <h1>Iniciar sesión</h1>
            <input type="email" placeholder="Correo Electrónico" />
            <input type="password" placeholder="Contraseña" />
            <a href="#" className="fp">
              ¿Olvidaste tu contraseña?
            </a>
            <button type="button">Iniciar sesión</button>
          </form>
        </div>

        {/* Panel de Alternancia */}
        <div className="toggle-container">
          <div className="toggle">
            <div className="toggle-panel toggle-left">
              <h1>¡Bienvenido de nuevo!</h1>
              <p>
                Introduce tus datos personales para seguir impulsando esta gran
                comunidad verde!
              </p>
              <button
                className="hidden"
                id="login"
                onClick={() => setIsActive(false)}
              >
                Iniciar sesión
              </button>
            </div>
            <div className="toggle-panel toggle-right">
              <h1>¡Hola!</h1>
              <p>
                Regístrate con tus datos personales para conocer esta comunidad
                verde y revolucionaria!
              </p>
              <button
                className="hidden"
                id="register"
                onClick={() => setIsActive(true)}
              >
                Registrarse
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignUp;
