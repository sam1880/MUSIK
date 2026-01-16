import SoundTile from './SoundTile';
import { SOUNDS } from '@/data/sounds';

export default function SoundLibrary() {
  return (
    <div className="mb-8">
      <h2 className="text-xl font-semibold mb-4 text-center">Sound Library</h2>
      <div className="flex flex-wrap justify-center gap-4">
        {SOUNDS.map((sound) => (
          <SoundTile key={sound.id} sound={sound} />
        ))}
      </div>
    </div>
  );
}
