// A closed 3D ribbon that loops twice around a portrait. Plain WebGL2, no dependencies.
// Units are CSS pixels: origin at the centre of the stage, +z towards the viewer.

export interface RibbonFace {
  text: string;
  color: string;
  ink: string;
}

export interface RibbonLook {
  front: RibbonFace;
  back: RibbonFace;
}

export interface RibbonScene {
  setLook(look: RibbonLook): void;
  flip(): void;
  destroy(): void;
}

type Vec3 = [number, number, number];

const SEGMENTS = 420;
const LOOPS = 2;
const STRIDE = 8; // position, normal, uv
const TAU = Math.PI * 2;
const FLIP_SECONDS = 1;
const TILE_HEIGHT = 160;

const PROJECT = `
uniform vec2 uStage; uniform float uEye; uniform mat3 uTurn;
vec4 project(vec3 p) {
  float w = uEye - p.z, near = uEye * .3, far = uEye * 2.;
  return vec4(p.xy * 2. * uEye / uStage, ((far + near) * w - 2. * far * near) / (far - near), w);
}`;

const RIBBON_VS = `#version 300 es
precision highp float;
layout(location=0) in vec3 aPos; layout(location=1) in vec3 aNormal; layout(location=2) in vec2 aUv;
out vec3 vNormal; out vec2 vUv;
${PROJECT}
void main() { vNormal = uTurn * aNormal; vUv = aUv; gl_Position = project(uTurn * aPos); }`;

const RIBBON_FS = `#version 300 es
precision highp float;
in vec3 vNormal; in vec2 vUv; out vec4 color;
uniform sampler2D uFrontText, uBackText;
uniform vec3 uFront, uFrontInk, uBack, uBackInk;
uniform float uTravel; uniform vec2 uRepeat;
void main() {
  float along = vUv.x + uTravel;
  float front = texture(uFrontText, vec2(along * uRepeat.x, vUv.y)).a;
  float back = texture(uBackText, vec2(-along * uRepeat.y, vUv.y)).a;
  vec3 base = gl_FrontFacing ? mix(uFront, uFrontInk, front) : mix(uBack, uBackInk, back);
  vec3 n = normalize(vNormal) * (gl_FrontFacing ? 1. : -1.);
  float light = clamp(dot(n, normalize(vec3(-.35, .45, .85))), 0., 1.);
  color = vec4(base * (.72 + .3 * light), 1.);
}`;

const PHOTO_VS = `#version 300 es
precision highp float;
layout(location=0) in vec2 aCorner;
uniform vec2 uSize; uniform float uLift; out vec2 vUv;
${PROJECT}
void main() { vUv = aCorner + .5; gl_Position = project(uTurn * vec3(aCorner * uSize, 0.) + vec3(0., uLift, 0.)); }`;

const PHOTO_FS = `#version 300 es
precision highp float;
in vec2 vUv; out vec4 color; uniform sampler2D uPhoto;
void main() { color = texture(uPhoto, vUv); }`;

function hexToRgb(hex: string): Vec3 {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

/** Column-major rotation: pitch (x), then yaw (y), then roll (z). */
function rotation(pitch: number, yaw: number, roll: number) {
  const [cx, sx, cy, sy, cz, sz] = [pitch, yaw, roll].flatMap((a) => [Math.cos(a), Math.sin(a)]);
  return new Float32Array([
    cz * cy, sz * cy, -sy,
    cz * sy * sx - sz * cx, sz * sy * sx + cz * cx, cy * sx,
    cz * sy * cx + sz * sx, sz * sy * cx - cz * sx, cy * cx,
  ]);
}

function createProgram(gl: WebGL2RenderingContext, vs: string, fs: string) {
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program) ?? "Ribbon shader failed to link");
  }
  const cache = new Map<string, WebGLUniformLocation | null>();
  const at = (name: string) => {
    if (!cache.has(name)) cache.set(name, gl.getUniformLocation(program, name));
    return cache.get(name)!;
  };
  return { program, at };
}

