"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type AudioContextWindow = Window & {
  webkitAudioContext?: typeof AudioContext;
};

function playInterfaceTone(context: AudioContext) {
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  const now = context.currentTime;

  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(640, now);
  oscillator.frequency.exponentialRampToValueAtTime(880, now + 0.055);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.035, now + 0.009);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start(now);
  oscillator.stop(now + 0.15);
}

export function SoundControl() {
  const [enabled, setEnabled] = useState(false);
  const [message, setMessage] = useState("");
  const contextRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    if (!enabled) return;

    function handleInterfaceClick(event: MouseEvent) {
      const target = event.target;
      const activeContext = contextRef.current;
      if (
        activeContext?.state === "running" &&
        target instanceof Element &&
        target.closest("[data-interface-sound]")
      ) {
        playInterfaceTone(activeContext);
      }
    }

    document.addEventListener("click", handleInterfaceClick);
    return () => document.removeEventListener("click", handleInterfaceClick);
  }, [enabled]);

  useEffect(
    () => () => {
      const context = contextRef.current;
      contextRef.current = null;
      if (context && context.state !== "closed") void context.close();
    },
    [],
  );

  async function toggleSound() {
    if (enabled) {
      setEnabled(false);
      setMessage("Interface sound off.");
      const context = contextRef.current;
      contextRef.current = null;
      if (context && context.state !== "closed") {
        try {
          await context.close();
        } catch (error) {
          console.error("Unable to close interface audio.", error);
          setMessage("Interface sound is off, but audio could not close.");
        }
      }
      return;
    }

    const audioWindow = window as AudioContextWindow;
    const AudioContextConstructor =
      window.AudioContext ?? audioWindow.webkitAudioContext;

    if (!AudioContextConstructor) {
      setMessage("Interface sound is unavailable in this browser.");
      return;
    }

    let context: AudioContext | null = null;
    try {
      context = new AudioContextConstructor();
      await context.resume();
      if (context.state !== "running") {
        await context.close();
        setMessage("Sound could not start. Try again.");
        return;
      }

      contextRef.current = context;
      setEnabled(true);
      setMessage("Interface sound on.");
      playInterfaceTone(context);
    } catch (error) {
      console.error("Unable to enable interface sound.", error);
      if (context && context.state !== "closed") void context.close();
      setMessage("Sound could not start. Try again.");
    }
  }

  return (
    <div className="sound-control">
      <button
        aria-label={
          enabled ? "Turn interface sound off" : "Turn interface sound on"
        }
        aria-pressed={enabled}
        className="sound-control__button"
        onClick={() => void toggleSound()}
        type="button"
      >
        {enabled ? (
          <Volume2 aria-hidden="true" size={16} strokeWidth={1.6} />
        ) : (
          <VolumeX aria-hidden="true" size={16} strokeWidth={1.6} />
        )}
        <span>Sound {enabled ? "on" : "off"}</span>
      </button>
      <span aria-live="polite" className="visually-hidden">
        {message}
      </span>
    </div>
  );
}
