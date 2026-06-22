import Link from "next/link";

const exploreLinks = [
  "Modern Software and AI Engineering",
  "Modern Data Science and ML",
  "DevOps, Cloud & AI Platform Engineering",
  "Advanced AI & Machine Learning",
];

const resourceLinks = ["Alumni Reviews", "Blogs", "Contact Us", "Careers"];
const otherLinks = ["About Us", "Become a Mentor", "Terms of Use", "Privacy Policy"];

export default function Footer() {
  return (
    <footer className="border-t border-scaler-border bg-scaler-surface">
      <div className="section-container py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-scaler-accent font-bold text-white">
                S
              </div>
              <span className="text-lg font-semibold">Scaler</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-scaler-muted">
              Interviewbit Software Services Private Limited
              <br />
              5th Floor, Surya Park II, Electronic City Phase 1
              <br />
              Bengaluru, Karnataka 560100
            </p>
            <p className="mt-4 text-sm text-scaler-muted">
              Need help? Talk to us at{" "}
              <a href="tel:08047939623" className="text-scaler-accent hover:underline">
                08047939623
              </a>
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-scaler-muted">
              Explore Scaler
            </h3>
            <ul className="mt-4 space-y-2">
              {exploreLinks.map((link) => (
                <li key={link}>
                  <Link href="#" className="text-sm text-scaler-text/80 transition-colors hover:text-scaler-accent">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-scaler-muted">
              Resources
            </h3>
            <ul className="mt-4 space-y-2">
              {resourceLinks.map((link) => (
                <li key={link}>
                  <Link href="#" className="text-sm text-scaler-text/80 transition-colors hover:text-scaler-accent">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-scaler-muted">
              Others
            </h3>
            <ul className="mt-4 space-y-2">
              {otherLinks.map((link) => (
                <li key={link}>
                  <Link href="#" className="text-sm text-scaler-text/80 transition-colors hover:text-scaler-accent">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-scaler-border pt-8 sm:flex-row">
          <p className="text-xs text-scaler-muted">
            © 2026 InterviewBit Software Services Pvt. Ltd. All Rights Reserved.
          </p>
          <div className="flex gap-4">
            {["YouTube", "LinkedIn", "Twitter", "Instagram"].map((social) => (
              <Link
                key={social}
                href="#"
                className="text-xs text-scaler-muted transition-colors hover:text-white"
              >
                {social}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