/** One repeat of the ribbon text, drawn as a mask. */
function drawTextTile(text: string, fontFamily: string) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d")!;
  const font = `700 ${TILE_HEIGHT * 0.66}px ${fontFamily}`;
  ctx.font = font;
  canvas.width = Math.ceil(ctx.measureText(text).width + TILE_HEIGHT * 0.6);
  canvas.height = TILE_HEIGHT;
  ctx.font = font;
  const cap = ctx.measureText("H").actualBoundingBoxAscent;
  ctx.fillStyle = "#fff";
  ctx.fillText(text, TILE_HEIGHT * 0.3, (TILE_HEIGHT + cap) / 2);
  return canvas;
}

/** Resizes the photo for the GPU and rounds its corners. */
function preparePhoto(image: HTMLImageElement) {
  const scale = Math.min(1, 1400 / Math.max(image.naturalWidth, image.naturalHeight));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(image.naturalWidth * scale);
  canvas.height = Math.round(image.naturalHeight * scale);
  const ctx = canvas.getContext("2d")!;
  ctx.beginPath();
  ctx.roundRect(0, 0, canvas.width, canvas.height, canvas.width * 0.025);
  ctx.clip();
  ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas;
}

function drawPlaceholder(fontFamily: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 800;
  canvas.height = 1000;
  const ctx = canvas.getContext("2d")!;
  ctx.beginPath();
  ctx.roundRect(0, 0, 800, 1000, 20);
  ctx.clip();
  ctx.fillStyle = "#D9DFDA";
  ctx.fillRect(0, 0, 800, 1000);
  ctx.fillStyle = "#A9B4AE";
  ctx.beginPath();
  ctx.arc(400, 430, 150, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(400, 1010, 320, 380, 0, 0, TAU);
  ctx.fill();
  ctx.fillStyle = "#16201C";
  ctx.font = `600 52px ${fontFamily}`;
  ctx.textAlign = "center";
  ctx.fillText("Your photo here", 400, 140);
  return canvas;
}

async function loadPhotos(sources: string[], fontFamily: string) {
  const loaded = await Promise.all(
    sources.map(async (src) => {
      const image = new Image();
      image.src = src;
      try {
        await image.decode();
        return preparePhoto(image);
      } catch {
        console.warn(`Portrait could not be loaded: ${src}`);
        return null;
      }
    }),
  );
  const photos = loaded.filter((p) => p !== null);
  return photos.length ? photos : [drawPlaceholder(fontFamily)];
}

/** Returns null when WebGL2 is unavailable, so the caller can show a fallback. */
export function createRibbonScene(host: HTMLElement, sources: string[], initial: RibbonLook): RibbonScene | null {
  const canvas = document.createElement("canvas");
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%";
  canvas.setAttribute("aria-hidden", "true");
  const context = canvas.getContext("webgl2", { antialias: true, premultipliedAlpha: true });
  if (!context) return null;
  const gl = context;
  host.appendChild(canvas);

  const fontFamily = getComputedStyle(document.documentElement).getPropertyValue("--font-display") || "sans-serif";
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  const listeners = new AbortController();
  const { signal } = listeners;

  const ribbon = createProgram(gl, RIBBON_VS, RIBBON_FS);
  const photo = createProgram(gl, PHOTO_VS, PHOTO_FS);
  const anisotropy = gl.getExtension("EXT_texture_filter_anisotropic");

  function upload(texture: WebGLTexture, source: HTMLCanvasElement, wrap: number) {
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    if (anisotropy) gl.texParameterf(gl.TEXTURE_2D, anisotropy.TEXTURE_MAX_ANISOTROPY_EXT, 8);
  }

  // Geometry
  const vertices = new Float32Array((SEGMENTS + 1) * 2 * STRIDE);
  const ribbonVao = gl.createVertexArray();
  const ribbonBuffer = gl.createBuffer();
  gl.bindVertexArray(ribbonVao);
  gl.bindBuffer(gl.ARRAY_BUFFER, ribbonBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, vertices.byteLength, gl.DYNAMIC_DRAW);
  [[3, 0], [3, 12], [2, 24]].forEach(([size, offset], i) => {
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i, size, gl.FLOAT, false, STRIDE * 4, offset);
  });
  const indices = new Uint16Array(
    Array.from({ length: SEGMENTS }, (_, i) => i * 2).flatMap((a) => [a, a + 2, a + 1, a + 1, a + 2, a + 3]),
  );
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);

  const photoVao = gl.createVertexArray();
  gl.bindVertexArray(photoVao);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-0.5, -0.5, 0.5, -0.5, -0.5, 0.5, 0.5, 0.5]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  // State
  const stage = { w: 0, h: 0, size: 0 };
  let look = initial;
  const faces = {
    front: { texture: gl.createTexture()!, aspect: 1, color: hexToRgb(look.front.color), ink: hexToRgb(look.front.ink) },
    back: { texture: gl.createTexture()!, aspect: 1, color: hexToRgb(look.back.color), ink: hexToRgb(look.back.ink) },
  };
  let photos: { texture: WebGLTexture; ratio: number }[] = [];
  let current = 0;
  let flipAt = -1;
  let time = 0;
  let travel = 0;
  let velocity = 0;
  let length = 1;
  let pitch = 0;
  let yaw = 0;
  const pointer = { x: 0, y: 0, inside: false };
  let drag: { id: number; x: number; at: number } | null = null;
  let frame = 0;
  let last = 0;
  let onScreen = true;
  let alive = true;

  function pointAt(u: number, out: Vec3) {
    const s = stage.size;
    const a = u * TAU * LOOPS;
    const radius = Math.min(s * 0.56, stage.w * 0.43);
    out[0] = radius * Math.sin(a);
    // The half-speed wave separates the two loops and still closes the path.
    out[1] = s * (0.115 * Math.cos(a / LOOPS + 0.7) - 0.12 * Math.cos(a) - 0.095 + 0.014 * Math.sin(a * 1.5 + time * 1.3));
    out[2] = s * 0.36 * Math.cos(a);
  }

  const points: Vec3[] = Array.from({ length: SEGMENTS + 1 }, () => [0, 0, 0]);

  function buildRibbon() {
    const half = (stage.size * 0.1) / 2;
    const distance = new Float32Array(SEGMENTS + 1);
    for (let i = 0; i <= SEGMENTS; i++) {
      pointAt(i / SEGMENTS, points[i]);
      if (i) {
        const [p, q] = [points[i - 1], points[i]];
        distance[i] = distance[i - 1] + Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]);
      }
    }
    length = distance[SEGMENTS];

    for (let i = 0; i <= SEGMENTS; i++) {
      const p = points[i];
      const prev = points[i === 0 ? SEGMENTS - 1 : i - 1];
      const next = points[i === SEGMENTS ? 1 : i + 1];
      let [tx, ty, tz] = [next[0] - prev[0], next[1] - prev[1], next[2] - prev[2]];
      const tl = Math.hypot(tx, ty, tz);
      tx /= tl; ty /= tl; tz /= tl;
      // "Up" made perpendicular to the path, plus the outward side vector.
      const ul = Math.sqrt(1 - ty * ty);
      const [ux, uy, uz] = [(-ty * tx) / ul, ul, (-ty * tz) / ul];
      const [sx, sy, sz] = [ty * uz - tz * uy, tz * ux - tx * uz, tx * uy - ty * ux];
      const sway = 0.26 * Math.sin((i / SEGMENTS) * TAU * 3 + time * 0.9);
      const [c, s] = [Math.cos(sway), Math.sin(sway)];
      for (let edge = 0; edge < 2; edge++) {
        const d = edge ? half : -half;
        vertices.set(
          [
            p[0] + (ux * c + sx * s) * d, p[1] + (uy * c + sy * s) * d, p[2] + (uz * c + sz * s) * d,
            sx * c - ux * s, sy * c - uy * s, sz * c - uz * s,
            distance[i] / length, edge,
          ],
          (i * 2 + edge) * STRIDE,
        );
      }
    }
  }

  const repeats = (aspect: number) => Math.max(1, Math.round(length / (stage.size * 0.1 * aspect)));

  function draw(dt: number) {
    const still = calm.matches;
    if (!still) time += dt;

    const ease = 1 - Math.exp(-dt * 6);
    const settle = still ? 1 : ease;
    for (const side of ["front", "back"] as const) {
      for (const [key, hex] of [["color", look[side].color], ["ink", look[side].ink]] as const) {
        const target = hexToRgb(hex);
        faces[side][key].forEach((v, i) => (faces[side][key][i] = v + (target[i] - v) * settle));
      }
    }

    const cruise = still ? 0 : stage.size * 0.085;
    if (!drag) {
      velocity += (cruise - velocity) * (1 - Math.exp(-dt * 2));
      travel = (travel + (velocity * dt) / length) % 1;
    }
    const follow = pointer.inside && !still;
    yaw += ((follow ? pointer.x * 0.28 : still ? 0 : Math.sin(time * 0.5) * 0.12) - yaw) * ease;
    pitch += ((follow ? pointer.y * 0.14 : 0.04) - pitch) * ease;

    let turn = 0;
    let shown = current;
    if (flipAt >= 0) {
      flipAt += dt / (still ? 0.01 : FLIP_SECONDS);
      const p = Math.min(1, flipAt);
      const eased = p * p * (3 - 2 * p);
      // Turn to edge-on, swap the photo, then finish the turn.
      turn = eased < 0.5 ? eased * Math.PI : (eased - 1) * Math.PI;
      if (eased >= 0.5) shown = (current + 1) % photos.length;
      if (p === 1) {
        current = shown;
        flipAt = -1;
      }
    }

    buildRibbon();
    const eye = stage.size * 3;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    gl.useProgram(ribbon.program);
    gl.uniform2f(ribbon.at("uStage"), stage.w, stage.h);
    gl.uniform1f(ribbon.at("uEye"), eye);
    gl.uniformMatrix3fv(ribbon.at("uTurn"), false, rotation(pitch, yaw, -0.06));
    gl.uniform3fv(ribbon.at("uFront"), faces.front.color);
    gl.uniform3fv(ribbon.at("uFrontInk"), faces.front.ink);
    gl.uniform3fv(ribbon.at("uBack"), faces.back.color);
    gl.uniform3fv(ribbon.at("uBackInk"), faces.back.ink);
    gl.uniform1f(ribbon.at("uTravel"), travel);
    gl.uniform2f(ribbon.at("uRepeat"), repeats(faces.front.aspect), repeats(faces.back.aspect));
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, faces.back.texture);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, faces.front.texture);
    gl.uniform1i(ribbon.at("uFrontText"), 0);
    gl.uniform1i(ribbon.at("uBackText"), 1);
    gl.bindVertexArray(ribbonVao);
    gl.bindBuffer(gl.ARRAY_BUFFER, ribbonBuffer);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, vertices);
    gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);

    // Drawn last so transparent cut-outs blend over the ribbon behind them.
    const active = photos[shown];
    if (active) {
      const height = Math.min(stage.size * 0.86, (stage.w * 0.62) / active.ratio);
      gl.useProgram(photo.program);
      gl.uniform2f(photo.at("uStage"), stage.w, stage.h);
      gl.uniform1f(photo.at("uEye"), eye);
      gl.uniformMatrix3fv(photo.at("uTurn"), false, rotation(pitch * 0.5, yaw * 0.5 + turn, 0));
      // Keeps the face clear of the upper loop.
      gl.uniform1f(photo.at("uLift"), stage.size * 0.03);
      gl.uniform2f(photo.at("uSize"), height * active.ratio, height);
      gl.bindTexture(gl.TEXTURE_2D, active.texture);
      gl.uniform1i(photo.at("uPhoto"), 0);
      gl.bindVertexArray(photoVao);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
  }

  function tick(now: number) {
    frame = 0;
    if (!alive || stage.w < 2 || stage.h < 2) return;
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
    last = now;
    draw(dt);
    const busy = !calm.matches || flipAt >= 0;
    if (busy && onScreen && !document.hidden) frame = requestAnimationFrame(tick);
  }

  function wake() {
    if (frame || !alive || !onScreen || document.hidden) return;
    last = 0;
    frame = requestAnimationFrame(tick);
  }

  function paintText() {
    for (const side of ["front", "back"] as const) {
      const tile = drawTextTile(look[side].text, fontFamily);
      faces[side].aspect = tile.width / tile.height;
      upload(faces[side].texture, tile, gl.REPEAT);
    }
    wake();
  }

  // Input. The wrapper also holds the flip button, so listen there.
  const surface = host.parentElement ?? host;
  surface.addEventListener("pointermove", (e) => {
    const box = host.getBoundingClientRect();
    pointer.inside = e.pointerType === "mouse";
    pointer.x = ((e.clientX - box.left) / box.width) * 2 - 1;
    pointer.y = ((e.clientY - box.top) / box.height) * 2 - 1;
  }, { signal });
  surface.addEventListener("pointerleave", () => (pointer.inside = false), { signal });
  surface.addEventListener("pointerdown", (e) => {
    if (e.button === 0) drag = { id: e.pointerId, x: e.clientX, at: e.timeStamp };
  }, { signal });
  window.addEventListener("pointermove", (e) => {
    if (drag?.id !== e.pointerId) return;
    const dx = e.clientX - drag.x;
    const dt = Math.max(0.004, (e.timeStamp - drag.at) / 1000);
    travel = (travel - dx / length) % 1;
    const limit = stage.size * 3;
    velocity = Math.max(-limit, Math.min(limit, velocity * 0.6 - (dx / dt) * 0.4));
    drag.x = e.clientX;
    drag.at = e.timeStamp;
    wake();
  }, { signal });
  for (const type of ["pointerup", "pointercancel"] as const) {
    window.addEventListener(type, (e) => {
      if (drag?.id === e.pointerId) drag = null;
    }, { signal });
  }
  document.addEventListener("visibilitychange", wake, { signal });
  calm.addEventListener("change", wake, { signal });

  const resize = new ResizeObserver(() => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    stage.w = host.clientWidth;
    stage.h = host.clientHeight;
    stage.size = Math.min(stage.h, stage.w * 1.05);
    canvas.width = Math.round(stage.w * ratio);
    canvas.height = Math.round(stage.h * ratio);
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    // Draw now: resizing clears the canvas and would flash otherwise.
    if (stage.w > 1 && stage.h > 1) draw(0);
    wake();
  });
  resize.observe(host);
  const visibility = new IntersectionObserver((entries) => {
    onScreen = entries[entries.length - 1].isIntersecting;
    wake();
  });
  visibility.observe(host);

  paintText();
  document.fonts.load(`700 100px ${fontFamily}`).then(async () => {
    if (!alive) return;
    paintText();
    const images = await loadPhotos(sources, fontFamily);
    if (!alive) return;
    photos = images.map((image) => {
      const texture = gl.createTexture()!;
      upload(texture, image, gl.CLAMP_TO_EDGE);
      return { texture, ratio: image.width / image.height };
    });
    wake();
  });

  return {
    setLook(nextLook) {
      look = nextLook;
      paintText();
    },
    flip() {
      if (photos.length < 2 || flipAt >= 0) return;
      flipAt = 0;
      wake();
    },
    destroy() {
      alive = false;
      cancelAnimationFrame(frame);
      listeners.abort();
      resize.disconnect();
      visibility.disconnect();
      canvas.remove();
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
