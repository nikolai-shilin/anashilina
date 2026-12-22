"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef } from "react";

const VERTEX = `#version 300 es
in vec2 position;
out vec2 uv;
void main() {
  uv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`;

// Sways the photo like water: wide slow swell, small fast ripples, and a
// glint that travels over the bright crests. Everything shrinks towards the
// top of the frame, where the water is further away.
const FRAGMENT = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 color;
uniform sampler2D photo;
uniform vec2 cover;
uniform float time;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}

void main() {
  // Same crop as object-fit: cover with object-position: top.
  vec2 p = vec2(0.5, 1.0 - cover.y * 0.5) + (uv - 0.5) * cover * 0.93;
  float near = mix(1.0, 0.4, p.y);
  float depth = p.y / near;

  vec2 swell = vec2(
    noise(vec2(p.x * 2.2 - time * 0.10, depth * 3.0 + time * 0.16)),
    noise(vec2(p.x * 2.6 + time * 0.12, depth * 3.6 + time * 0.22) + 17.0)) - 0.5;
  vec2 ripple = vec2(
    noise(vec2(p.x * 9.0 + time * 0.25, depth * 20.0 + time * 0.7) + 5.0),
    noise(vec2(p.x * 8.0 - time * 0.20, depth * 24.0 + time * 0.8) + 31.0)) - 0.5;

  vec2 q = p + near * (swell * vec2(0.050, 0.046) + ripple * vec2(0.012, 0.007));
  vec3 c = texture(photo, q).rgb;

  float glint = noise(vec2(p.x * 5.0 - time * 0.3, depth * 14.0 + time * 0.5) + 60.0);
  float crest = smoothstep(0.16, 0.62, c.r);
  c *= 1.0 + crest * (glint - 0.45) * 0.55;
  color = vec4(c, 1.0);
}`;

function createProgram(gl: WebGL2RenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

/** Sets up the animated water on top of the photo. Returns a cleanup function. */
function animateWater(canvas: HTMLCanvasElement, photo: HTMLImageElement) {
  const gl = canvas.getContext("webgl2", {
    antialias: false,
    alpha: false,
    // Keeps the last frame on screen while the animation is paused.
    preserveDrawingBuffer: true,
  });
  const program = gl && createProgram(gl);
  if (!gl || !program) return () => {};

  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  );
  const position = gl.getAttribLocation(program, "position");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, photo);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);

  const cover = gl.getUniformLocation(program, "cover");
  const time = gl.getUniformLocation(program, "time");
  const photoRatio = photo.naturalWidth / photo.naturalHeight;

  let frame = 0;
  let last = 0;
  const draw = () => {
    last = performance.now();
    gl.uniform1f(time, last / 1000);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    canvas.dataset.ready = "";
  };
  const loop = (now: number) => {
    frame = requestAnimationFrame(loop);
    if (now - last >= 30) draw(); // about 30 fps is plenty for slow water
  };

  const resize = new ResizeObserver(() => {
    const scale = Math.min(window.devicePixelRatio, 1.5);
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * scale));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * scale));
    gl.viewport(0, 0, canvas.width, canvas.height);
    const ratio = canvas.width / canvas.height;
    gl.uniform2f(
      cover,
      Math.min(1, ratio / photoRatio),
      Math.min(1, photoRatio / ratio),
    );
    draw(); // resizing clears the canvas
  });
  resize.observe(canvas);

  const visibility = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    if (entry.isIntersecting) frame = requestAnimationFrame(loop);
  });
  visibility.observe(canvas);

  const onLost = () => {
    cancelAnimationFrame(frame);
    visibility.disconnect();
    delete canvas.dataset.ready;
  };
  canvas.addEventListener("webglcontextlost", onLost);

  return () => {
    onLost();
    resize.disconnect();
    canvas.removeEventListener("webglcontextlost", onLost);
    gl.deleteTexture(texture);
    gl.deleteBuffer(buffer);
    gl.deleteProgram(program);
  };
}

type Props = { photo: StaticImageData; sizes: string; preload?: boolean };

export function Sea({ photo, sizes, preload = false }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const image = imageRef.current;
    if (!canvas || !image) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let stop: (() => void) | undefined;
    const update = () => {
      stop?.();
      stop = undefined;
      if (!reduced.matches && image.complete && image.naturalWidth) {
        stop = animateWater(canvas, image);
      }
    };
    update();
    image.addEventListener("load", update);
    reduced.addEventListener("change", update);
    return () => {
      image.removeEventListener("load", update);
      reduced.removeEventListener("change", update);
      stop?.();
    };
  }, []);

  return (
    <div className="sea" aria-hidden="true">
      <Image
        ref={imageRef}
        src={photo}
        alt=""
        fill
        sizes={sizes}
        placeholder="blur"
        preload={preload}
      />
      <canvas ref={canvasRef} />
    </div>
  );
}
