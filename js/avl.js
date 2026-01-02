class AVLNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
    this.height = 1;
  }
}
function height(node) {
  return node ? node.height : 0;
}

function getBalance(node) {
  return node ? height(node.left) - height(node.right) : 0;
}

function max(a, b) {
  return a > b ? a : b;
}
function rightRotate(y) {
  const x = y.left;
  const T2 = x.right;

  x.right = y;
  y.left = T2;

  y.height = max(height(y.left), height(y.right)) + 1;
  x.height = max(height(x.left), height(x.right)) + 1;

  log(`Right Rotation on ${y.value}`);
  return x;
}

function leftRotate(x) {
  const y = x.right;
  const T2 = y.left;

  y.left = x;
  x.right = T2;

  x.height = max(height(x.left), height(x.right)) + 1;
  y.height = max(height(y.left), height(y.right)) + 1;

  log(`Left Rotation on ${x.value}`);
  return y;
}
function insert(node, value) {
  if (!node) return new AVLNode(value);

  if (value < node.value) node.left = insert(node.left, value);
  else if (value > node.value) node.right = insert(node.right, value);
  else return node;

  node.height = 1 + max(height(node.left), height(node.right));
  const balance = getBalance(node);

  // LL
  if (balance > 1 && value < node.left.value) return rightRotate(node);

  // RR
  if (balance < -1 && value > node.right.value) return leftRotate(node);

  // LR
  if (balance > 1 && value > node.left.value) {
    node.left = leftRotate(node.left);
    return rightRotate(node);
  }

  // RL
  if (balance < -1 && value < node.right.value) {
    node.right = rightRotate(node.right);
    return leftRotate(node);
  }

  return node;
}
let root = null;

function insertValue() {
  const val = document.getElementById("avlValue").value;
  if (val === "") {
    log("Please enter a value");
    return;
  }
  if (searchNodeSync(root, Number(val))) {
    log(`${val} already exists`);
    return;
  }

  root = insert(root, Number(val));
  log(`Inserted ${val}`);
  renderTree();
  document.getElementById("avlValue").value = "";
}

function searchNodeSync(node, value) {
  if (!node) return false;
  if (node.value === value) return true;
  return value < node.value
    ? searchNodeSync(node.left, value)
    : searchNodeSync(node.right, value);
}


function resetTree() {
  root = null;
  document.getElementById("treeContainer").innerHTML = "";
  document.getElementById("traversalOutput").innerText = "";
  document.getElementById("avlLog").innerHTML = "";
  log("Tree reset");
}

function log(msg) {
  const box = document.getElementById("avlLog");
  const p = document.createElement("p");
  p.innerText = msg;
  box.prepend(p);
}
function clearTree() {
  document.getElementById("treeContainer").innerHTML = "";
  document.getElementById("svgLines").innerHTML = "";
}
function renderTree() {
  clearTree();
  if (!root) return;

  const width = document.getElementById("treeContainer").offsetWidth;
  drawNode(root, width / 2, 40, width / 4);
}
function drawNode(node, x, y, gap) {
  if (!node) return;

  // Create node div
  const div = document.createElement("div");
  div.dataset.value = node.value;
  div.className = "tree-node";
  div.style.left = `${x}px`;
  div.style.top = `${y}px`;
  div.innerHTML = `
    ${node.value}
    <span>H:${node.height}</span>
  `;

  document.getElementById("treeContainer").appendChild(div);

  // Draw left child
  if (node.left) {
    drawLine(x, y, x - gap, y + 70);
    drawNode(node.left, x - gap, y + 70, gap / 2);
  }

  // Draw right child
  if (node.right) {
    drawLine(x, y, x + gap, y + 70);
    drawNode(node.right, x + gap, y + 70, gap / 2);
  }
}
function drawLine(x1, y1, x2, y2) {
  const svg = document.getElementById("svgLines");
  const line = document.createElementNS("http://www.w3.org/2000/svg", "line");

  line.setAttribute("x1", x1);
  line.setAttribute("y1", y1 + 15);
  line.setAttribute("x2", x2);
  line.setAttribute("y2", y2 - 15);
  line.setAttribute("stroke", "#334155");
  line.setAttribute("stroke-width", "2");

  svg.appendChild(line);
}
async function searchValue() {
    document.getElementById("avlValue").value = "";
  const val = document.getElementById("avlValue").value;
  if (val === "") {
    log("Please enter a value to search");
    return;
  }
  clearHighlights();
  const found = await searchNode(root, Number(val));
  log(found ? `Found ${val}` : `${val} not found`);
}

