import { useRef, useCallback } from "react";
import React from "react";

export function useDrag(
  onDrag: (x: number, y: number) => void,
): (e: React.MouseEvent, originX?: number, originY?: number) => void {
  const dragging = useRef(false);
  const origin   = useRef({ x: 0, y: 0, ox: 0, oy: 0 });

  return useCallback(
    (e: React.MouseEvent, originX = 0, originY = 0) => {
      dragging.current = true;
      origin.current   = { x: e.clientX, y: e.clientY, ox: originX, oy: originY };
      const move = (me: MouseEvent) => {
        if (!dragging.current) return;
        const { x, y, ox, oy } = origin.current;
        onDrag(ox + me.clientX - x, oy + me.clientY - y);
      };
      const up = () => {
        dragging.current = false;
        document.removeEventListener("mousemove", move);
        document.removeEventListener("mouseup", up);
      };
      document.addEventListener("mousemove", move);
      document.addEventListener("mouseup", up);
      e.preventDefault();
    },
    [onDrag],
  );
}
