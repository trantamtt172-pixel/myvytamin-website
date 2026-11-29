struct Params {
  time: f32,
  pointerX: f32,
  pointerY: f32,
  influence: f32,
  flavor: f32,
  padding0: f32,
  padding1: f32,
  padding2: f32,
}

@group(0) @binding(0) var<uniform> params: Params;

@fragment
fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {
  let t = params.time * 0.16;
  let pointer = vec2f(params.pointerX, 1.0 - params.pointerY);
  let distanceToPointer = distance(uv, pointer);
  let swirl = exp(-distanceToPointer * distanceToPointer * 15.0) * params.influence;
  let radial = vec2f(pointer.y - uv.y, uv.x - pointer.x) * swirl * 0.075;
  let drift = vec2f(
    sin(uv.y * 5.0 + t) * 0.028,
    cos(uv.x * 4.0 - t * 0.7) * 0.024
  );
  let p = uv + radial + drift;
  let flow = sin(p.x * 5.2 + sin(p.y * 5.0 + t) * 1.35) +
    cos(p.y * 6.1 - p.x * 2.25 - t * 0.72);
  let green = smoothstep(-0.48, 0.58, flow);
  let ribbon = smoothstep(0.48, 0.92, flow + sin(p.x * 2.5 - p.y * 3.1 + t * 0.55) * 0.22);

  let creamColor = vec3f(0.99, 0.96, 0.91);
  let matchaColor = vec3f(0.61, 0.70, 0.43);
  let berryColor = vec3f(0.91, 0.58, 0.69);
  let ubeColor = vec3f(0.67, 0.57, 0.79);
  let deepMatcha = vec3f(0.39, 0.50, 0.25);
  let sakura = vec3f(0.96, 0.78, 0.81);

  let berryWeight = clamp(1.0 - abs(params.flavor - 1.0), 0.0, 1.0);
  let ubeWeight = clamp(params.flavor - 1.0, 0.0, 1.0);
  var flavorColor = mix(matchaColor, berryColor, berryWeight);
  flavorColor = mix(flavorColor, ubeColor, ubeWeight);
  var color = mix(creamColor, flavorColor, green * 0.76);
  color = mix(color, deepMatcha, ribbon * 0.28);
  let blush = smoothstep(0.52, 0.9, sin(p.y * 3.5 + p.x * 4.0 - t * 0.4)) * 0.15;
  color = mix(color, sakura, blush * (1.0 - green));
  return vec4f(color, 1.0);
}

