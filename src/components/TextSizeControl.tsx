import * as ToggleGroup from "@radix-ui/react-toggle-group";
import * as Tooltip from "@radix-ui/react-tooltip";
import { TEXT_SIZE_OPTIONS, type TextSize } from "../lib/constants";

interface TextSizeControlProps {
  value: TextSize;
  onChange: (value: TextSize) => void;
}

export function TextSizeControl({ value, onChange }: TextSizeControlProps) {
  return (
    <div className="setting-block">
      <div className="setting-heading">
        <span className="setting-title">Text size</span>
        <span className="setting-description">Choose a comfortable reading size.</span>
      </div>
      <Tooltip.Provider delayDuration={350}>
        <ToggleGroup.Root
          className="text-size-control"
          type="single"
          value={value}
          onValueChange={(nextValue) => {
            if (nextValue) onChange(nextValue as TextSize);
          }}
          aria-label="Text size"
        >
          {TEXT_SIZE_OPTIONS.map((option) => (
            <Tooltip.Root key={option.value}>
              <Tooltip.Trigger asChild>
                <ToggleGroup.Item
                  className="text-size-option"
                  value={option.value}
                  aria-label={option.hint}
                >
                  {option.label}
                </ToggleGroup.Item>
              </Tooltip.Trigger>
              <Tooltip.Portal>
                <Tooltip.Content className="sky-tooltip" sideOffset={8}>
                  {option.hint}
                  <Tooltip.Arrow className="sky-tooltip-arrow" />
                </Tooltip.Content>
              </Tooltip.Portal>
            </Tooltip.Root>
          ))}
        </ToggleGroup.Root>
      </Tooltip.Provider>
    </div>
  );
}
