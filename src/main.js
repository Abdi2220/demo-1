import './style.css'
import * as THREE from "three";
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import { gsap } from 'gsap';

// scene
const scene = new THREE.Scene();

// sphere
const geometry = new THREE.SphereGeometry(2.5, 64, 64);
const material = new THREE.MeshPhongMaterial({
  color: 0x00ff83,
  shininess: 120,
  specular: 0x0a0a0a,
  roughness: 0.2
});

const mesh = new THREE.Mesh(geometry, material);
scene.add(mesh);

// sizes
const sizes = {
  width: window.innerWidth,
  height: window.innerHeight
};

// light
scene.add(new THREE.AmbientLight(0xffffff, 0.25));

// main light = strong highlights
const keyLight = new THREE.DirectionalLight(0xffffff, 1);
keyLight.position.set(5, 10, 7);
scene.add(keyLight);

const rimLight = new THREE.DirectionalLight(0x003322, 0.6);
rimLight.position.set(-5, -5, -5);
scene.add(rimLight);


scene.add(new THREE.AmbientLight(0xffffff, 0.3));

// camera
const camera = new THREE.PerspectiveCamera(
  45,
  sizes.width / sizes.height,
  0.1,
  100
);
camera.position.set(0, 0, 10);
scene.add(camera);

// renderer
const canvas = document.querySelector('.webgl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setSize(sizes.width, sizes.height);
renderer.setPixelRatio(2);
renderer.setClearColor(0x000000);

// controls
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.enablePan = false
controls.enableZoom = false;
controls.dampingFactor = 0.05;
controls.target.set(0, 0, 0);
controls.autoRotate = true;
controls.autoRotateSpeed = 5

// resize
window.addEventListener("resize", () => {
  sizes.width = window.innerWidth;
  sizes.height = window.innerHeight;

  camera.aspect = sizes.width / sizes.height;
  camera.updateProjectionMatrix();

  renderer.setSize(sizes.width, sizes.height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});

// loop
const loop = () => {
  controls.update();
  renderer.render(scene, camera);
  requestAnimationFrame(loop);
};

loop();


// timeline magic

const tl = gsap.timeline({ defaults: { duration: 1 } })
tl.fromTo(mesh.scale, {z:0, x:0, y:0}, {z: 1, x: 1, y: 1})


let mouseDown = false
let rgp = [12,23,55];
window.addEventListener("mousedown", () => (mouseDown= true))
window.addEventListener('mouseup', () => (mouseup = false))


window.addEventListener('mousemove', (e) => {
  if(mouseDown){
    rgp = [
      Math.round((e.pageX / sizes.width) * 255),
      Math.round((e.pageY / sizes.height) * 255),
      150,
    ]

    let newColor = new THREE.Color(`rgb(${rgp.join(",")})`);
    gsap.to(mesh.material.color, {
      r: newColor.r,
      g:newColor.g,
      b: newColor.b,
    })
  }
})