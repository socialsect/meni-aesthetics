/*
  Five sheets of satin with pictures on them. They arrive as a closed ring, seen from
  outside and a little above, then open out until they curve around the viewer.
  Turning moves air through the sheets, so they ripple.
*/
export const galleryVertex = /* glsl */ `
  uniform float uAway;      // places from the front, -2.5 to 2.5
  uniform float uStep;      // angle between two pictures when opened out
  uniform float uRadius;
  uniform float uRingRadius;
  uniform float uRing;
  uniform float uBack;      // how far back the ring stands
  uniform float uTilt;
  uniform vec2 uSize;
  uniform float uSpeed;
  uniform float uTime;
  varying vec2 vUv;
  varying float vSlope;
  varying float vFar;

  void main() {
    vUv = uv;
    float phase = uv.x * 5.2 + uv.y * 2.4 - uTime * 1.1 + uAway;
    float amp = 0.0035 + min(abs(uSpeed), 2.2) * 0.016;
    float wave = sin(phase) * amp;
    vSlope = cos(phase) * amp;

    float a = uAway * uStep + position.x * uSize.x / uRadius + uTilt;
    float r = uRadius - wave;
    vec3 open = vec3(sin(a) * r, position.y * uSize.y, uRadius - cos(a) * r);

    float b = uAway * 1.2566371 + position.x * uSize.x / uRingRadius + uTilt * 3.0;
    float q = uRingRadius + wave;
    vec3 ring = vec3(sin(b) * q, position.y * uSize.y, cos(b) * q - uRingRadius * 1.1 - uBack);

    vFar = mix(smoothstep(0.1, 0.9, abs(uAway)), smoothstep(0.75, -0.7, cos(b)), uRing);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(mix(open, ring, uRing), 1.0);
  }
`;

export const galleryFragment = /* glsl */ `
  precision highp float;
  uniform sampler2D uMap;
  uniform float uAway;
  uniform float uRing;
  uniform float uCrop;      // share of the file's width the frame shows
  uniform float uTime;
  uniform vec2 uSize;
  uniform vec3 uTouch;      // pointer on the sheet, and its strength
  varying vec2 vUv;
  varying float vSlope;
  varying float vFar;

  void main() {
    // The picture slides a little inside its frame as it turns.
    vec2 uv = (vUv - 0.5) * vec2(0.9 * uCrop, 0.9) + 0.5;
    uv.x -= clamp(uAway, -1.5, 1.5) * 0.033 * (1.0 - uRing);

    // The pointer presses the sheet, and rings travel out from it.
    vec2 d = (vUv - uTouch.xy) * vec2(uSize.x / uSize.y, 1.0);
    float l = length(d);
    float press = exp(-l * 5.5) * uTouch.z;
    float rings = sin(l * 26.0 - uTime * 5.0) * press;
    uv -= d / max(l, 0.001) * rings * 0.0075;

    vec3 c = texture2D(uMap, uv).rgb;
    c *= 1.0 + vSlope * 5.0 + rings * 0.07;
    c *= mix(vec3(1.0), vec3(0.70, 0.635, 0.625), vFar);

    vec2 e = min(vUv, 1.0 - vUv) / fwidth(vUv);
    float a = clamp(min(e.x, e.y), 0.0, 1.0);
    if (a < 0.02) discard;
    gl_FragColor = vec4(c * a, a);
  }
`;

/* The room: heavy wine satin hanging in wide, slow folds. */
export const roomFragment = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform vec2 uView;
  uniform float uTime;
  uniform float uTurn;

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
               mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
  }
  float drape(vec2 p) {
    float sway = noise(vec2(p.x * 0.9, p.y * 0.7 + uTime * 0.04));
    float x = p.x * 7.5 + sway * 3.4 + p.y * 0.5;
    float f = 0.5 + 0.5 * cos(x);
    float g = 0.5 + 0.5 * cos(x * 1.9 + 1.3 + sway * 2.0);
    return f * f * 0.085 + g * g * 0.026 * noise(p * vec2(2.3, 0.8)) + sway * 0.05;
  }
  void main() {
    vec2 p = vec2(vUv.x * uView.x / uView.y + uTurn * 0.11, vUv.y);
    const float e = 0.003;
    float h = drape(p);
    vec2 g = vec2(drape(p + vec2(e, 0.0)) - h, drape(p + vec2(0.0, e)) - h) / e;
    vec3 n = normalize(vec3(-g * 1.5, 1.0));
    vec3 light = normalize(vec3(-0.5, 0.45, 0.7));
    float d = dot(n, light);
    vec3 c = mix(vec3(0.165, 0.022, 0.058), vec3(0.385, 0.072, 0.150), smoothstep(0.15, 0.98, d));
    float s = max(dot(n, normalize(light + vec3(0.0, 0.0, 1.0))), 0.0);
    c += vec3(0.30, 0.10, 0.13) * pow(s, 26.0) * 0.36;
    c *= 0.985 + 0.03 * noise(vec2(p.x * 480.0, p.y * 30.0));
    c += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) / 140.0;
    gl_FragColor = vec4(c, 1.0);
  }
`;
