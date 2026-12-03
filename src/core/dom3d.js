import * as THREE from "three";
import { D } from "./camera.js";
import { clamp, invLerp, smooth, easeOut } from "./timeline.js";

const F = new THREE.Matrix4().makeScale(1, -1, 1);
const tmpM = new THREE.Matrix4();
const tmpView = new THREE.Matrix4();
const tmpBase = new THREE.Matrix4();
const tmpV = new THREE.Vector3();
const tmpQ = new THREE.Quaternion();
const tmpE = new THREE.Euler();
const tmpS = new THREE.Vector3();
const ONE = new THREE.Vector3(1, 1, 1);
const OFF = "translate(-400vw, 0)";
const deg = THREE.MathUtils.degToRad;
const f = (n) => (Math.abs(n) < 1e-6 ? 0 : +n.toFixed(6));

// Diferencia máxima (px) entre la perspectiva real y su versión 2D para usar la 2D.
const FLAT_PX = 0.75;
const aff = { A: 0, B: 0, C: 0, D: 0, x: 0, y: 0 };

/**
 * Versión 2D (afín) de la proyección de un plano: la derivada en su centro.
 * `e` son los elementos de vista·mundo; un punto (u, v) del elemento, en px CSS con y
 * hacia abajo, está en (u, -v, 0). Devuelve en `out` matrix(A, B, C, D, x, y) respecto
 * al centro de la ventana y, como resultado, cuánto se aparta (px) de la perspectiva
 * real en las esquinas de un elemento de medio ancho hw y medio alto hh.
 */
function affine(e, P, hw, hh, out) {
  const d = -e[14];
  const x = (P * e[12]) / d;
  const y = (-P * e[13]) / d;
  out.x = x;
  out.y = y;
  out.A = (P * e[0] + x * e[2]) / d;
  out.B = (-P * e[1] + y * e[2]) / d;
  out.C = -(P * e[4] + x * e[6]) / d;
  out.D = (P * e[5] - y * e[6]) / d;
  let dev = 0;
  for (let i = 0; i < 4; i++) {
    const u = i & 1 ? hw : -hw;
    const v = i & 2 ? hh : -hh;
    const den = d - u * e[2] + v * e[6];
    if (den < 1) return Infinity;
    const px = (P * (e[12] + u * e[0] - v * e[4])) / den;
    const py = (-P * (e[13] + u * e[1] - v * e[5])) / den;
    dev = Math.max(dev, Math.abs(px - (x + out.A * u + out.C * v)), Math.abs(py - (y + out.B * u + out.D * v)));
  }
  return dev;
}

/**
 * Proyecta elementos HTML en el mundo 3D usando la misma cámara que WebGL
 * (la matemática de CSS3DRenderer aplicada por elemento). El texto sigue siendo
 * HTML real: seleccionable, indexable y accesible.
 *
 * Nitidez: con perspective() Chrome rasteriza el elemento a escala 1 y después lo
 * estira o encoge, así que el texto se ve borroso. Cuando el plano queda de frente a la
 * cámara (la perspectiva ya no lo deforma), se usa la transformación 2D equivalente y
 * Chrome dibuja el texto a su tamaño final. Por eso las poses de lectura no llevan giro:
 * las tarjetas llegan inclinadas (from) y quedan de frente.
 *
 * Cada objeto tiene:
 *  - anchor: matriz de mundo de una cámara de diseño (el encuadre donde se lee).
 *  - x, y, z, rx, ry, rz, s: pose dentro de ese encuadre (px de referencia / grados).
 *  - show: [inA, inB, outA, outB] en tiempo de scroll.
 *  - from / to: desplazamientos de entrada y salida (se ensamblan / se van).
 *  - live(time, pose, item): hook opcional para animaciones continuas (órbitas, abanicos).
 */
export class DomWorld {
  constructor(stage, rig = null) {
    this.stage = stage;
    this.rig = rig;
    this.items = [];
    this.byEl = new Map();
    this.time = 0;
  }

  /** Los tamaños de los elementos se vuelven a medir (cambió la ventana). */
  resize() {
    for (const it of this.items) it.hw = 0;
  }

  add(el, opts) {
    if (!el) return null;
    const item = {
      el,
      anchor: opts.anchor,
      pose: { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, s: 1, ...opts.pose },
      show: opts.show,
      from: opts.from || { z: 260, ry: -8, o: 0 },
      to: opts.to || { z: -220, o: 0 },
      live: opts.live || null,
      world: opts.world || null, // matriz de mundo fija (ignora anchor/pose)
      billboard: opts.billboard || false,
      on: false,
      lastT: "",
      lastO: -1,
      lastZ: -1,
      v: 0,
      hw: 0,
      hh: 0,
    };
    this.items.push(item);
    this.byEl.set(el, item);
    return item;
  }

  visibility(item, t) {
    const [a, b, c, d] = item.show;
    const enter = invLerp(a, b, t);
    const exit = c == null ? 0 : invLerp(c, d, t);
    return { enter, exit };
  }

