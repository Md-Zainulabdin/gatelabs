import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import Footer from "@/src/components/ui/Footer";
import {
  COMBINATIONAL_CIRCUITS,
  GATES,
  ICS,
  SEQUENTIAL_CIRCUITS,
} from "@/src/libs/constants";

interface HeroProps {
  onExplore: (tab: string, itemId?: string) => void;
}

interface CurriculumItem {
  id: string;
  title: string;
  subtitle: string;
  meta: string;
}

interface CurriculumModule {
  number: string;
  title: string;
  summary: string;
  tabId: string;
  items: CurriculumItem[];
}

export const Hero = ({ onExplore }: HeroProps) => {
  const gateEntries = Object.values(GATES);
  const combinationalEntries = Object.values(COMBINATIONAL_CIRCUITS);
  const sequentialEntries = Object.values(SEQUENTIAL_CIRCUITS);
  const icEntries = Object.values(ICS);

  const totalItems =
    gateEntries.length +
    combinationalEntries.length +
    sequentialEntries.length +
    icEntries.length;

  const modules: CurriculumModule[] = [
    {
      number: "01",
      title: "Logic Gates",
      summary: `${gateEntries.length} Gates · Primitive logic`,
      tabId: "gates",
      items: gateEntries.map((gate) => ({
        id: gate.type,
        title: gate.name,
        subtitle: gate.mnemonic,
        meta: gate.expression,
      })),
    },
    {
      number: "02",
      title: "Combinational Circuits",
      summary: `${combinationalEntries.length} Circuits · Stateless logic`,
      tabId: "combinational",
      items: combinationalEntries.map((circuit) => ({
        id: circuit.id,
        title: circuit.name,
        subtitle: circuit.description,
        meta: `${circuit.inputs.length} in · ${circuit.outputs.length} out`,
      })),
    },
    {
      number: "03",
      title: "Sequential Circuits",
      summary: `${sequentialEntries.length} Circuits · Clocked memory`,
      tabId: "sequential",
      items: sequentialEntries.map((circuit) => ({
        id: circuit.id,
        title: circuit.name,
        subtitle: circuit.description,
        meta: `${circuit.inputs.length} in · ${circuit.outputs.length} out`,
      })),
    },
    {
      number: "04",
      title: "TTL 74-Series ICs",
      summary: `${icEntries.length} ICs · DIP-14 pinouts`,
      tabId: "ics",
      items: icEntries.map((ic) => ({
        id: ic.id,
        title: ic.name,
        subtitle: ic.description,
        meta: "DIP-14",
      })),
    },
  ];

  const scrollToContents = () => {
    document
      .getElementById("contents")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="w-full bg-[#faf9f7]">
      {/* HERO */}
      <section className="max-w-6xl mx-auto px-6 md:px-10 pt-16 pb-20 md:pt-24 md:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="max-w-4xl"
        >
          <h1 className="display text-[2.75rem] text-balance sm:text-[4.25rem] sm:leading-[1.02] text-[#141413]">
            Flip the bit, see how
            <br />
            digital logic works{" "}
            <span className="text-[#475bff]">one gate at a time.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base sm:text-lg md:text-[20px] text-[#5c5b57] font-normal leading-[1.55]">
            Explore primitive gates, combinational &amp; sequential circuits,
            and TTL 74-series ICs with interactive diagrams and live truth
            tables.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3.5">
            <button
              onClick={() => onExplore("gates", "AND")}
              className="btn-primary px-5 py-3 text-sm"
            >
              Start with &ldquo;AND Gate&rdquo;
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={scrollToContents}
              className="btn-secondary px-5 py-3 text-sm"
            >
              Browse the contents
            </button>
          </div>
        </motion.div>
      </section>

      {/* THREE PANES OVERVIEW */}
      <section className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-24">
        <h2 className="display text-4xl text-balance text-[#141413] max-w-md mb-10">
          Every circuit runs three views in real time.
        </h2>

        <div className="border-t border-[#141413]">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#e6e4df]">
            {[
              {
                title: "Diagram",
                step: "1/3",
                body: "Toggle inputs directly on the interactive block diagram and watch signals propagate through wires immediately.",
              },
              {
                title: "Expression",
                step: "2/3",
                body: "Inspect the Boolean expression and hardware schematic symbol behind every gate and combinational circuit.",
              },
              {
                title: "Truth Table",
                step: "3/3",
                body: "Every input combination mapped out cleanly, with the matching active state highlighted as you toggle.",
              },
            ].map((pane, index) => (
              <div
                key={pane.title}
                className={`py-8 ${
                  index === 0
                    ? "md:pr-8"
                    : index === 1
                      ? "md:px-8"
                      : "md:pl-8"
                }`}
              >
                <div className="flex items-baseline justify-between mb-3">
                  <h3 className="text-xl font-medium tracking-[-0.02em] text-[#141413]">
                    {pane.title}
                  </h3>
                  <span className="font-mono text-xs text-[#9e9c96]">
                    {pane.step}
                  </span>
                </div>
                <p className="text-[14.5px] text-[#5c5b57] leading-relaxed">
                  {pane.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Signal legend */}
        <div className="mt-6 bg-[#f2f0eb] rounded-[4px] px-5 py-3.5 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-[#5c5b57]">
          <span className="font-medium text-[#141413]">
            Every signal is one of:
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#475bff]" />
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#141413]">
              HIGH (1)
            </span>
            <span>active logic signal</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#141413]" />
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#141413]">
              LOW (0)
            </span>
            <span>inactive state</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#ef4444]" />
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#141413]">
              INVALID
            </span>
            <span>race or forbidden state</span>
          </span>
        </div>
      </section>

      {/* CONTENTS / CURRICULUM */}
      <section
        id="contents"
        className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-24"
      >
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6">
          <h2 className="display text-4xl text-balance text-[#141413]">
            Contents
          </h2>
          <span className="font-mono text-xs text-[#9e9c96]">
            {modules.length} Modules · {totalItems} Circuits &amp; ICs · Free
            &amp; Open Source
          </span>
        </div>

        <div className="divide-y divide-[#141413] border-t border-[#141413]">
          {modules.map((mod) => (
            <div
              key={mod.number}
              className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10"
            >
              {/* Module Header */}
              <div className="lg:col-span-4 flex items-start gap-5">
                <span className="text-[40px] font-normal tracking-[-0.03em] leading-none text-[#c4c1b9] tabular-nums select-none">
                  {mod.number}
                </span>
                <div>
                  <button
                    onClick={() => onExplore(mod.tabId)}
                    className="text-left text-xl font-medium tracking-[-0.02em] text-[#141413] hover:text-[#475bff] transition-colors cursor-pointer"
                  >
                    {mod.title}
                  </button>
                  <p className="text-xs text-[#9e9c96] mt-1">{mod.summary}</p>
                </div>
              </div>

              {/* Module Items */}
              <div className="lg:col-span-8 flex flex-col divide-y divide-[#e6e4df]">
                {mod.items.map((item, idx) => (
                  <button
                    key={item.id}
                    onClick={() => onExplore(mod.tabId, item.id)}
                    className="group w-full flex items-baseline justify-between gap-4 py-3 px-3 -mx-3 rounded-[4px] hover:bg-white transition-colors text-left cursor-pointer"
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span className="font-mono text-[11px] text-[#b8b5ad] shrink-0 w-5">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-2.5 min-w-0">
                        <span className="text-[14.5px] font-normal text-[#141413] group-hover:text-[#475bff] transition-colors shrink-0">
                          {item.title}
                        </span>
                        <span className="text-[13px] text-[#9e9c96] truncate">
                          {item.subtitle}
                        </span>
                      </div>
                    </div>
                    <span className="font-mono text-[11px] text-[#9e9c96] shrink-0 hidden sm:inline">
                      {item.meta}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BLUE CTA BANNER */}
      <section className="max-w-6xl mx-auto px-6 md:px-10 py-8">
        <div className="bg-[#475bff] rounded-[4px] px-8 py-10 md:px-12 md:py-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="display text-4xl text-balance text-white">
              Built in the open.
            </h2>
            <p className="text-sm md:text-[15px] text-white/80 mt-2">
              MIT licensed. 100% open source. Contributions welcome from the
              community.
            </p>
          </div>
          <a
            href="https://github.com/Md-Zainulabdin/gatelabs"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-[#141413] hover:bg-white/95 px-5 py-2.5 rounded-[4px] text-sm font-medium transition-colors shrink-0 self-start md:self-auto"
          >
            Contribute on GitHub
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* QUESTIONS */}
      <section className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-24">
        <h2 className="display text-4xl text-balance text-[#141413] mb-8">
          Questions
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
          {[
            {
              q: "Who is GateLabs for?",
              a: "Students in digital logic design, computer architecture, or electronics who want to test gates, circuits, and TTL pinouts interactively.",
            },
            {
              q: "Do I need hardware or software installed?",
              a: "No. Every logic gate, combinational circuit, flip-flop, and 74-series IC reference runs directly in your browser.",
            },
            {
              q: "How do sequential circuits simulate state?",
              a: "Latches and flip-flops preserve previous outputs and advance on rising clock edges, accurately handling NC, Toggle, and Invalid states.",
            },
            {
              q: "Is GateLabs free and open source?",
              a: "Yes. GateLabs is MIT-licensed, free for all students, and open to community contributions on GitHub.",
            },
          ].map((faq) => (
            <div key={faq.q} className="border-t border-[#e6e4df] pt-5">
              <h3 className="text-[15px] font-medium text-[#141413] mb-2">
                {faq.q}
              </h3>
              <p className="text-[14px] text-[#5c5b57] leading-relaxed">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};
