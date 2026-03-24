import { OrthographicCamera, PerspectiveCamera, WebGLRenderer } from "three";
import { updateOrthoFrustum } from "./setupOrthoCamera";

export const setupResize = (
  container: HTMLDivElement,
  renderer: WebGLRenderer,
  camera: PerspectiveCamera,
  orthoCamera: OrthographicCamera,
) => {
  const handleResize = () => {
    const [width, height] = [container.clientWidth, container.clientHeight];
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    updateOrthoFrustum(orthoCamera, width, height);
    renderer.setSize(width, height);
  };

  window.addEventListener("resize", handleResize);
  handleResize();

  return () => {
    window.removeEventListener("resize", handleResize);
  };
};
