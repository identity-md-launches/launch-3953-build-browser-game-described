// Light seen from the side: the shafts over a goal, the cones of torches and
// searchlights. Full along the middle, gone at the edges and close to the eye,
// so none of them reads as a solid post.
import * as THREE from 'three';

/** edge: how quickly it thins towards its sides. near: metres from the eye at which it is all there. */
export function softBeam(material: THREE.MeshBasicMaterial, edge: number, near: number): THREE.MeshBasicMaterial {
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = `varying vec3 vBeamN;\nvarying vec3 vBeamV;\n${shader.vertexShader}`.replace(
      '#include <project_vertex>',
      '#include <project_vertex>\n  vBeamN = normalMatrix * normal;\n  vBeamV = -vec3(mvPosition);',
    );
    shader.fragmentShader = `varying vec3 vBeamN;\nvarying vec3 vBeamV;\n${shader.fragmentShader}`.replace(
      '#include <opaque_fragment>',
      `float beamFace = abs(dot(normalize(vBeamN), normalize(vBeamV)));
  diffuseColor.a *= pow(beamFace, ${edge.toFixed(2)}) * smoothstep(0.2, ${Math.max(0.3, near).toFixed(2)}, length(vBeamV));
  #include <opaque_fragment>`,
    );
  };
  material.customProgramCacheKey = () => `beam-${edge.toFixed(2)}-${near.toFixed(2)}`;
  return material;
}
