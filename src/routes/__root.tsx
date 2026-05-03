import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import appCss from "../styles.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "AgriTech — AI-Powered Government Scheme Discovery" },
      { name: "description", content: "AI-powered platform helping Indian farmers discover and access government welfare schemes through personalized recommendations and multilingual support." },
      { property: "og:title", content: "AgriTech — AI-Powered Government Scheme Discovery" },
      { property: "og:description", content: "AI-powered platform helping Indian farmers discover and access government welfare schemes through personalized recommendations and multilingual support." },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: "AgriTech — AI-Powered Government Scheme Discovery" },
      { name: "twitter:description", content: "AI-powered platform helping Indian farmers discover and access government welfare schemes through personalized recommendations and multilingual support." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/ef033cbf-6be0-48b5-a979-45a992ed2230/id-preview-1c8e1724--2b65211f-d5b6-4f90-bafa-24b54a68d472.lovable.app-1777810671934.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/ef033cbf-6be0-48b5-a979-45a992ed2230/id-preview-1c8e1724--2b65211f-d5b6-4f90-bafa-24b54a68d472.lovable.app-1777810671934.png" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: () => (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <p className="mt-4 text-muted-foreground">Page not found</p>
        <Link to="/" className="mt-6 inline-block rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">Go home</Link>
      </div>
    </div>
  ),
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

function RootComponent() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
