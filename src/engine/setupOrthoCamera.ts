import { OrthographicCamera } from "three";

const ORTHO_FRUSTUM_HEIGHT = 24;

export const createOrthoCamera = () => {
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 200);
  camera.position.set(0, 30, 0);
  camera.up.set(0, 0, -1);
  camera.lookAt(0, 0, 0);
  return camera;
};

export const updateOrthoFrustum = (
  camera: OrthographicCamera,
  width: number,
  height: number,
) => {
  const aspect = width / height;
  const frustumWidth = ORTHO_FRUSTUM_HEIGHT * aspect;
  camera.left = -frustumWidth / 2;
  camera.right = frustumWidth / 2;
  camera.top = ORTHO_FRUSTUM_HEIGHT / 2;
  camera.bottom = -ORTHO_FRUSTUM_HEIGHT / 2;
  camera.updateProjectionMatrix();
};