async function searchNode(node, value) {
  if (!node) return false;

  highlight(node.value);
  await sleep(600);

  if (node.value === value) {
    markFound(node.value);
    return true;
  }

  if (value < node.value) return searchNode(node.left, value);
  else return searchNode(node.right, value);
}
function highlight(value) {
  const nodes = document.querySelectorAll(".tree-node");
  nodes.forEach((n) => {
    if (n.dataset.value == value) n.classList.add("highlight");
  });
}

function markFound(value) {
  document.querySelectorAll(".tree-node").forEach((n) => {
    if (n.dataset.value == value) {
      n.classList.remove("highlight");
      n.classList.add("found");
    }
  });
}

function clearHighlights() {
  document.querySelectorAll(".tree-node").forEach((n) => {
    n.classList.remove("highlight", "found", "not-found");
  });
}
function deleteNode(root, value) {
  if (!root) return root;

  if (value < root.value) root.left = deleteNode(root.left, value);
  else if (value > root.value) root.right = deleteNode(root.right, value);
  else {
    // Node with one or no child
    if (!root.left || !root.right) {
      root = root.left || root.right;
    } else {
      // Inorder successor
      let temp = minValueNode(root.right);
      root.value = temp.value;
      root.right = deleteNode(root.right, temp.value);
    }
  }

  if (!root) return root;

  root.height = 1 + Math.max(height(root.left), height(root.right));
  const balance = getBalance(root);

  // LL
  if (balance > 1 && getBalance(root.left) >= 0) return rightRotate(root);

  // LR
  if (balance > 1 && getBalance(root.left) < 0) {
    root.left = leftRotate(root.left);
    return rightRotate(root);
  }

  // RR
  if (balance < -1 && getBalance(root.right) <= 0) return leftRotate(root);

  // RL
  if (balance < -1 && getBalance(root.right) > 0) {
    root.right = rightRotate(root.right);
    return leftRotate(root);
  }

  return root;
}

function minValueNode(node) {
  let curr = node;
  while (curr.left) curr = curr.left;
  return curr;
}
function deleteValue() {
  const val = document.getElementById("avlValue").value;
  if (val === "") {
    log("Please enter a value to delete");
    return;
  }
  root = deleteNode(root, Number(val));
  log(`Deleted ${val}`);
  renderTree();
  document.getElementById("avlValue").value = "";
}

function inOrder(node, result) {
  if (!node) return;
  inOrder(node.left, result);
  result.push(node.value);
  inOrder(node.right, result);
}
function preOrder(node, result) {
  if (!node) return;
  result.push(node.value);
  preOrder(node.left, result);
  preOrder(node.right, result);
}
function postOrder(node, result) {
  if (!node) return;
  postOrder(node.left, result);
  postOrder(node.right, result);
  result.push(node.value);
}
function showInOrder() {
  const res = [];
  inOrder(root, res);
  displayTraversal("InOrder", res);
}

function showPreOrder() {
  const res = [];
  preOrder(root, res);
  displayTraversal("PreOrder", res);
}

function showPostOrder() {
  const res = [];
  postOrder(root, res);
  displayTraversal("PostOrder", res);
}
function displayTraversal(type, arr) {
  const output = document.getElementById("traversalOutput");
  if (arr.length === 0) {
    output.innerText = "Tree is empty";
    return;
  }
  output.innerText = `${type}: ${arr.join(" → ")}`;
}
function isTreeEmpty() {
  return root === null;
}
if (isTreeEmpty()) {
  log("Tree is empty");
  return;
}

