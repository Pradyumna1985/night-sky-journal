import { useCallback, useEffect, useState } from "react";

export type ReadAloudStatus = "idle" | "speaking" | "paused";

export function useReadAloud(text: string) {
  const supported =
    typeof window !== "undefined" &&
    "speechSynthesis" in window &&
    typeof SpeechSynthesisUtterance !== "undefined";
  const [status, setStatus] = useState<ReadAloudStatus>("idle");

  useEffect(() => {
    setStatus("idle");
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }, [text]);

  useEffect(
    () => () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    },
    [],
  );

  const stop = useCallback(() => {
    if (supported) window.speechSynthesis.cancel();
    setStatus("idle");
  }, [supported]);

  const toggle = useCallback(() => {
    if (!supported) return;

    if (status === "speaking") {
      window.speechSynthesis.pause();
      setStatus("paused");
      return;
    }

    if (status === "paused") {
      window.speechSynthesis.resume();
      setStatus("speaking");
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.onstart = () => setStatus("speaking");
    utterance.onend = () => setStatus("idle");
    utterance.onerror = () => setStatus("idle");
    window.speechSynthesis.speak(utterance);
    setStatus("speaking");
  }, [status, supported, text]);

  return { supported, status, toggle, stop };
}
