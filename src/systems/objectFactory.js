import randomColors from "../utils/colors";

export function createObject(type, position, options = {}) {
  return {
    id: crypto.randomUUID(),

    type,

    position,

    rotation: options.rotation || [0, 0, 0],

    scale: options.scale || [1, 1, 1],

    velocity: options.velocity || {
      x: 0,
      y: 0,
      z: 0,
    },

    color: options.color || randomColors(),
  };
}
