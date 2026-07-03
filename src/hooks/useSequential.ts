import { useState, useRef, useEffect, useCallback } from "react";
import { CircuitState, SequentialCircuitDefinition } from "@/src/libs/types";

export const useSequential = (circuitConfig: SequentialCircuitDefinition) => {
  const [inputs, setInputs] = useState<Record<string, number>>({});
  const [outputs, setOutputs] = useState<CircuitState>({});
  const stateRef = useRef<CircuitState>({});
  const inputsRef = useRef<Record<string, number>>({});

  useEffect(() => {
    const initInputs: Record<string, number> = {};
    circuitConfig.inputs.forEach((inp: string) => (initInputs[inp] = 0));

    const initOutputs: CircuitState = {};
    circuitConfig.outputs.forEach((o: string) => (initOutputs[o] = 0));

    setInputs(initInputs);
    setOutputs(initOutputs);
    inputsRef.current = initInputs;
    stateRef.current = initOutputs;
  }, [circuitConfig]);

  const reset = useCallback(() => {
    const initInputs: Record<string, number> = {};
    circuitConfig.inputs.forEach((inp: string) => (initInputs[inp] = 0));

    const initOutputs: CircuitState = {};
    circuitConfig.outputs.forEach((o: string) => (initOutputs[o] = 0));

    setInputs(initInputs);
    setOutputs(initOutputs);
    inputsRef.current = initInputs;
    stateRef.current = initOutputs;
  }, [circuitConfig]);

  const toggleInput = useCallback((name: string) => {
    const current = inputsRef.current;
    const currentVal = current[name];
    const nextVal = currentVal === 1 ? 0 : 1;
    const nextInputs = { ...current, [name]: nextVal };

    const isClocked = circuitConfig.inputs.includes("CLK");
    const isRisingEdge = name === "CLK" && current["CLK"] === 0 && nextVal === 1;

    inputsRef.current = nextInputs;
    setInputs(nextInputs);

    if (!isClocked || isRisingEdge) {
      const nextOutputs = circuitConfig.evaluate(
        nextInputs,
        stateRef.current,
        isRisingEdge
      );
      stateRef.current = nextOutputs;
      setOutputs(nextOutputs);
    }
  }, [circuitConfig]);

  return { inputs, outputs, toggleInput, reset };
};