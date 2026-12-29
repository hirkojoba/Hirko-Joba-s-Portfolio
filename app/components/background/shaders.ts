export const coreVertexShader = `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying vec3 vViewDir;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
          mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
          mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
      f.z
    );
  }

  void main() {
    float n = noise(position * 1.45 + vec3(uTime * 0.35, -uTime * 0.25, uTime * 0.2));
    float n2 = noise(position * 3.1 - vec3(uTime * 0.55));
    float disp = (n * 0.22 + n2 * 0.08);
    vec3 displaced = position + normal * disp;

    vec4 mvPos = modelViewMatrix * vec4(displaced, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vPosition = displaced;
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`

export const coreFragmentShader = `
  uniform float uTime;
  uniform float uIntensity;
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying vec3 vViewDir;

  void main() {
    float fresnel = pow(1.0 - max(dot(vNormal, vViewDir), 0.0), 2.4);
    float plasma = sin(vPosition.x * 4.5 + uTime * 1.4) * cos(vPosition.y * 4.5 - uTime * 1.1) * sin(vPosition.z * 4.5 + uTime * 0.9);
    plasma = plasma * 0.5 + 0.5;

    vec3 deepNavy = vec3(0.02, 0.08, 0.24);
    vec3 electricBlue = vec3(0.08, 0.48, 1.0);
    vec3 cyan = vec3(0.15, 0.92, 1.0);
    vec3 white = vec3(0.92, 0.98, 1.0);

    vec3 col = mix(deepNavy, electricBlue, plasma * 0.85);
    col = mix(col, cyan, fresnel * 0.9);
    col += white * pow(fresnel, 4.0) * 0.95;

    float pulse = 0.88 + 0.12 * sin(uTime * 2.2);
    float alpha = clamp((0.35 + fresnel * 0.65) * uIntensity, 0.0, 0.95);
    gl_FragColor = vec4(col * pulse * uIntensity, alpha);
  }
`

export const oceanVertexShader = `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uMouseActive;
  uniform float uIntensity;
  uniform float uPixelRatio;

  attribute float aRandom;
  varying float vElevation;
  varying float vDist;
  varying float vPulse;

  void main() {
    vec3 pos = position;

    // Gentle forward drift wrapped seamlessly
    float zRange = 64.0;
    pos.z = mod(pos.z + uTime * 1.8 + zRange * 0.5, zRange) - zRange * 0.5;

    // Multi-layered organic waves
    float w1 = sin(pos.x * 0.16 + uTime * 0.85) * cos(pos.z * 0.14 + uTime * 0.65) * 1.75;
    float w2 = sin((pos.x * 0.31 - pos.z * 0.23) + uTime * 1.25) * 0.85;
    float w3 = cos(pos.x * 0.08 + pos.z * 0.09 - uTime * 0.4) * 0.85;
    float elevation = w1 + w2 + w3;

    // Sweeping light pulse across the ocean surface
    float sweep = sin(pos.z * 0.18 - uTime * 1.6 + pos.x * 0.05);
    float lightWave = smoothstep(0.72, 1.0, sweep);

    // Interactive cursor ripple
    vec2 mouseWorld = vec2(uMouse.x * 22.0, -uMouse.y * 16.0 - 4.0);
    float mDist = length(pos.xz - mouseWorld);
    float ripple = sin(mDist * 1.35 - uTime * 5.0) * exp(-mDist * 0.16) * 1.25 * uMouseActive;
    float lift = exp(-mDist * 0.22) * 1.1 * uMouseActive;

    pos.y += elevation + ripple + lift;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    vElevation = elevation + ripple + lift;
    vDist = -mvPos.z;
    vPulse = lightWave + exp(-mDist * 0.25) * uMouseActive;

    float baseSize = (34.0 + aRandom * 24.0 + max(vElevation, 0.0) * 10.0 + vPulse * 16.0) * uPixelRatio;
    gl_PointSize = clamp(baseSize / max(vDist, 1.0), 2.0, 14.0);
    gl_Position = projectionMatrix * mvPos;
  }
`

export const oceanFragmentShader = `
  uniform float uIntensity;
  varying float vElevation;
  varying float vDist;
  varying float vPulse;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;

    float glow = pow(1.0 - d * 2.0, 1.35);
    float crest = smoothstep(-0.6, 1.8, vElevation);

    vec3 deepBlue = vec3(0.04, 0.22, 0.65);
    vec3 electricBlue = vec3(0.10, 0.56, 1.0);
    vec3 cyan = vec3(0.22, 0.94, 1.0);
    vec3 white = vec3(0.95, 0.99, 1.0);

    vec3 col = mix(deepBlue, electricBlue, crest);
    col = mix(col, cyan, clamp(crest * 0.75 + vPulse * 0.5, 0.0, 1.0));
    col = mix(col, white, clamp(vPulse * 0.55 + pow(crest, 3.0) * 0.35, 0.0, 1.0));

    float fog = smoothstep(68.0, 8.0, vDist);
    float alpha = clamp(glow * fog * (0.72 + crest * 0.55 + vPulse * 0.4) * uIntensity, 0.0, 1.0);
    gl_FragColor = vec4(col, alpha);
  }
`

export const orbitVertexShader = `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec2 uMouse;
  uniform float uMouseActive;

  attribute float aRadius;
  attribute float aSpeed;
  attribute float aAngle;
  attribute float aTilt;
  attribute float aSize;

  varying float vBright;

  void main() {
    float ang = aAngle + uTime * aSpeed;
    float r = aRadius + sin(uTime * 1.3 + aAngle * 3.0) * 0.25;

    vec3 pos = vec3(
      cos(ang) * r,
      sin(ang) * r * sin(aTilt) + cos(uTime * 0.8 + aAngle) * 0.25,
      sin(ang) * r * cos(aTilt)
    );

    // Subtle attraction toward cursor
    pos.x += uMouse.x * 0.65 * uMouseActive;
    pos.y += uMouse.y * 0.45 * uMouseActive;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    vBright = 0.6 + 0.4 * sin(uTime * 2.5 + aAngle * 4.0);
    gl_PointSize = clamp((aSize * 22.0 * uPixelRatio) / max(-mvPos.z, 1.0), 1.2, 8.0);
    gl_Position = projectionMatrix * mvPos;
  }
`

export const orbitFragmentShader = `
  uniform float uIntensity;
  varying float vBright;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float glow = pow(1.0 - d * 2.0, 2.2);
    vec3 col = mix(vec3(0.12, 0.62, 1.0), vec3(0.55, 0.96, 1.0), vBright);
    gl_FragColor = vec4(col, glow * uIntensity * 0.95);
  }
`