  update(t) {
    this.time = t;
    const cam = this.stage.camera;
    const P = this.stage.perspective;
    const W = this.stage.width;
    const H = this.stage.height;
    // El parallax del mouse (la cámara gira hasta ±2°) les llega a los elementos como un
    // desplazamiento en pantalla: se proyectan con la cámara sin ese giro y luego se mueve
    // su centro a donde lo pone la cámara real. Así una tarjeta de frente sigue de frente
    // (y nítida) al mover el mouse, y pasar de perspectiva a 2D no da saltos.
    const view = cam.matrixWorldInverse;
    const base = this.rig ? tmpBase.compose(cam.position, this.rig.baseQuat, ONE).invert() : view;
    const faceQuat = this.rig ? this.rig.baseQuat : cam.quaternion;

    for (const it of this.items) {
      const { enter, exit } = this.visibility(it, t);
      const e = easeOut(enter);
      const x = smooth(exit);
      let o = e * (1 - x);
      const fromO = it.from.o ?? 0;
      const toO = it.to.o ?? 0;
      o = (fromO + (1 - fromO) * e) * (1 - x + toO * x);
      if (enter <= 0 || exit >= 1 || o <= 0.003) {
        this.off(it);
        continue;
      }

      // Pose actual = pose base + desplazamiento de entrada (1-e) + de salida (x).
      const p = it.pose;
      const a = 1 - e;
      const pose = {
        x: p.x + (it.from.x || 0) * a + (it.to.x || 0) * x,
        y: p.y + (it.from.y || 0) * a + (it.to.y || 0) * x,
        z: p.z + (it.from.z || 0) * a + (it.to.z || 0) * x,
        rx: p.rx + (it.from.rx || 0) * a + (it.to.rx || 0) * x,
        ry: p.ry + (it.from.ry || 0) * a + (it.to.ry || 0) * x,
        rz: p.rz + (it.from.rz || 0) * a + (it.to.rz || 0) * x,
        s: p.s * (1 + ((it.from.s ?? 1) - 1) * a) * (1 + ((it.to.s ?? 1) - 1) * x),
      };
      if (it.live) it.live(t, pose, it);

      let world;
      if (it.world) {
        world = tmpM.copy(typeof it.world === "function" ? it.world(t, pose) : it.world);
      } else {
        tmpV.set(pose.x, pose.y, -(D + pose.z));
        tmpE.set(deg(pose.rx), deg(pose.ry), deg(pose.rz));
        tmpQ.setFromEuler(tmpE);
        tmpS.setScalar(pose.s);
        world = tmpM.compose(tmpV, tmpQ, tmpS).premultiply(it.anchor);
      }

      if (it.billboard) {
        // Conserva la posición pero orienta el plano hacia la cámara.
        tmpV.setFromMatrixPosition(world);
        tmpS.setFromMatrixScale(world);
        world.compose(tmpV, faceQuat, tmpS);
      }

      const m = tmpView.multiplyMatrices(base, world);
      const me = m.elements;
      const depth = -me[14];
      // Centro con la cámara real (con parallax).
      const c = tmpV.setFromMatrixPosition(world).applyMatrix4(view);
      if (depth < 40 || -c.z < 40) {
        this.off(it);
        continue;
      }
      const sx = (P * c.x) / -c.z;
      const sy = (-P * c.y) / -c.z;
      // Descarta lo que quedó muy fuera de cuadro.
      if (Math.abs(sx) > W * 1.6 || Math.abs(sy) > H * 1.6) {
        this.off(it);
        continue;
      }
      const dx = sx - (P * me[12]) / depth;
      const dy = sy + (P * me[13]) / depth;

      if (!it.hw) {
        it.hw = it.el.offsetWidth / 2;
        it.hh = it.el.offsetHeight / 2;
      }
      let tr;
      if (affine(me, P, it.hw, it.hh, aff) <= FLAT_PX) {
        // De frente: transformación 2D, el texto se rasteriza a su tamaño final.
        tr = `matrix(${f(aff.A)},${f(aff.B)},${f(aff.C)},${f(aff.D)},${(aff.x + dx).toFixed(2)},${(aff.y + dy).toFixed(2)}) translate(-50%,-50%)`;
      } else {
        // Vista: M = F · V · W · F  (ejes Y de CSS hacia abajo).
        m.premultiply(F).multiply(F);
        tr = `translate(${dx.toFixed(2)}px,${dy.toFixed(2)}px) perspective(${f(P)}px) translateZ(${f(P)}px) matrix3d(${me.map(f).join(",")}) translate(-50%,-50%)`;
      }

      const s = it.el.style;
      if (!it.on) {
        it.on = true;
        it.el.classList.add("is-on");
      }
      if (tr !== it.lastT) {
        s.transform = tr;
        it.lastT = tr;
      }
      const oq = Math.round(clamp(o) * 1000) / 1000;
      if (oq !== it.lastO) {
        s.opacity = oq;
        it.lastO = oq;
      }
      // Orden de pintado por profundidad (los elementos no comparten contexto 3D).
      const zi = Math.max(1, Math.round(100000 - depth) >> 3);
      if (zi !== it.lastZ) {
        s.zIndex = zi;
        it.lastZ = zi;
      }
      it.v = o;
    }
  }

  off(it) {
    if (!it.on && it.lastT === OFF) return;
    it.on = false;
    it.v = 0;
    it.el.classList.remove("is-on");
    const s = it.el.style;
    s.opacity = 0;
    s.transform = OFF;
    it.lastT = OFF;
    it.lastO = 0;
  }

  /** Tiempo en el que un elemento está completamente visible (para foco con teclado). */
  timeFor(el) {
    for (const [node, it] of this.byEl) {
      if (node === el || node.contains(el)) {
        const [, b, c] = it.show;
        return c == null ? b : (b + c) / 2;
      }
    }
    return null;
  }
}
