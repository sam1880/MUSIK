import { useAudioContext } from '@/contexts/AudioContext';
import DrumPad from './DrumPad';

export default function DrumPads() {
  const { state, removeSound } = useAudioContext();

  const handlePadClick = async (characterId: number) => {
    const character = state.characters.find((c) => c.id === characterId);
    if (character?.isActive && character?.sound) {
      // Remove sound if already active
      await removeSound(characterId);
    }
    // If no sound assigned, do nothing on click (must drag from menu)
  };

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(5, 1fr)',
        gap: '6px',
        marginBottom: '14px',
      }}
    >
      {state.characters.map((character) => (
        <DrumPad
          key={character.id}
          id={character.id}
          isActive={character.isActive}
          assignedSound={character.sound}
          onClick={() => handlePadClick(character.id)}
        />
      ))}
    </div>
  );
}
