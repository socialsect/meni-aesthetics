export const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

/*
  One pass draws the photograph and an opaque satin over it, which carries the text.

  S runs from the side the cloth hangs on (right on wide screens, bottom on phones),
  T runs across it. Folds live in the cloth's own coordinate, S / edge, so drawing
  the cloth back gathers them, the way a real curtain does.
*/
export const fragmentShader = /* glsl */ `
  precision highp float;
  varying vec2 vUv;

  uniform sampler2D uPhoto;
  uniform vec2 uView;      // width, height in px
  uniform vec2 uImgScale;  // portion of the photo the screen shows
  uniform vec2 uImgOffset;
  uniform float uTime;
  uniform float uCover;    // satin, share of the S axis
  uniform float uUpright;  // 1 on portrait screens
  uniform vec3 uPointer;   // uv and strength
  uniform float uGallery;  // 1 when the gallery, not the photo, is behind the cloth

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

  float edgeAt(float T, float cover, float len, float seed) {
    float e = cover * len;
    e += 0.062 * sin(T * 3.1 + seed + uTime * 0.22);
    e += 0.03 * sin(T * 7.3 + seed * 2.1 - uTime * 0.31);
    return e;
  }

  // A soft ridge with a tighter crest than trough, like cloth folding over itself.
  float fold(float x) {
    float c = 0.5 + 0.5 * cos(x);
    return c * c * (0.6 + 0.4 * c);
  }

  float cloth(vec2 q, float edge, float seed) {
    float width = max(edge, 0.34);
    float u = (q.x + width - edge) / width;
    float t = q.y;
    float drift = uTime * 0.045;
    float w1 = noise(vec2(u * 1.3 + seed, t * 0.8 - drift));
    float w2 = noise(vec2(u * 2.9 - seed, t * 1.5 + drift));
    float a = u * 9.0 + w1 * 4.2 + w2 * 1.3 + t * 0.9;
    float s1 = noise(vec2(u * 2.0 + seed * 2.0, t * 0.9 + drift));
    float s2 = noise(vec2(u * 3.1 - seed * 3.0, t * 1.3 - drift));
    float h = fold(a) * 0.062 * (0.35 + s1);
    h += fold(a * 1.73 + 1.9 + w2 * 2.0) * 0.030 * s2;
    h += fold(a * 3.1 + w1 * 5.0) * 0.011 * s1 * s2;
    // Narrow creases, only where the cloth is already bunched.
    h -= exp(-abs(sin(a * 1.37 + w2 * 3.0 + 0.6)) * 4.5) * 0.0048 * smoothstep(0.45, 0.85, s1);
    h -= exp(-abs(sin(a * 2.21 + w1 * 2.0)) * 6.0) * 0.0018 * smoothstep(0.5, 0.85, s2);
    h += (w1 * 0.11 + s2 * 0.05);
    return h;
  }

  vec3 shade(vec3 n, vec3 tint, float gloss) {
    vec3 light = normalize(vec3(-0.55, 0.5, 0.67));
    vec3 view = vec3(0.0, 0.0, 1.0);
    float d = dot(n, light);
    vec3 deep = tint * vec3(0.80, 0.715, 0.69);
    vec3 c = mix(deep, tint, smoothstep(-0.15, 0.95, d));
    // Light from the skin side bounces back into the folds that face away.
    c += vec3(0.07, 0.035, 0.022) * max(dot(n, normalize(vec3(0.8, -0.3, 0.45))), 0.0);
    float nh = max(dot(n, normalize(light + view)), 0.0);
    c += vec3(1.0, 0.95, 0.91) * (pow(nh, 14.0) * 0.10 + pow(nh, 70.0) * 0.09) * gloss;
    return c;
  }

  vec3 photo(vec2 uv) {
    vec2 p = uv * uImgScale + uImgOffset;
    vec3 c = texture2D(uPhoto, clamp(p, 0.001, 0.999)).rgb;
    // Above the photo the same plain backdrop carries on, behind the header.
    return mix(c, vec3(0.925, 0.808, 0.769), smoothstep(0.992, 0.999, p.y));
  }
  vec3 normalOf(vec2 q, float cover, float len, float seed, float lift) {
    const float e = 0.0025;
    float edge = edgeAt(q.y, cover, len, seed);
    float h0 = cloth(q, edge, seed);
    float hs = cloth(q + vec2(e, 0.0), edge, seed);
    float ht = cloth(q + vec2(0.0, e), edgeAt(q.y + e, cover, len, seed), seed);
    vec2 g = vec2(hs - h0, ht - h0) / e;
    // S grows leftwards on wide screens and upwards on phones.
    vec2 xy = mix(vec2(g.x, -g.y), vec2(-g.y, -g.x), uUpright);
    return normalize(vec3(xy * lift, 1.0));
  }

  void main() {
    float aspect = uView.x / uView.y;
    float len = mix(aspect, 1.0 / aspect, uUpright);
    vec2 q = mix(vec2((1.0 - vUv.x) * aspect, vUv.y), vec2(vUv.y / aspect, vUv.x), uUpright);

    // The pointer moves the air: the cloth swells and slides away from it.
    vec2 m = mix(vec2((1.0 - uPointer.x) * aspect, uPointer.y),
                 vec2(uPointer.y / aspect, uPointer.x), uUpright);
    vec2 away = q - m;
    float air = exp(-dot(away, away) * 7.0) * uPointer.z;
    vec2 w = q - away * air * 0.42;
    w.x += sin(w.y * 9.0 - uTime * 2.2) * air * 0.02;

    vec3 col = uGallery > 0.5 ? vec3(0.0) : photo(vUv);
    float alpha = 1.0 - uGallery;
    float satinEdge = edgeAt(w.y, uCover, len, 0.4);

    // Soft, warm shadow where the cloth meets the picture.
    float near = 1.0 - smoothstep(-0.01, 0.10, q.x - satinEdge);
    col *= 1.0 - vec3(0.12, 0.17, 0.17) * near;
    alpha = max(alpha, near * 0.34);

    float aa = 1.5 / min(uView.x, uView.y);
    float satinIn = 1.0 - smoothstep(-aa, aa, w.x - satinEdge);
    if (satinIn > 0.0) {
      vec3 n = normalOf(w, uCover, len, 0.4, 1.25);
      vec3 c = shade(n, vec3(0.955, 0.915, 0.885), 1.0);
      // Threads catch the light unevenly along the fold.
      c *= 0.988 + 0.024 * noise(vec2(w.x * 620.0, w.y * 38.0));
      float roll = 1.0 - smoothstep(0.0, 0.03, satinEdge - w.x);
      c *= 1.0 - 0.1 * roll * roll;
      col = mix(col, c, satinIn);
      alpha = mix(alpha, 1.0, satinIn);
    }

    // Breaks up banding on the long, soft gradients.
    col += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) / 160.0;
    // Already multiplied: over the gallery, col is black wherever there is no cloth.
    gl_FragColor = vec4(col, alpha);
  }
`;
