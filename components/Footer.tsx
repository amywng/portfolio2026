import { FaEnvelope, FaGithub, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="max-w-content mx-auto px-7 border-t border-line py-8 mt-16 mb-8 flex justify-between text-sm text-muted">
      <span>Built by Amy Wang</span>
      <nav aria-label="Contact links" className="flex items-center gap-5">
        <a
          href="mailto:acwng2@gmail.com"
          aria-label="Email Amy"
          className="hover:text-fuchsia transition-colors"
          data-cursor-hover
        >
          <FaEnvelope aria-hidden="true" size={17} />
        </a>
        <a
          href="https://github.com/amywng"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          className="hover:text-fuchsia transition-colors"
          data-cursor-hover
        >
          <FaGithub aria-hidden="true" size={18} />
        </a>
        <a
          href="https://www.linkedin.com/in/amyluwang/"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          className="hover:text-fuchsia transition-colors"
          data-cursor-hover
        >
          <FaLinkedinIn aria-hidden="true" size={18} />
        </a>
      </nav>
    </footer>
  );
}
