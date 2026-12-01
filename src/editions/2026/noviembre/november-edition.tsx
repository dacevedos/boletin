import { NovemberShell } from "./november-shell";
import { EditionHeader } from "./edition-header";
import { PresentationControls } from "./presentation-controls";
import { CoverSection } from "./sections/cover";
import { WorldSection } from "./sections/world";
import { RadarSection } from "./sections/radar";
import { NewsSection } from "./sections/news";
import { NewHiresSection } from "./sections/new-hires";
import { MondaySection } from "./sections/monday";
import { MoviesSection } from "./sections/cine";
import { GamesSection } from "./sections/juegos";
import { GtaSection } from "./sections/gta";
import { MusicSection } from "./sections/musica";
import { CitySection } from "./sections/medellin";
import { BirthdaysSection } from "./sections/birthdays";
import { MemesSection } from "./sections/memes";
import { ChristmasSection } from "./sections/christmas";
import { VideoSection } from "./sections/video";
import { ClosingSection } from "./sections/closing";
import "./november.css";

export default function NovemberEdition() {
  return (
    <NovemberShell>
      <PresentationControls />
      <EditionHeader />
      <main id="pageMain">
        <CoverSection />
        <WorldSection />
        <RadarSection />
        <NewsSection />
        <NewHiresSection />
        <MondaySection />
        <MoviesSection />
        <GamesSection />
        <GtaSection />
        <MusicSection />
        <CitySection />
        <BirthdaysSection />
        <MemesSection />
        <ChristmasSection />
        <VideoSection />
        <ClosingSection />
      </main>
    </NovemberShell>
  );
}
