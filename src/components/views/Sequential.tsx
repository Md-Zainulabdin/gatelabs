import { useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";
import { SEQUENTIAL_CIRCUITS } from "@/src/libs/constants";
import { useSequential } from "@/src/hooks/useSequential";
import { SidebarSelection } from "@/src/components/ui/SidebarSelection";
import { TruthTable } from "@/src/components/ui/TruthTable";
import { OptimizedImage } from "@/src/components/ui/OptimizedImage";

/**
 * View for sequential circuits.
 * Handles input toggles, clock logic, and stateful outputs.
 */
export const SequentialView = ({ initialId }: { initialId?: string }) => {
  const resolvedInitial =
    initialId && initialId in SEQUENTIAL_CIRCUITS ? initialId : "sr-latch";

  const [selectedCircuitId, setSelectedCircuitId] =
    useState<string>(resolvedInitial);

  useEffect(() => {
    if (initialId && initialId in SEQUENTIAL_CIRCUITS) {
      setSelectedCircuitId(initialId);
    }
  }, [initialId]);

  const circuit = SEQUENTIAL_CIRCUITS[selectedCircuitId];

  const { inputs, outputs, toggleInput, reset } = useSequential(circuit);

  const isRowActive = (row: Record<string, any>): boolean => {
    return circuit.inputs.every((inp) => {
      const val = row[inp];
      if (val === "↑") return inputs["CLK"] === 1;
      if (typeof val === "number") return inputs[inp] === val;
      return true;
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-6 md:px-10 py-10 md:py-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
      {/* LEFT SIDEBAR */}
      <div className="lg:col-span-3">
        <div className="sidebar">
          <h2 className="section-title">Sequential Circuits</h2>
          <SidebarSelection
            items={Object.keys(SEQUENTIAL_CIRCUITS).map((id) => ({
              id,
              label: SEQUENTIAL_CIRCUITS[id].name,
            }))}
            selectedId={selectedCircuitId}
            onSelect={setSelectedCircuitId}
          />
        </div>
      </div>

      {/* RIGHT CONTENT */}
      <div className="lg:col-span-9">
        <div className="card space-y-10">
          <div className="border-b border-[#141413] pb-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            {/* Title & Description */}
            <div className="space-y-2.5">
              <h1 className="display text-4xl text-balance text-[#141413]">
                {circuit.name}
              </h1>
              <p className="text-[#5c5b57] text-[15px] leading-relaxed max-w-2xl">
                {circuit.description}
              </p>
            </div>

            <button
              onClick={reset}
              aria-label="Reset circuit inputs and outputs"
              className="btn-secondary px-3.5 py-2 text-xs shrink-0 self-start"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>

          {/* Circuit Diagram */}
          {circuit.imagePath && (
            <div className="space-y-3">
              <h3 className="section-heading">Circuit Diagram</h3>

              <div className="panel-block">
                <div className="w-full max-w-md flex items-center justify-center">
                  <OptimizedImage src={circuit.imagePath} alt={circuit.name} />
                </div>
              </div>
            </div>
          )}

          {/* Block Diagram */}
          <section className="space-y-3">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="section-heading">Block Diagram</h3>
              <span className="font-mono text-[11px] text-[#9e9c96]">
                Click inputs or CLK to toggle
              </span>
            </div>
            <div className="panel-block">
              <div className="w-full max-w-md">
                {circuit.blockDiagram({ inputs, outputs, toggleInput })}
              </div>
            </div>
          </section>

          {/* Truth Table */}
          <section className="space-y-3">
            <h3 className="section-heading">Truth Table / State Table</h3>
            <TruthTable
              headers={[
                ...circuit.inputs.map((input) => `${input}`),
                ...circuit.outputs.map((output) => `${output}`),
              ]}
              rows={circuit.truthTable}
              isActiveRow={isRowActive}
              renderRow={(row) => (
                <>
                  {circuit.inputs.map((input) => (
                    <td key={input} className="font-mono">
                      {row[input]}
                    </td>
                  ))}
                  {circuit.outputs.map((output) => (
                    <td key={output} className="font-mono font-semibold">
                      {row[output]}
                    </td>
                  ))}
                </>
              )}
            />
          </section>
        </div>
      </div>
    </div>
  );
};
