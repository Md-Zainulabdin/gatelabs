import { memo } from "react";
import { SvgNodeWrapper } from "@/src/components/svg/SvgNodeWrapper";

interface SvgInputNodeProps {
  x: number;
  y: number;
  value: number;
  label: string;
  onToggle: () => void;
}

/**
 * SVG input node used in interactive block diagrams.
 * Displays a toggle button for an input signal.
 */
export const SvgInputNode = memo(({ x, y, value, label, onToggle }: SvgInputNodeProps) => {
  return (
    <SvgNodeWrapper x={x} y={y}>
      {/* Label (left) */}
      <text
        x={-22}
        y={4}
        fontSize="12"
        fontWeight="600"
        textAnchor="end"
        fill="currentColor"
      >
        {label}
      </text>

      {/* Interactive Button centered at 0,0 */}
      <foreignObject x={-15} y={-15} width="30" height="30">
        <button
          onClick={onToggle}
          className={`w-full h-full rounded-[4px] border-[1.5px] text-xs font-mono font-semibold transition-colors cursor-pointer ${
            value === 1
              ? "bg-[#475bff] text-white border-[#475bff]"
              : "bg-white text-[#9e9c96] border-[#d4d2cc] hover:border-[#141413] hover:text-[#141413]"
          }`}
        >
          {value}
        </button>
      </foreignObject>
    </SvgNodeWrapper>
  );
});

export default SvgInputNode;
