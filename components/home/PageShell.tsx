// Shared frame for the inner pages (/work, /academics, /mentorship, /me): nav on top,
// contact at the bottom, same look as the homepage.

import SiteNav from "./SiteNav";
import Contact from "./Contact";

const PageShell = ({ children }: { children: React.ReactNode }) => (
  <main className="relative min-h-screen w-full overflow-x-hidden bg-white pt-20 text-ink antialiased selection:bg-mark">
    <SiteNav />
    <div className="flex w-full flex-col items-center">{children}</div>
    <Contact />
  </main>
);

export default PageShell;
