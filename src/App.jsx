import HeroBanner from './components/HeroBanner';
import BottomNav from './components/BottomNav';
import BandIntro from './components/BandIntro';
import BandStory from './components/BandStory';
import AlbumTimeline from './components/AlbumTimeline';
import './index.css';

function App() {
  return (
    <div className="app">
      <HeroBanner />
      <BottomNav />
      <main>
        <BandIntro />
        <BandStory />
        <AlbumTimeline />
      </main>
    </div>
  );
}

export default App;