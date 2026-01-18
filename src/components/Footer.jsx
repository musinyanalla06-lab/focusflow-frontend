import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} FocusFlow · Track your day mindfully</p>
    </footer>
  );
}
