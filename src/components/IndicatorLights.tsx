interface IndicatorLightsProps {
  activeCount: number;
}

export default function IndicatorLights({ activeCount }: IndicatorLightsProps) {
  return (
    <div className="indicator-lights">
      {[1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          className={`indicator-light ${i <= activeCount ? 'active' : ''}`}
        />
      ))}
    </div>
  );
}
