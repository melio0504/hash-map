import HashMap from './HashMap.js';

export default function HashSet() {
  const map = HashMap();

  function add(key) {
    map.set(key, true);
  }

  function has(key) {
    return map.has(key);
  }

  function remove(key) {
    return map.remove(key);
  }

  function keys() {
    return map.keys();
  }

  function clear() {
    map.clear();
  }

  return {
    add,
    has,
    remove,
    keys,
    clear
  }
}