import { useAudioContext } from '@/contexts/AudioContext';
import CharacterSlot from './CharacterSlot';

export default function CharacterSlots() {
  const { state } = useAudioContext();

  return (
    <div className="flex flex-wrap justify-center gap-6 mb-12">
      {state.characters.map((character) => (
        <CharacterSlot
          key={character.id}
          id={character.id}
          sound={character.sound}
          isActive={character.isActive}
        />
      ))}
    </div>
  );
}
