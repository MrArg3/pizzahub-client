import Image from "next/image";
import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Main navigation">
        <Link className="brand" href="/" aria-label="Pizza Hub home">
          <Image
            src="/pizzahub-logo.png"
            alt="Pizza Hub"
            width={160}
            height={20}
            priority
            className="brand-logo"
          />
        </Link>

        <div className="nav-links">
          <Link className="nav-link active" href="/">
            Home
          </Link>
          <Link className="nav-link" href="/browse-menu">
            Browse menu
          </Link>
        </div>

        <div className="nav-actions">
          <button className="cart-button" type="button" aria-label="Cart, 0 items">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M3 3h2l2.4 11.2a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 1.9-1.4L21 7H6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="10" cy="20" r="1.4" fill="currentColor" />
              <circle cx="18" cy="20" r="1.4" fill="currentColor" />
            </svg>
            <span className="cart-count">0</span>
          </button>
          <Link className="sign-in" href="/sign-in">
            Sign in
          </Link>
          <Link className="join-button" href="/register">
            Join free
          </Link>
        </div>
      </nav>
    </header>
  );
}
