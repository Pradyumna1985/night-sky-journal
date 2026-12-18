import { useState, type Dispatch, type SetStateAction } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import * as Slider from "@radix-ui/react-slider";
import * as Switch from "@radix-ui/react-switch";
import * as VisuallyHidden from "@radix-ui/react-visually-hidden";
import { AnimatePresence, motion } from "framer-motion";
import type { TextSize } from "../lib/constants";
import { TextSizeControl } from "./TextSizeControl";

interface GlobalSettingsProps {
  textSize: TextSize;
  setTextSize: (size: TextSize) => void;
  starBrightness: number;
  setStarBrightness: (value: number) => void;
  highContrast: boolean;
  setHighContrast: Dispatch<SetStateAction<boolean>>;
  reduceMotion: boolean;
  setReduceMotion: Dispatch<SetStateAction<boolean>>;
  systemReduceMotion: boolean;
  shouldReduceMotion: boolean;
}

interface SettingSwitchProps {
  id: string;
  title: string;
  description: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  reduceMotion: boolean;
  disabled?: boolean;
}

function SettingSwitch({
  id,
  title,
  description,
  checked,
  onCheckedChange,
  reduceMotion,
  disabled = false,
}: SettingSwitchProps) {
  return (
    <div className="setting-row">
      <div className="setting-row-copy">
        <label className="setting-title" htmlFor={id}>
          {title}
        </label>
        <span className="setting-description">{description}</span>
      </div>
      <Switch.Root
        className="sky-switch"
        id={id}
        checked={checked}
        onCheckedChange={onCheckedChange}
        disabled={disabled}
      >
        <Switch.Thumb asChild>
          <motion.span
            className="sky-switch-thumb"
            animate={{ x: checked ? 12 : 0 }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : { type: "spring", stiffness: 360, damping: 24 }
            }
          />
        </Switch.Thumb>
      </Switch.Root>
    </div>
  );
}

export function GlobalSettings({
  textSize,
  setTextSize,
  starBrightness,
  setStarBrightness,
  highContrast,
  setHighContrast,
  reduceMotion,
  setReduceMotion,
  systemReduceMotion,
  shouldReduceMotion,
}: GlobalSettingsProps) {
  const [open, setOpen] = useState(false);
  const motionSummary = systemReduceMotion
    ? "Your device asks for less motion, and the sky follows that setting."
    : reduceMotion
      ? "The sky is still, with twinkles and parallax turned off."
      : "The sky uses slow, gentle movement.";

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <motion.button
          className="settings-trigger"
          type="button"
          aria-label="Open reading and motion settings"
          whileHover={shouldReduceMotion ? undefined : { scale: 1.035 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
        >
          <svg
            className="settings-trigger-icon"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M12 3.8v2.1m0 12.2v2.1m8.2-8.2h-2.1M5.9 12H3.8m14-5.8-1.5 1.5M7.7 16.3l-1.5 1.5m11.6 0-1.5-1.5m-8.6-8.6L6.2 6.2"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <circle cx="12" cy="12" r="4.1" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          <span className="settings-trigger-label">Settings</span>
          <VisuallyHidden.Root>Open reading and motion settings</VisuallyHidden.Root>
        </motion.button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="settings-overlay" />
        <Dialog.Content asChild>
          <motion.div
            className="settings-dialog glass-card"
            initial={{
              opacity: 0,
              y: shouldReduceMotion ? 0 : 20,
              scale: shouldReduceMotion ? 1 : 0.98,
            }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { type: "spring", stiffness: 240, damping: 26, mass: 0.8 }
            }
          >
            <div className="settings-dialog-heading">
              <div>
                <Dialog.Title className="settings-dialog-title">
                  Make the sky yours
                </Dialog.Title>
                <Dialog.Description className="settings-dialog-description">
                  Small changes can make reading more comfortable.
                </Dialog.Description>
              </div>
              <Dialog.Close asChild>
                <button className="icon-button" type="button" aria-label="Close settings">
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="m6 6 12 12M18 6 6 18"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </Dialog.Close>
            </div>

            <div className="settings-dialog-content">
              <TextSizeControl value={textSize} onChange={setTextSize} />
              <div className="setting-block setting-block-range">
                <div className="setting-heading">
                  <span className="setting-title">Star brightness</span>
                  <span className="setting-description">
                    Dim the decorative stars to suit your space.
                  </span>
                </div>
                <div className="sky-slider-group">
                  <Slider.Root
                    className="sky-slider"
                    value={[starBrightness]}
                    min={0.35}
                    max={1}
                    step={0.05}
                    onValueChange={(values) => {
                      const nextValue = values[0];
                      if (nextValue !== undefined) setStarBrightness(nextValue);
                    }}
                    aria-label="Star brightness"
                    aria-valuetext={Math.round(starBrightness * 100) + " percent"}
                  >
                    <Slider.Track className="sky-slider-track">
                      <Slider.Range className="sky-slider-range" />
                    </Slider.Track>
                    <Slider.Thumb className="sky-slider-thumb" />
                  </Slider.Root>
                  <span className="sky-slider-value" aria-hidden="true">
                    {Math.round(starBrightness * 100)}%
                  </span>
                </div>
              </div>
              <SettingSwitch
                id="high-contrast"
                title="High contrast"
                description="Brighten text and edges for easier reading."
                checked={highContrast}
                onCheckedChange={setHighContrast}
                reduceMotion={shouldReduceMotion}
              />
              <SettingSwitch
                id="reduce-motion"
                title="Reduce motion"
                description={
                  systemReduceMotion
                    ? "Your device asks for less motion, so the sky stays still."
                    : "Keep the stars still and turn off parallax."
                }
                checked={shouldReduceMotion}
                onCheckedChange={setReduceMotion}
                reduceMotion={shouldReduceMotion}
                disabled={systemReduceMotion}
              />
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={motionSummary}
                  className="settings-saved-note"
                  initial={{
                    opacity: 0,
                    y: shouldReduceMotion ? 0 : 5,
                  }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 0 }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.18 }}
                >
                  {motionSummary}
                </motion.p>
              </AnimatePresence>
            </div>
          </motion.div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
