import { useEffect, useState } from "react";
import { Download } from "lucide-react";

import { ICS } from "@/src/libs/constants";
import { SidebarSelection } from "@/src/components/ui/SidebarSelection";

/**
 * View for TTL IC reference data.
 * Displays pinout tables and datasheet links for selected ICs.
 */
export const ICsView = ({ initialId }: { initialId?: string }) => {
  const resolvedInitial =
    initialId && initialId in ICS ? initialId : "7408";

  const [selectedIC, setSelectedIC] = useState<string>(resolvedInitial);

  useEffect(() => {
    if (initialId && initialId in ICS) {
      setSelectedIC(initialId);
    }
  }, [initialId]);

  const ic = ICS[selectedIC];

  return (
    <div className="max-w-6xl mx-auto px-6 md:px-10 py-10 md:py-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
      {/* SIDEBAR */}
      <div className="lg:col-span-3">
        <div className="sidebar">
          <h2 className="section-title">TTL 74-Series</h2>
          <SidebarSelection
            items={Object.keys(ICS).map((id) => ({
              id,
              label: `${id} · ${ICS[id].name.split(" ").slice(1).join(" ")}`,
            }))}
            selectedId={selectedIC}
            onSelect={setSelectedIC}
          />
        </div>
      </div>

      {/* CONTENT */}
      <div className="lg:col-span-9">
        <div className="card space-y-10">
          <div className="border-b border-[#141413] pb-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="display text-4xl text-balance text-[#141413]">
                  {ic.name}
                </h1>
              </div>
              <p className="text-[#5c5b57] text-[15px] leading-relaxed max-w-2xl">
                {ic.description}
              </p>
              <span className="inline-block font-mono text-[11px] text-[#9e9c96] pt-1">
                Standard DIP-14 Package
              </span>
            </div>

            <a
              href={ic.datasheetUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary px-3.5 py-2 text-xs shrink-0 self-start"
            >
              <Download className="w-3.5 h-3.5" />
              Datasheet
            </a>
          </div>

          {/* DIP-14 Package Diagram */}
          <section className="space-y-3">
            <h3 className="section-heading">Package Pinout</h3>
            <div className="panel-block py-10">
              <div className="relative w-48 h-64 bg-[#141413] border border-[#2a2a28] rounded-[4px] flex flex-col items-center justify-center shadow-sm">
                <div className="absolute top-0 w-10 h-3 bg-[#faf9f7] rounded-b-full border-b border-x border-[#e6e4df]" />
                <div className="absolute top-4 left-4 w-2 h-2 rounded-full bg-[#475bff]" />
                <div className="text-white/90 font-mono text-xs mb-3 tracking-wider">
                  {selectedIC}
                </div>

                <div className="absolute -left-5 top-6 flex flex-col gap-4">
                  {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                    <div key={n} className="flex items-center">
                      <div className="w-5 h-3 bg-[#d4d2cc] rounded-l-[2px]" />
                      <span className="ml-1.5 text-[9px] text-white/80 font-mono">
                        {n}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="absolute -right-5 top-6 flex flex-col gap-4 items-end">
                  {[14, 13, 12, 11, 10, 9, 8].map((n) => (
                    <div
                      key={n}
                      className="flex items-center flex-row-reverse"
                    >
                      <div className="w-5 h-3 bg-[#d4d2cc] rounded-r-[2px]" />
                      <span className="mr-1.5 text-[9px] text-white/80 font-mono">
                        {n}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="text-white/15 text-2xl font-mono font-semibold tracking-widest rotate-90 select-none">
                  TTL
                </div>
              </div>
            </div>
          </section>

          {/* Pin Configuration Table */}
          <section className="space-y-3">
            <h3 className="section-heading">Detailed Pin Configuration</h3>
            <div className="table-panel">
              <table className="w-full table-stripe truth-table">
                <thead>
                  <tr>
                    <th className="text-center">Pin</th>
                    <th className="text-center">Name</th>
                    <th className="text-center">Type</th>
                  </tr>
                </thead>
                <tbody>
                  {ic.pinout.map((pin) => (
                    <tr
                      key={pin.id}
                      className="hover:bg-[#faf9f7] transition-colors text-center"
                    >
                      <td className="font-mono text-sm font-semibold text-[#141413]">
                        {pin.id}
                      </td>
                      <td className="font-mono text-sm text-[#5c5b57]">
                        {pin.name}
                      </td>
                      <td>
                        <span
                          className={`inline-block px-2 py-0.5 text-[10px] font-mono font-medium uppercase tracking-wider rounded-[3px] ${
                            pin.type === "power"
                              ? "bg-red-50 text-red-600"
                              : pin.type === "ground"
                                ? "bg-[#f2f0eb] text-[#5c5b57]"
                                : pin.type === "input"
                                  ? "bg-[#475bff]/10 text-[#475bff]"
                                  : "bg-emerald-50 text-emerald-700"
                          }`}
                        >
                          {pin.type}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Power & Ground Summary */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 border border-[#e6e4df] rounded-[6px] bg-[#faf9f7]">
              <span className="block font-mono text-[10px] text-[#9e9c96] uppercase mb-1.5 tracking-wider">
                Power Pin 14
              </span>
              <span className="text-lg font-medium text-[#141413]">
                VCC (+5V)
              </span>
              <p className="text-xs text-[#5c5b57] mt-1">
                Connect to positive supply voltage.
              </p>
            </div>
            <div className="p-5 border border-[#e6e4df] rounded-[6px] bg-[#faf9f7]">
              <span className="block font-mono text-[10px] text-[#9e9c96] uppercase mb-1.5 tracking-wider">
                Ground Pin 7
              </span>
              <span className="text-lg font-medium text-[#141413]">
                GND (0V)
              </span>
              <p className="text-xs text-[#5c5b57] mt-1">
                Connect to common ground.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
