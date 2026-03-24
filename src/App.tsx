import "./App.css";
import { useState } from "react";
import { SceneManager } from "./scene";
import { SceneToolbar } from "./ui";

function App() {
  const [addRequestId, setAddRequestId] = useState(0);
  const [is2DMode, setIs2DMode] = useState(false);

  return (
    <main className="engine-root">
      <SceneToolbar
        is2DMode={is2DMode}
        onAddObject={() => setAddRequestId((value) => value + 1)}
        onToggleView={() => setIs2DMode((value) => !value)}
      />
      <SceneManager addRequestId={addRequestId} is2DMode={is2DMode} />
    </main>
  );
}

export default App;
