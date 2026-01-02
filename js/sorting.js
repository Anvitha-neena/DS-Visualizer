let arr = [];
let comparisons = 0;
let swaps = 0;

function generateArray() {
  arr = [];
  const container = document.getElementById("barsContainer");
  container.innerHTML = "";
  comparisons = 0;
  swaps = 0;
  updateMetrics();

  for (let i = 0; i < 12; i++) {
    const val = Math.floor(Math.random() * 100) + 10;
    arr.push(val);

    const bar = document.createElement("div");
    bar.className = "bar";
    bar.style.height = `${val * 2}px`;
    container.appendChild(bar);
  }
}
generateArray();

function updateMetrics() {
  document.getElementById("compCount").innerText = comparisons;
  document.getElementById("swapCount").innerText = swaps;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function startSort() {
  const algo = document.getElementById("algoSelect").value;

  if (algo === "bubble") {
    await bubbleSort();
  } else if (algo === "selection") {
    await selectionSort();
  } else if (algo === "insertion") {
    await insertionSort();
  } else if (algo === "merge") {
    await mergeSort(0, arr.length - 1);
    markAllSorted();
  }
}


async function bubbleSort() {
  const bars = document.getElementsByClassName("bar");
  const speed = document.getElementById("speedRange").value;

  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
      comparisons++;
      updateMetrics();

      bars[j].style.backgroundColor = "red";
      bars[j + 1].style.backgroundColor = "red";

      await sleep(speed);

      if (arr[j] > arr[j + 1]) {
        swaps++;
        updateMetrics();
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        bars[j].style.height = `${arr[j] * 2}px`;
        bars[j + 1].style.height = `${arr[j + 1] * 2}px`;
      }

      bars[j].style.backgroundColor = "#60a5fa";
      bars[j + 1].style.backgroundColor = "#60a5fa";
    }

    bars[arr.length - i - 1].style.backgroundColor = "green";
  }
}

async function selectionSort() {
  const bars = document.getElementsByClassName("bar");
  const speed = document.getElementById("speedRange").value;

  for (let i = 0; i < arr.length; i++) {
    let minIdx = i;
    bars[minIdx].style.backgroundColor = "orange";

    for (let j = i + 1; j < arr.length; j++) {
      bars[j].style.backgroundColor = "red";
      await sleep(speed);
        comparisons++;
        updateMetrics();
      if (arr[j] < arr[minIdx]) {
        bars[minIdx].style.backgroundColor = "#60a5fa";
        minIdx = j;
        bars[minIdx].style.backgroundColor = "orange";
      } else {
        bars[j].style.backgroundColor = "#60a5fa";
      }
      swaps++;
      updateMetrics();

    }

    [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
    bars[i].style.height = `${arr[i] * 2}px`;
    bars[minIdx].style.height = `${arr[minIdx] * 2}px`;

    bars[minIdx].style.backgroundColor = "#60a5fa";
    bars[i].style.backgroundColor = "green";
  }
}

async function insertionSort() {
  const bars = document.getElementsByClassName("bar");
  const speed = document.getElementById("speedRange").value;

  for (let i = 1; i < arr.length; i++) {
    let key = arr[i];
    let j = i - 1;

    bars[i].style.backgroundColor = "orange";
    await sleep(speed);

    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      bars[j + 1].style.height = `${arr[j + 1] * 2}px`;
      bars[j].style.backgroundColor = "red";
      j--;

      await sleep(speed);
    }

    arr[j + 1] = key;
    bars[j + 1].style.height = `${key * 2}px`;

    for (let k = 0; k <= i; k++) {
      bars[k].style.backgroundColor = "green";
    }
  }
}

async function mergeSort(left, right) {
  if (left >= right) return;

  const mid = Math.floor((left + right) / 2);

  await mergeSort(left, mid);
  await mergeSort(mid + 1, right);
  await merge(left, mid, right);
}

async function merge(left, mid, right) {
  const bars = document.getElementsByClassName("bar");
  const speed = document.getElementById("speedRange").value;

  let temp = [];
  let i = left;
  let j = mid + 1;

  while (i <= mid && j <= right) {
    bars[i].style.backgroundColor = "red";
    bars[j].style.backgroundColor = "red";
    await sleep(speed);

    if (arr[i] <= arr[j]) {
      temp.push(arr[i++]);
    } else {
      temp.push(arr[j++]);
    }

    bars[i - 1]?.style && (bars[i - 1].style.backgroundColor = "#60a5fa");
    bars[j - 1]?.style && (bars[j - 1].style.backgroundColor = "#60a5fa");
  }

  while (i <= mid) temp.push(arr[i++]);
  while (j <= right) temp.push(arr[j++]);

  for (let k = left; k <= right; k++) {
    arr[k] = temp[k - left];
    bars[k].style.height = `${arr[k] * 2}px`;
    bars[k].style.backgroundColor = "orange";
    await sleep(speed);
    bars[k].style.backgroundColor = "#60a5fa";
  }
}

function markAllSorted() {
  const bars = document.getElementsByClassName("bar");
  for (let i = 0; i < bars.length; i++) {
    bars[i].style.backgroundColor = "green";
  }
}

