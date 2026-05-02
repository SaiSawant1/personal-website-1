import { identity } from "../data/portfolio";

export default function Footer() {
  return (
    <footer>
      <div className="footer-status">
        <div className="status-dot" />
        <span>Available for opportunities</span>
      </div>
      <span>
        {identity.fullName} © {new Date().getFullYear()}
      </span>
      <span>Built with curiosity.</span>
    </footer>
  );
}
