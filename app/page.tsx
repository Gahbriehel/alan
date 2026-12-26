import { Faq } from "./_components/Faq";
import { Footer } from "./_components/Footer";
import { Hero } from "./_components/Hero";
import { Intro } from "./_components/Intro";
import { Navbar } from "./_components/Navbar";
import { SelectedWork } from "./_components/SelectedWork";
import { getHeroSlides } from "./_lib/hero-slides";
import { getIntroPhotos } from "./_lib/intro-photos";

export default function Home() {
  const slides = getHeroSlides();

  return (
    <>
      <Navbar />
      <main>
        <Hero slides={slides} />
        <Intro photos={getIntroPhotos()} />
        <SelectedWork />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
