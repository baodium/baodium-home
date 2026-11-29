import { HomeFrame } from "@/components/hero/HomeFrame";
import { Hero } from "@/components/Hero";
import { Header } from "@/components/site/Header";

export default function Home() {
  return (
    <HomeFrame>
      <Header />
      <main id="main" className="site-main h-full min-h-0">
        <Hero />
      </main>
    </HomeFrame>
  );
}
