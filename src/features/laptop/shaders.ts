export const VERTEX = `
attribute vec3 aPoint;
attribute vec3 aNormal;
attribute vec2 aUv;
attribute vec2 aKind;
uniform mat4 uView;
uniform vec4 uLid;
uniform vec2 uPress;
varying vec3 vPoint;
varying vec3 vNormal;
varying vec2 vUv;
varying float vMatter;
varying float vKey;
void main() {
  vec3 point = aPoint;
  vec3 normal = aNormal;
  if (aKind.y < -1.5) {
    vec2 from = point.xy - uLid.xy;
    point.xy = uLid.xy + vec2(from.x * uLid.z - from.y * uLid.w, from.x * uLid.w + from.y * uLid.z);
    normal.xy = vec2(normal.x * uLid.z - normal.y * uLid.w, normal.x * uLid.w + normal.y * uLid.z);
  }
  if (abs(aKind.y - uPress.x) < 0.5) point.y -= uPress.y * 0.0011;
  vPoint = point;
  vNormal = normal;
  vUv = aUv;
  vMatter = aKind.x;
  vKey = aKind.y;
  gl_Position = uView * vec4(point, 1.0);
}`;

export const FRAGMENT = `
precision highp float;
uniform sampler2D uArt;
uniform vec3 uEye;
uniform float uGlow;
uniform float uEnter;
uniform vec4 uWave;
varying vec3 vPoint;
varying vec3 vNormal;
varying vec2 vUv;
varying float vMatter;
varying float vKey;

// Un estudio claro: el techo encendido, una ventana a la izquierda y otra fría a la derecha.
vec3 studio(vec3 to, float blur) {
  vec3 light = mix(vec3(0.34, 0.38, 0.46), vec3(0.93, 0.95, 0.98), smoothstep(-0.5 - blur, 0.7 + blur, to.y));
  light += 0.62 * smoothstep(0.72 - blur, 0.97 + blur * 0.4, dot(to, normalize(vec3(0.25, 0.85, 0.46))));
  light += vec3(0.20, 0.34, 0.48) * smoothstep(0.70 - blur, 0.98, dot(to, normalize(vec3(0.75, 0.15, -0.65))));
  return light;
}
// Los colores de las disciplinas, uno detrás de otro.
vec3 discipline(float turn) {
  float at = mod(turn, 5.0);
  if (at < 1.0) return vec3(0.35, 0.58, 1.0);
  if (at < 2.0) return vec3(0.25, 0.90, 0.66);
  if (at < 3.0) return vec3(1.0, 0.56, 0.16);
  if (at < 4.0) return vec3(0.95, 0.27, 0.62);
  return vec3(0.76, 0.52, 1.0);
}
void main() {
  if (vMatter < 0.5) {
    vec2 out2 = max(abs(vPoint.xz) - vec2(0.098, 0.144), 0.0);
    float far = length(out2);
    float shade = 0.42 * exp(-far * 58.0) + 0.16 * exp(-far * 17.0);
    float edge = smoothstep(0.215, 0.165, abs(vPoint.z)) * smoothstep(-0.26, -0.2, vPoint.x) * smoothstep(0.24, 0.19, vPoint.x);
    gl_FragColor = vec4(vec3(0.03, 0.09, 0.22), 1.0) * shade * edge;
    return;
  }
  vec3 normal = normalize(vNormal);
  vec3 eye = normalize(uEye - vPoint);
  if (dot(normal, eye) < 0.0) normal = -normal;
  vec3 back = reflect(-eye, normal);
  float rim = pow(1.0 - max(dot(normal, eye), 0.0), 4.0);
  vec3 color;
  float alpha = 1.0;
  if (vMatter < 1.5) {
    color = vec3(0.835, 0.815, 0.795) * mix(studio(back, 0.6), studio(normal, 1.0), 0.5);
  } else if (vMatter < 2.5) {
    color = vec3(0.075, 0.083, 0.108) * studio(normal, 1.0) + 0.06 * rim;
  } else if (vMatter < 3.5) {
    float letter = texture2D(uArt, vUv).a;
    vec3 lit = vec3(0.86, 0.92, 1.0);
    // Al pulsar, el color corre por el teclado desde esa tecla.
    float far = distance(vPoint.xz, uWave.xy);
    float ring = exp(-pow((far - uWave.z * 0.30) * 24.0, 2.0)) * uWave.w;
    vec3 tint = discipline(far * 26.0);
    color = vec3(0.058, 0.060, 0.066) * studio(normal, 1.0) + 0.05 * studio(back, 0.4) * rim;
    // La tecla que manda se enciende un poco más.
    float enter = 1.0 - step(0.5, abs(vKey - uEnter));
    color += vec3(0.04, 0.12, 0.26) * enter * uGlow;
    color += tint * ring * 0.45;
    color = mix(color, mix(lit, tint + 0.35, ring), letter);
  } else if (vMatter < 4.5) {
    color = vec3(0.012, 0.014, 0.02) + 0.05 * studio(back, 0.1) * (0.4 + rim);
  } else if (vMatter < 5.5) {
    color = vec3(0.81, 0.79, 0.77) * mix(studio(back, 0.35), studio(normal, 1.0), 0.6);
  } else if (vMatter > 7.5) {
    // La rejilla de los altavoces: agujeros de un milímetro.
    vec2 hole = fract(vPoint.xz / 0.00128) - 0.5;
    float open = 1.0 - smoothstep(0.24, 0.40, length(hole));
    color = vec3(0.835, 0.815, 0.795) * mix(studio(back, 0.6), studio(normal, 1.0), 0.5) * (1.0 - open * 0.72);
  } else if (vMatter > 6.5) {
    // Entre las teclas asoma su luz.
    float far = distance(vPoint.xz, uWave.xy);
    float ring = exp(-pow((far - uWave.z * 0.30) * 24.0, 2.0)) * uWave.w;
    color = mix(vec3(0.022, 0.023, 0.027) + vec3(0.05, 0.06, 0.08) * uGlow, discipline(far * 26.0), ring);
  } else {
    vec4 art = texture2D(uArt, vUv);
    alpha = art.a;
    color = art.rgb / max(art.a, 0.001);
  }
  // La pantalla ilumina lo que tiene delante.
  if (vKey > -1.5) color += vec3(0.30, 0.55, 0.95) * uGlow * 0.10 * exp(-(vPoint.x + 0.11) * 15.0) * max(normal.y, 0.0);
  gl_FragColor = vec4(min(color, 1.0) * alpha, alpha);
}`;
