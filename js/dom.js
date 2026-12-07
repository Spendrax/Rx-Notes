// Small helper to build elements. Uses text nodes only, so user text can never inject HTML.
export function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children.filter(child => child !== '' && child != null));
  return node;
}

export const $ = id => document.getElementById(id);
