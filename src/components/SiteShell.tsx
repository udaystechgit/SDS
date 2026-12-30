import type { ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export function SiteShell({ children }: { children: ReactNode }) {
  const immersive = useRouterState({ select: (s) => s.location.pathname === "/" });
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar immersive={immersive} />
      <main className={immersive ? "flex-1" : "flex-1 pt-[72px] lg:pt-[88px]"}>{children}</main>
      <Footer />
    </div>
  );
}
