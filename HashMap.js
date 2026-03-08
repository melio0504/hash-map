export default function HashMap(loadFactor = 0.75, capacity = 16) {
  let buckets = Array.from({ length: capacity }, () => []);
  let size = 0;

  function hash(key) {
    let hashCode = 0;
    const primeNumber = 31;

    for (let i = 0; i < key.length; i++) {
      hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % capacity;
    }

    return hashCode;
  }

  function set(key, value) {
    const index = hash(key);
    const bucket = buckets[index];

    for (let pair of bucket[index]) {
      if (pair[0] === key) {
        pair[1] = value;

        return;
      }
    }

    buckets.push([key, value]);
    size++;

    if (size / capacity >= loadFactor) {
      resize();
    }
  }

  function resize() {
    capacity *= 2;
    const oldBuckets = buckets;

    buckets = Array.from({ length: capacity  }, () => []);
    size = 0;

    for (let bucket of oldBuckets) {
      for (let [key, value] of bucket) {
        set(key, value);
      }
    }
  }

  function get(key) {
    const index = hash(key);
    const bucket = buckets[index];

    for (let pair of bucket) {
      if (pair[0] === key) {
        return pair[1];
      }
    }

    return null;
  }

  function has(key) {
    const index = hash(key);
    const bucket = buckets[index];

    for (let pair of bucket) {
      if (pair[0] === key) return true;
    }

    return false;
  }

  function remove(key) {
    const index = hash(key);
    const bucket = buckets[index];

    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i][0] === key) {
        bucket.splice(i, 1);

        size--;

        return true;
      }
    }

    return false;
  }

  function length() {
    return size;
  }

  function clear() {
    buckets = Array.from({ length: capacity }, () => []);
    size = 0;
  }

  function keys() {
    const result = [];

    for (let bucket of buckets) {
      for (let pair of bucket) {
        result.push(pair[0]);
      }
    }

    return result;
  }

  function values() {
    const result = [];

    for (let bucket of buckets) {
      for (pair of bucket) {
        result.push(pair[1]);
      }
    }

    return result;
  }

  function entries() {
    const result = [];

    for (let bucket of buckets) {
      for (let pair of bucket) {
        result.push(pair);
      }
    }

    return result;
  }

  return {
    set,
    get,
    has,
    remove,
    length,
    clear,
    keys,
    values,
    entries
  }
}