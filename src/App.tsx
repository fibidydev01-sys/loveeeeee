import { HeroSection, LetterSection } from '@/sections';
import { FloatingElements, MusicPlayer } from '@/components';
import { siteContent } from '@/data/content';

function App() {
  return (
    <div className="relative">
      {/* Background floating elements */}
      <FloatingElements count={12} />

      {/* Music Player */}
      <MusicPlayer src="/love-hbd.mp3" />

      {/* Main sections */}
      <HeroSection name={siteContent.name} />
      <LetterSection letterContent={siteContent.letter} from={siteContent.from} />
    </div>
  );
}

export default App;