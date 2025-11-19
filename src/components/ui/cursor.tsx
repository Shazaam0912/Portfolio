import { useMousePosition } from "@/hooks/use-mouse-position";
import { useCursorStore } from "@/hooks/use-cursor-store";

export const Cursor = () => {
  const { x, y } = useMousePosition();
  const { isHovering } = useCursorStore();

  const size = isHovering ? 32 : 20;
  const style = {
    width: size,
    height: size,
    left: x - size / 2,
    top: y - size / 2,
    backgroundColor: isHovering ? "#0000ff" : "#000000",
    transition: "width 0.2s ease, height 0.2s ease, background-color 0.2s ease",
  };

  return (
    <div
      className="fixed rounded-full z-50 pointer-events-none"
      style={style}
    />
  );
};
