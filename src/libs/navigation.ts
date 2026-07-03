import type { ComponentType } from "react";
import { Hero } from "@/src/components/ui/Hero";
import { LogicGatesView } from "@/src/components/views/LogicGates";
import { CombinationalView } from "@/src/components/views/Combinational";
import { SequentialView } from "@/src/components/views/Sequential";
import { ICsView } from "@/src/components/views/ICs";

export interface NavTab {
  id: string;
  label: string;
  component?: ComponentType<any>;
  disabled?: boolean;
  badge?: string;
}

export const NAV_TABS: NavTab[] = [
  { id: "gates", label: "Logic Gates", component: LogicGatesView },
  { id: "combinational", label: "Combinational", component: CombinationalView },
  { id: "sequential", label: "Sequential", component: SequentialView },
  { id: "ics", label: "IC's", component: ICsView },
  {
    id: "playground",
    label: "Playground",
    disabled: true,
    badge: "Soon",
  },
];
