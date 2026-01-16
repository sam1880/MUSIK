import { DndContext, DragEndEvent, DragStartEvent } from '@dnd-kit/core';
import { useAudioContext } from '@/contexts/AudioContext';
import { SOUNDS } from '@/data/sounds';
import DrumPad from './DrumPad';
import { Sound } from '@/types';

export default function DrumPads() {
  const { state, playSound, removeSound } = useAudioContext();

  const handleDragStart = (_event: DragStartEvent) => {
    // Drag start handled by parent
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) return;

    const sound = SOUNDS.find((s) => s.id === active.id);
    const characterId = parseInt(over.id.toString().replace('character-', ''));

    if (sound && characterId) {
      await playSound(characterId, sound);
    }
  };

  const handlePadClick = async (sound: Sound, characterId: number) => {
    const character = state.characters.find((c) => c.id === characterId);
    if (character?.isActive) {
      // Remove sound if already active
      await removeSound(characterId);
    } else {
      // Add sound
      await playSound(characterId, sound);
    }
  };

  return (
    <DndContext onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div className="drum-pads">
        {SOUNDS.map((sound, index) => {
          const character = state.characters[index];
          return (
            <DrumPad
              key={sound.id}
              id={character?.id || index + 1}
              sound={sound}
              isActive={character?.isActive || false}
              assignedSound={character?.sound || null}
              onClick={() => handlePadClick(sound, character?.id || index + 1)}
            />
          );
        })}
      </div>
    </DndContext>
  );
}
