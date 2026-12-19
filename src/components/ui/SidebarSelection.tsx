import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

export interface SidebarSelectionItem {
  id: string;
  label: ReactNode;
}

interface SidebarSelectionProps {
  items: SidebarSelectionItem[];
  selectedId: string;
  onSelect: (id: string) => void;
  className?: string;
}

/**
 * Reusable sidebar selection component.
 * Renders a list of selectable items and highlights the current selection.
 */
export const SidebarSelection = ({
  items,
  selectedId,
  onSelect,
  className,
}: SidebarSelectionProps) => {
  return (
    <div className={className ?? "sidebar-selection"}>
      {items.map((item, idx) => {
        const isActive = selectedId === item.id;

        return (
          <button
            key={item.id}
            onClick={() => onSelect(item.id)}
            className={`sidebar-selection-item ${
              isActive ? "sidebar-selection-item-active" : ""
            }`}
          >
            <span className="flex items-baseline gap-3 min-w-0">
              <span
                className={`font-mono text-[11px] shrink-0 ${
                  isActive ? "text-[#475bff]" : "text-[#b8b5ad]"
                }`}
              >
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span className="truncate">{item.label}</span>
            </span>
            <ChevronRight
              className={`w-3.5 h-3.5 shrink-0 transition-opacity ${
                isActive ? "opacity-100 text-[#475bff]" : "opacity-0"
              }`}
            />
          </button>
        );
      })}
    </div>
  );
};
