import { useCallback, useEffect, useState } from "react";
import type { Dispatch, SetStateAction } from "react";

function readValue<T>(key: string, initialValue: T): T {
  if (typeof window === "undefined") return initialValue;

  try {
    const storedValue = window.localStorage.getItem(key);
    return storedValue === null ? initialValue : (JSON.parse(storedValue) as T);
  } catch {
    return initialValue;
  }
}

export function useLocalStorage<T>(
  key: string,
  initialValue: T,
): [T, Dispatch<SetStateAction<T>>] {
  const [value, setValue] = useState<T>(() => readValue(key, initialValue));

  const setStoredValue = useCallback<Dispatch<SetStateAction<T>>>(
    (nextValue) => setValue(nextValue),
    [],
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // The setting still works for this visit when browser storage is unavailable.
    }
  }, [key, value]);

  return [value, setStoredValue];
}
