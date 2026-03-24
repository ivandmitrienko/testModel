interface SceneToolbarProps {
  is2DMode: boolean;
  onAddObject: VoidFunction;
  onToggleView: VoidFunction;
}

export const SceneToolbar = ({
  is2DMode,
  onAddObject,
  onToggleView,
}: SceneToolbarProps) => {
  return (
    <section className="scene-toolbar" aria-label="Управление сценой">
      <div className="scene-toolbar-row">
        <button
          className="toolbar-button toolbar-button-primary"
          type="button"
          onClick={onAddObject}
        >
          Добавить объект
        </button>
        <button
          className="toolbar-button toolbar-button-secondary"
          type="button"
          onClick={onToggleView}
        >
          {is2DMode ? "3D вид" : "2D вид"}
        </button>
      </div>
      <p className="scene-toolbar-hint">
        Режим: <strong>{is2DMode ? "2D (план сверху)" : "3D"}</strong>. Выберите
        куб кликом и перемещайте его манипулятором.
      </p>
    </section>
  );
};
