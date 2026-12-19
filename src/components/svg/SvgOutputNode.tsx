import { memo } from "react";
import { Lightbulb, Info } from "lucide-react";
import { SvgNodeWrapper } from "@/src/components/svg/SvgNodeWrapper";
import { LogicState } from "@/src/libs/types";

interface SvgOutputNodeProps {
  x: number;
  y: number;
  value: LogicState;
  label: string;
}

/**
 * SVG output node for block diagrams.
 * Renders a status indicator based on logic value.
 */
export const SvgOutputNode = memo(
  ({ x, y, value, label }: SvgOutputNodeProps) => {
    const getContainerStyles = () => {
      if (value === 1) return "bg-[#475bff] border-[#475bff] text-white";
      if (value === "Invalid") return "bg-[#ef4444] border-[#ef4444] text-white";
      return "bg-white border-[#d4d2cc] text-[#c4c1b9]";
    };
    return (
      <SvgNodeWrapper x={x} y={y}>
        {/* Interactive Bulb centered at 0,0 */}
        <foreignObject x={-15} y={-15} width="30" height="30">
          <div
            className={`w-full h-full flex items-center justify-center border-[1.5px] rounded-[4px] transition-all duration-150 ${getContainerStyles()}`}
            title={value === "Invalid" ? "Invalid State (Race Condition)" : ""}
          >
            {value === "Invalid" ? (
              <Info className="w-4 h-4" />
            ) : (
              <Lightbulb className="w-4 h-4" />
            )}
          </div>
        </foreignObject>

        {/* Label (right) */}
        <text x={22} y={4} fontSize="12" fontWeight="600" fill="currentColor">
          {label}
        </text>
      </SvgNodeWrapper>
    );
  },
);

export default SvgOutputNode;
