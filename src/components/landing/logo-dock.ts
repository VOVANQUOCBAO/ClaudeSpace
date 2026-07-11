export interface DockRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export function calculateDockTransform(source: DockRect, target: DockRect) {
  return {
    x: target.left - source.left,
    y: target.top - source.top,
    scale: source.width > 0 ? target.width / source.width : 1,
  };
}
