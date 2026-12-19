import { useEffect, useState } from "react";
import { useCombinational } from "@/src/hooks/useCombinational";
import { COMBINATIONAL_CIRCUITS } from "@/src/libs/constants";
import { SidebarSelection } from "@/src/components/ui/SidebarSelection";
import { TruthTable } from "@/src/components/ui/TruthTable";
import { OptimizedImage } from "@/src/components/ui/OptimizedImage";

/**
 * View for combinational circuits.
 * Manages the selected circuit and exposes interactive input toggles.
 */
export const CombinationalView = ({ initialId }: { initialId?: string }) => {
  const resolvedInitial =
    initialId && initialId in COMBINATIONAL_CIRCUITS
      ? initialId
      : "half-adder";

  const [selectedCircuitId, setSelectedCircuitId] =
    useState<string>(resolvedInitial);

  useEffect(() => {
    if (initialId && initialId in COMBINATIONAL_CIRCUITS) {
      setSelectedCircuitId(initialId);
    }
  }, [initialId]);

  const circuit = COMBINATIONAL_CIRCUITS[selectedCircuitId];

  const { inputs, outputs, toggleInput } = useCombinational(circuit);

  return (
    <div className="max-w-6xl mx-auto px-6 md:px-10 py-10 md:py-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
      {/* LEFT SIDEBAR */}
      <div className="lg:col-span-3">
        <div className="sidebar">
          <h2 className="section-title">Combinational Circuits</h2>

          <SidebarSelection
            items={Object.keys(COMBINATIONAL_CIRCUITS).map((id) => ({
              id,
              label: COMBINATIONAL_CIRCUITS[id].name,
            }))}
            selectedId={selectedCircuitId}
            onSelect={setSelectedCircuitId}
          />
        </div>
      </div>

      {/* RIGHT CONTENT */}
      <div className="lg:col-span-9">
        <div className="card space-y-10">
          {/* Title & Description */}
          <div className="border-b border-[#141413] pb-6 space-y-2.5">
            <h1 className="display text-4xl text-balance text-[#141413]">
              {circuit.name}
            </h1>
            <p className="text-[#5c5b57] text-[15px] leading-relaxed max-w-2xl">
              {circuit.description}
            </p>
          </div>

          {/* Expressions */}
          <div className="space-y-3">
            <h3 className="section-heading">Logic Expression</h3>
            <div className="space-y-2">
              {circuit?.expression?.map((exp, i) => (
                <div
                  key={i}
                  className="font-mono text-sm bg-[#faf9f7] border border-[#e6e4df] rounded-[4px] px-4 py-3 text-[#141413]"
                >
                  {exp}
                </div>
              ))}
            </div>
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
          <div className="space-y-3">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="section-heading">Block Diagram</h3>
              <span className="font-mono text-[11px] text-[#9e9c96]">
                Click inputs to toggle
              </span>
            </div>

            <div className="panel-block">
              <div className="w-full max-w-md flex items-center justify-center">
                {circuit.blockDiagram({ inputs, outputs, toggleInput })}
              </div>
            </div>
          </div>

          {/* Truth Table */}
          <section className="space-y-3">
            <h3 className="section-heading">Truth Table</h3>

            <TruthTable
              headers={[
                ...circuit.inputs.map((input) => input),
                ...circuit.outputs.map((output) => output),
              ]}
              rows={circuit.truthTable}
              isActiveRow={(row) =>
                circuit.inputs.every(
                  (input) => String(row[input]) === String(inputs[input]),
                )
              }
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
