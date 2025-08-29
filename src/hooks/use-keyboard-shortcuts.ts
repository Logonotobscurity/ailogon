"use client";
import { useEffect } from "react";
import { useStore } from "./use-store";

export const useKeyboardShortcuts = () => {
  const toggleStt = useStore((s) => s.toggleStt);
  const toggleVideoSource = useStore((s) => s.toggleVideoSource);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.target as HTMLElement).tagName.toLowerCase() === 'input') {
        return;
      }
      
      if (event.ctrlKey || event.metaKey) {
        switch (event.key.toLowerCase()) {
          case "m":
            event.preventDefault();
            toggleStt();
            break;
          case "s":
            event.preventDefault();
            toggleVideoSource('screen');
            break;
          case "v":
            event.preventDefault();
            toggleVideoSource('webcam');
            break;
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [toggleStt, toggleVideoSource]);
};
