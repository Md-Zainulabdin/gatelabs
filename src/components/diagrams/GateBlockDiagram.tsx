import { SvgInputNode } from "@/src/components/svg/SvgInputNode";
import { SvgOutputNode } from "@/src/components/svg/SvgOutputNode";
import { LogicState } from "@/src/libs/types";

const wireColor = (value: LogicState | number | undefined) => {
  if (value === 1) return "#475bff";
  if (value === "Invalid") return "#ef4444";
  return "#c4c1b9";
};

interface Props {
  name: string;
  inputs: {
    A: number | undefined;
    B?: number | undefined;
  };
  outputs: {
    Y: LogicState | number | undefined;
  };
  onToggle: (name: string) => void;
}

export const GateBlockDiagram = ({
  name,
  inputs,
  outputs,
  onToggle,
}: Props) => {
  const hasTwoInputs = inputs.B !== undefined;

  // Input positions
  const inputAY = hasTwoInputs ? 70 : 100; // center if single input
  const inputBY = 130;

  // Output always centered
  const outputY = 100;

  return (
    <svg viewBox="0 0 400 200" className="w-full h-full text-[#141413]">
      {/* Gate Box */}
      <rect
        x="120"
        y="40"
        width="160"
        height="120"
        rx="4"
        fill="#ffffff"
        stroke="currentColor"
        strokeWidth="1.75"
      />

      {/* Gate Name */}
      <text x="200" y="105" fontSize="14" textAnchor="middle" fontWeight="600" fill="currentColor">
        {name.toUpperCase()}
      </text>

      {/* Input A */}
      <line
        x1="60"
        y1={inputAY}
        x2="120"
        y2={inputAY}
        stroke={wireColor(inputs.A)}
        strokeWidth="2"
      />

      <SvgInputNode
        x={60}
        y={inputAY}
        label="A"
        value={inputs.A ?? 0}
        onToggle={() => onToggle("A")}
      />

      {/* Input B (only if exists) */}
      {hasTwoInputs && (
        <>
          <line
            x1="60"
            y1={inputBY}
            x2="120"
            y2={inputBY}
            stroke={wireColor(inputs.B)}
            strokeWidth="2"
          />

          <SvgInputNode
            x={60}
            y={inputBY}
            label="B"
            value={inputs.B ?? 0}
            onToggle={() => onToggle("B")}
          />
        </>
      )}

      {/* Output Y */}
      <line
        x1="280"
        y1={outputY}
        x2="340"
        y2={outputY}
        stroke={wireColor(outputs.Y)}
        strokeWidth="2"
      />

      <SvgOutputNode
        x={340}
        y={outputY}
        label="Y"
        value={(outputs.Y ?? 0) as LogicState}
      />
    </svg>
  );
};

export default GateBlockDiagram;
