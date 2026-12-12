import Image from "next/image";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link href="/" aria-label="Pizza Hub home">
            <Image
              src="/pizzahub-logo-white.png"
              alt="Pizza Hub"
              width={100}
              height={40}
              className="footer-logo"
            />
          </Link>
          <p>
            Good pizza from good neighbors.
            <br />
            That&apos;s the whole idea.
          </p>
        </div>

        <div className="footer-column">
          <h2>Explore</h2>
          <Link href="/">Home</Link>
          <Link href="/browse-menu">Browse the menu</Link>
        </div>

        <div className="footer-column">
          <h2>For pizzerias</h2>
          <Link href="/partner">Partner with us</Link>
          <Link href="/vendor-sign-in">Vendor sign in</Link>
        </div>

        <div className="footer-column footer-contact">
          <h2>Say hello</h2>
          <a href="mailto:hello@pizzahub.demo">contract@pizzahub.me</a>
          <span>Brooklyn, New York</span>
          <div className="social-links" aria-label="Social media">
            <a href="#" aria-label="Instagram">ig</a>
            <a href="#" aria-label="Facebook">f</a>
            <a href="#" aria-label="TikTok">tk</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>&copy; 2026 PizzaHub. Made with a little extra cheese.</span>
        <span>Local pizza. Big love.</span>
      </div>
    </footer>
  );
}
