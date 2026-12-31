// Scale person (1.80 m) placed beside the vehicle. Used by viewer.js of this page.
export const FIGURE_AT = [1.45, 0, 5.0];
// distance at which the whole model fits the window, narrow phones too
export function fitDistance(THREE, camera, size) {
  const v = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)), wide = Math.hypot(size.x, size.z) / 2 * .80;
  return Math.max(size.y / 2 / v, wide / (v * camera.aspect)) * 1.08 + wide * .8;
}
export function addCallouts({ scene, loader, groundY, figureUrl }) {
  loader.load(figureUrl, (g) => {
    const figure = g.scene;
    figure.position.set(FIGURE_AT[0], groundY, FIGURE_AT[2]);
    figure.rotation.y = Math.PI / 4;
    scene.add(figure);
  });
  return function update() {};
}
