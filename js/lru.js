class Node {
  constructor(key, val) {
    this.key = key;
    this.val = val;
    this.prev = null;
    this.next = null;
  }
}

class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.map = new Map();

    this.head = new Node(-1, -1);
    this.tail = new Node(-1, -1);
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  get(key) {
    if (!this.map.has(key)) return -1;
    const node = this.map.get(key);
    this._delete(node);
    this._insert(node);
    return node.val;
  }

  put(key, val) {
    if (this.map.has(key)) {
      const node = this.map.get(key);
      node.val = val;
      this._delete(node);
      this._insert(node);
    } else {
      if (this.map.size === this.capacity) {
        const lru = this.tail.prev;
        this.map.delete(lru.key);
        this._delete(lru);
      }
      const node = new Node(key, val);
      this.map.set(key, node);
      this._insert(node);
    }
  }

  _insert(node) {
    const after = this.head.next;
    node.next = after;
    node.prev = this.head;
    after.prev = node;
    this.head.next = node;
  }

  _delete(node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;
  }
}

let cache = new LRUCache(3); // default capacity

function handlePut() {
  const key = document.getElementById("keyInput").value;
  const val = document.getElementById("valueInput").value;

  if (key === "" || val === "") {
    log("Please enter both key and value");
    return;
  }

  cache.put(Number(key), Number(val));
  log(`PUT (${key}, ${val})`);
  renderCache();
}

function handleGet() {
  const key = document.getElementById("keyInput").value;
  if (key === "") {
    log("Please enter a key");
    return;
  }

  const res = cache.get(Number(key));
  log(res === -1 ? `GET (${key}) → MISS` : `GET (${key}) → ${res}`);
  renderCache();
}

function resetCache() {
  cache = new LRUCache(cache.capacity);
  log("Cache reset");
  renderCache();
}

function renderCache() {
  const container = document.getElementById("cacheContainer");
  container.innerHTML = "";

  let curr = cache.head.next;
  while (curr !== cache.tail) {
    const div = document.createElement("div");
    div.className = "cache-box animate";
    div.innerText = `${curr.key}:${curr.val}`;
    container.appendChild(div);
    curr = curr.next;
  }
}
function setCapacity() {
  const cap = document.getElementById("capacityInput").value;
  if (cap <= 0) {
    log("Capacity must be > 0");
    return;
  }
  cache = new LRUCache(Number(cap));
  log(`Cache capacity set to ${cap}`);
  renderCache();
}

function log(message) {
  const logBox = document.getElementById("logBox");
  const p = document.createElement("p");
  p.innerText = message;
  logBox.prepend(p);
}
