"use client";

import { useId, useState } from "react";

function makeWavePath(layer: number, intensity: number) {
  const width = 500;
  const centerY = 22 + layer * 19;
  const amplitude = 4 + intensity * (1.4 + (layer % 3) * 0.6);
  const frequency = 1.1 + intensity * 0.045;
  const phase = layer * 0.62 + intensity * 0.08;
  const points = Array.from({ length: 91 }, (_, index) => {
    const x = (index / 90) * width;
    const progress = index / 90;
    const envelope = Math.sin(progress * Math.PI) * 0.62 + 0.38;
    const y =
      centerY +
      Math.sin(progress * Math.PI * 2 * frequency + phase) *
        amplitude *
        envelope;
    return `${index === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
  });

  return points.join(" ");
}

function getSignalLabel(value: number) {
  if (value < 34) return "Calm";
  if (value < 68) return "Resonant";
  return "Charged";
}

export function TechnicalPlayground() {
  const [intensity, setIntensity] = useState(42);
  const inputId = useId();

  return (
    <div className="playground">
      <div className="playground__visual">
        <div className="playground__visual-header">
          <span>Signal field / 01</span>
          <span>{getSignalLabel(intensity)}</span>
        </div>
        <svg
          aria-hidden="true"
          className="playground__waveform"
          preserveAspectRatio="none"
          viewBox="0 0 500 180"
        >
          <defs>
            <linearGradient id="signal-line" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#c4ff3b" stopOpacity=".16" />
              <stop offset=".48" stopColor="#c4ff3b" stopOpacity=".86" />
              <stop offset="1" stopColor="#c4ff3b" stopOpacity=".2" />
            </linearGradient>
          </defs>
          {Array.from({ length: 7 }, (_, layer) => (
            <path
              d={makeWavePath(layer, intensity / 10)}
              key={layer}
              opacity={0.28 + (layer % 3) * 0.18}
              stroke={layer === 3 ? "url(#signal-line)" : "#a5b39a"}
              strokeWidth={layer === 3 ? "1.5" : "0.8"}
            />
          ))}
        </svg>
        <div className="playground__visual-footer">
          <span>01.0</span>
          <span>Frequency response / interactive study</span>
          <span>09.0</span>
        </div>
      </div>

      <div className="playground__controls">
        <p className="eyebrow">Adjust the signal</p>
        <label className="playground__label" htmlFor={inputId}>
          Frequency
          <output htmlFor={inputId}>{(0.7 + intensity / 100).toFixed(2)} Hz</output>
        </label>
        <input
          aria-label="Signal frequency"
          className="playground__range"
          id={inputId}
          max="100"
          min="0"
          onChange={(event) => setIntensity(Number(event.currentTarget.value))}
          type="range"
          value={intensity}
        />
        <div aria-hidden="true" className="playground__range-labels">
          <span>Still</span>
          <span>In motion</span>
        </div>
        <p className="playground__hint">
          Use the slider or arrow keys to reshape the field.
        </p>
      </div>
    </div>
  );
}
