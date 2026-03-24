export type ViewMode = "2d" | "3d";

export interface EngineRuntime {
  addCube: VoidFunction;
  setViewMode: (mode: ViewMode) => void;
  dispose: VoidFunction;
}
