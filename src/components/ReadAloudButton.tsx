import { motion } from "framer-motion";
import { useReadAloud } from "../hooks/useReadAloud";

interface ReadAloudButtonProps {
  text: string;
  reduceMotion: boolean;
}

export function ReadAloudButton({ text, reduceMotion }: ReadAloudButtonProps) {
  const { supported, status, toggle } = useReadAloud(text);
  const label =
    status === "speaking"
      ? "Pause reading"
      : status === "paused"
        ? "Resume reading"
        : "Read aloud";

  return (
    <div className="read-aloud-control">
      <motion.button
        className="journal-action-button read-aloud-button"
        type="button"
        onClick={toggle}
        disabled={!supported}
        aria-label={supported ? label : "Read aloud is not available in this browser"}
        aria-pressed={status === "speaking"}
        whileHover={reduceMotion ? undefined : { y: -1 }}
        whileTap={reduceMotion ? undefined : { scale: 0.98 }}
      >
        <span className="read-aloud-icon" aria-hidden="true">
          {status === "speaking" ? "Ⅱ" : "▶"}
        </span>
        {supported ? label : "Audio unavailable"}
      </motion.button>
      {!supported && (
        <span className="read-aloud-note" role="status">
          This browser does not offer spoken reading.
        </span>
      )}
    </div>
  );
}
