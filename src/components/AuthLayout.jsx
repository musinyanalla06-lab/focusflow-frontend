import { Link } from "react-router-dom";
import "../styles/Auth.css";

export default function AuthLayout({
  subtitle,
  children,
  footerText,
  footerLink,
  footerLinkText,
}) {
  return (
    <div
      className="auth-container"
      style={{
        minHeight: "100vh",
        width: "100vw",
        backgroundImage: "url(/auth-bg.jpg)", 
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="auth-card">
        <h1 className="auth-title">FocusFlow</h1>

        {subtitle && <p className="auth-subtitle">{subtitle}</p>}

        {children}

        {footerText && (
          <p className="auth-footer">
            {footerText} <Link to={footerLink}>{footerLinkText}</Link>
          </p>
        )}
      </div>
    </div>
  );
}
