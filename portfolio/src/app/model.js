import {
  WebGLRenderer,
  OrthographicCamera,
  TextureLoader,
  ShaderMaterial,
  Mesh,
  Scene,
  SRGBColorSpace,
} from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

// Match the orthographic lens and 15° elevation in art/workstation.py.
// Project the Cycles lighting onto the actual mesh, so the browser only
// needs to redraw a small transparent canvas while the pointer moves.
export async function mountMac(stage, signal) {
  const canvas = stage.querySelector("canvas");
  const screen = stage.querySelector(".crt");
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!gl) return;
  const floor = new Image();
  floor.src = "/floor.webp";
  const [{ scene: model }, texture] = await Promise.all([
    new GLTFLoader().loadAsync("/mac.glb"),
    new TextureLoader().loadAsync("/studio.webp"),
    floor.decode(),
  ]);
  if (signal.aborted) return;
  texture.colorSpace = SRGBColorSpace;
  const renderer = new WebGLRenderer({
    canvas,
    context: gl,
    alpha: true,
    antialias: true,
  });
  const camera = new OrthographicCamera(-4, 4, 4, -4, 0.1, 60);
  const elevation = Math.PI / 12;
  const tilt = Math.sin(elevation);
  const height = Math.cos(elevation);
  camera.up.set(0, 0, 1);
  camera.position.set(0, -30 * height, 3.28 / height + 30 * tilt);
  camera.lookAt(0, 0, 3.28 / height);
  const scene = new Scene();
  const material = new ShaderMaterial({
    uniforms: { photo: { value: texture } },
    vertexShader: `
      varying vec2 photoUV;
      varying float side;
      void main(){
        photoUV = vec2(position.x / 22.0, (dot(position.yz,vec2(0.258819,0.965926))-3.28)/16.0)+.5;
        side = smoothstep(.88,1.,abs(normal.x));
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }`,
    fragmentShader: `
      uniform sampler2D photo;
      varying vec2 photoUV;
      varying float side;
      void main(){
        gl_FragColor = mix(texture2D(photo,photoUV),vec4(.49,.405,.31,1.),side);
        #include <colorspace_fragment>
      }`,
  });
  model.updateMatrixWorld();
  model.traverse((o) => {
    if (!o.isMesh) return;
    const geo = o.geometry.applyMatrix4(o.matrixWorld);
    const mesh = new Mesh(geo, material);
    scene.add(mesh);
  });
  if (!scene.children.length) throw Error("No Mac mesh");
  let angle = 0,
    target = 0,
    frame = 0;
  function draw() {
    angle += (target - angle) * 0.13;
    if (Math.abs(target - angle) < 0.0001) angle = target;
    // Rotate about the glass face at y = -0.30.
    scene.rotation.z = angle;
    scene.position.set(-0.3 * Math.sin(angle), 0.3 * (Math.cos(angle) - 1), 0);
    screen.style.transform =
      "matrix(" + Math.cos(angle) + "," + -tilt * Math.sin(angle) + ",0,1,0,0)";
    renderer.render(scene, camera);
    frame = target === angle ? 0 : requestAnimationFrame(draw);
  }
  function aim(value) {
    target = value;
    if (!frame) frame = requestAnimationFrame(draw);
  }
  function resize() {
    const size = Math.min(
      1760,
      Math.round(canvas.clientWidth * devicePixelRatio),
    );
    renderer.setSize(size, size, false);
    renderer.render(scene, camera);
  }
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();
  stage.classList.add("interactive");
  window.addEventListener(
    "pointermove",
    (e) => {
      if (!stage.closest(".inside")) aim((e.clientX / innerWidth - 0.5) * 0.22);
    },
    { signal },
  );
  document.addEventListener("pointerleave", () => aim(0), { signal });
  function dispose() {
    cancelAnimationFrame(frame);
    observer.disconnect();
    stage.classList.remove("interactive");
    screen.style.transform = "";
    scene.children.forEach((o) => o.geometry.dispose());
    material.dispose();
    texture.dispose();
    renderer.dispose();
  }
  signal.addEventListener("abort", dispose, { once: true });
  canvas.addEventListener("webglcontextlost", dispose, { once: true, signal });
}
