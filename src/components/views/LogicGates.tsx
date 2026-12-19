import { useEffect, useState } from "react";
import { evaluateGate, GATES } from "@/src/libs/constants";
import GateBlockDiagram from "@/src/components/diagrams/GateBlockDiagram";
import { GateType, LogicValue } from "@/src/libs/types";
import { SidebarSelection } from "@/src/components/ui/SidebarSelection";
import { TruthTable } from "@/src/components/ui/TruthTable";
import { OptimizedImage } from "@/src/components/ui/OptimizedImage";

/**
 * View for primitive logic gates.
 * Allows selection of a gate and interactive input toggling.
 */
export const LogicGatesView = ({ initialId }: { initialId?: string }) => {
  const resolvedInitial =
    initialId && initialId in GATES ? (initialId as GateType) : GateType.AND;

  const [selectedGate, setSelectedGate] = useState<GateType>(resolvedInitial);
  const [inputs, setInputs] = useState<LogicValue[]>(
    resolvedInitial === GateType.NOT
      ? [LogicValue.LOW]
      : [LogicValue.LOW, LogicValue.LOW],
  );

  useEffect(() => {
    if (initialId && initialId in GATES) {
      const gateType = initialId as GateType;
      setSelectedGate(gateType);
      setInputs(
        gateType === GateType.NOT
          ? [LogicValue.LOW]
          : [LogicValue.LOW, LogicValue.LOW],
      );
    }
  }, [initialId]);

  const gate = GATES[selectedGate];
  const output = evaluateGate(selectedGate, inputs as number[]) as LogicValue;

  const selectGate = (type: GateType) => {
    setSelectedGate(type);
    setInputs(
      type === GateType.NOT
        ? [LogicValue.LOW]
        : [LogicValue.LOW, LogicValue.LOW],
    );
  };

  const toggleInput = (index: number) => {
    const next = [...inputs];
    next[index] =
      next[index] === LogicValue.HIGH ? LogicValue.LOW : LogicValue.HIGH;
    setInputs(next);
  };

  const isActiveRow = (rowInputs: LogicValue[]) =>
    JSON.stringify(rowInputs) === JSON.stringify(inputs);

  return (
    <div className="max-w-6xl mx-auto px-6 md:px-10 py-10 md:py-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
      {/* SIDEBAR */}
      <div className="lg:col-span-3">
        <div className="sidebar">
          <h2 className="section-title">Primitive Gates</h2>
          <SidebarSelection
            items={Object.values(GateType).map((type) => ({
              id: type,
              label: `${type} Gate`,
            }))}
            selectedId={selectedGate}
            onSelect={(id) => selectGate(id as GateType)}
          />
        </div>
      </div>

      {/* CONTENT */}
      <div className="lg:col-span-9">
        <div className="card space-y-10">
          {/* Title & Description */}
          <div className="border-b border-[#141413] pb-6 space-y-2.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h1 className="display text-4xl text-balance text-[#141413]">
                {gate.name}
              </h1>
              <span className="font-mono text-xs text-[#475bff] bg-[#475bff]/8 px-2.5 py-1 rounded-[4px]">
                &ldquo;{gate.mnemonic}&rdquo;
              </span>
            </div>
            <p className="text-[#5c5b57] text-[15px] leading-relaxed max-w-2xl">
              {gate.description}
            </p>
          </div>

          {/* Expressions */}
          <div className="space-y-3">
            <h3 className="section-heading">Logic Expression</h3>
            <div className="font-mono text-sm bg-[#faf9f7] border border-[#e6e4df] rounded-[4px] px-4 py-3 text-[#141413]">
              {gate.expression}
            </div>
          </div>

          {/* Logic Symbol */}
          <div className="space-y-3">
            <h3 className="section-heading">Logic Symbol</h3>
            <div className="panel-block">
              <div className="w-full max-w-md flex items-center justify-center">
                <OptimizedImage src={gate.imagePath} alt={gate.name} />
              </div>
            </div>
          </div>

          {/* Block Diagram */}
          <div className="space-y-3">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="section-heading">Block Diagram</h3>
              <span className="font-mono text-[11px] text-[#9e9c96]">
                Click inputs to toggle
              </span>
            </div>

            <div className="panel-block">
              <div className="w-full max-w-md flex items-center justify-center">
                <GateBlockDiagram
                  name={gate.name}
                  inputs={
                    selectedGate === GateType.NOT
                      ? { A: inputs[0] }
                      : { A: inputs[0], B: inputs[1] }
                  }
                  outputs={{ Y: output }}
                  onToggle={(label: string) => {
                    const idx = label === "A" ? 0 : 1;
                    toggleInput(idx);
                  }}
                />
              </div>
            </div>
          </div>

          {/* Truth Table */}
          <section className="space-y-3">
            <h3 className="section-heading">Truth Table</h3>
            <TruthTable
              headers={[
                ...inputs.map((_, i) => `${String.fromCharCode(65 + i)}`),
                "Output (Y)",
              ]}
              rows={gate.truthTable}
              rowKey={(_, index) => index}
              isActiveRow={(row: (typeof gate.truthTable)[number]) =>
                isActiveRow(row.inputs)
              }
              renderRow={(row: (typeof gate.truthTable)[number]) => (
                <>
                  {row.inputs.map((v, j) => (
                    <td key={j} className="font-mono">
                      {v}
                    </td>
                  ))}
                  <td className="font-mono font-semibold">{row.output}</td>
                </>
              )}
            />
          </section>
        </div>
      </div>
    </div>
  );
};
