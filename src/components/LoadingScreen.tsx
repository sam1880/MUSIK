interface LoadingScreenProps {
  progress: number;
}

export default function LoadingScreen({ progress }: LoadingScreenProps) {
  return (
    <div className="min-h-screen bg-[#0F0F1E] flex items-center justify-center">
      <div className="text-center">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">🎵 BeatBox Builder</h1>
          <p className="text-[#B8B8D1]">Loading sounds...</p>
        </div>
        <div className="w-64 h-2 bg-[#1A1A2E] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#4ECDC4] transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="mt-4 text-sm text-[#6C6C8E]">{Math.round(progress)}%</p>
      </div>
    </div>
  );
}
