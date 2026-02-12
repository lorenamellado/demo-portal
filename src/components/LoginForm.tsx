import { useState, type FormEvent } from "react";
import { Input } from "./ui/Input";
import { Button } from "./ui/Button";
import { loginUser } from "../services/authService";
import type { AuthError } from "../types/auth.types";
import "./LoginForm.css";

export const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  // Validation states
  const [emailError, setEmailError] = useState<string | undefined>(undefined);
  const [passwordError, setPasswordError] = useState<string | undefined>(
    undefined,
  );

  const validateEmail = (val: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!val) return "El email es obligatorio";
    if (!emailRegex.test(val)) return "Formato de email inválido";
    return undefined;
  };

  const validatePassword = (val: string) => {
    if (!val) return "La contraseña es obligatoria";
    if (val.length < 6) return "La contraseña debe tener al menos 6 caracteres";
    return undefined;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    const eErr = validateEmail(email);
    const pErr = validatePassword(password);

    setEmailError(eErr);
    setPasswordError(pErr);

    if (eErr || pErr) return;

    setLoading(true);
    try {
      await loginUser({ email, password });
      setSuccess(true);
      setEmail("");
      setPassword("");
    } catch (err) {
      const authErr = err as AuthError;
      setError(authErr.message || "Ocurrió un error inesperado");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-form-container">
      <form className="login-form-card" onSubmit={handleSubmit}>
        <div className="login-form-header">
          <h1>Bienvenido</h1>
          <p>Ingresa tus credenciales para continuar</p>
        </div>

        {error && <div className="error-banner">{error}</div>}
        {success && (
          <div className="success-banner">¡Inicio de sesión exitoso!</div>
        )}

        <div className="login-form-body">
          <Input
            label="Email"
            type="email"
            placeholder="ejemplo@correo.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (emailError) setEmailError(validateEmail(e.target.value));
            }}
            error={emailError}
            disabled={loading}
          />

          <Input
            label="Contraseña"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (passwordError)
                setPasswordError(validatePassword(e.target.value));
            }}
            error={passwordError}
            disabled={loading}
          />
        </div>

        <div className="login-form-footer">
          <Button type="submit" loading={loading} style={{ width: "100%" }}>
            Iniciar Sesión
          </Button>
        </div>
      </form>
    </div>
  );
};
