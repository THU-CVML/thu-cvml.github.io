"use strict";

const el = (id) => document.getElementById(id);
const taskPicker = el("task-picker");
const casePicker = el("case-picker");
const layerPicker = el("layer-picker");
const inputPicker = el("input-picker");
const viewPicker = el("view-picker");

let tasks = [];
let cases = [];
let selectedCase;
let outputKey = "0";
let inputMode = "image";
let viewMode = "checker";

function markSelection(group, attribute, selected) {
  for (const button of group.children) {
    button.setAttribute("aria-pressed", String(button.dataset[attribute] === selected));
  }
}

function control(label, attribute, value, action) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.dataset[attribute] = value;
  button.addEventListener("click", action);
  return button;
}

function setImage(node, path, description) {
  node.alt = description;
  if (node.getAttribute("src") !== path) node.src = path;
}

function showInput() {
  const hasInput = Boolean(selectedCase.input);
  el("input-panel").hidden = !hasInput;
  el("image-pair").classList.toggle("single", !hasInput);
  if (!hasInput) {
    el("input-image").removeAttribute("src");
    return;
  }
  const masked = inputMode === "mask";
  const path = masked ? selectedCase.mask : selectedCase.input;
  inputPicker.hidden = !selectedCase.mask;
  markSelection(inputPicker, "input", inputMode);
  el("input-stage").dataset.mode = masked ? "mask" : "input";
  const description = selectedCase.title + (masked ? "的移除区域掩码" : "的输入原图");
  setImage(el("input-image"), path, description);
  el("input-open").href = path;
  el("input-open").setAttribute("aria-label", "打开原尺寸图像，" + description);
}

function showOutput() {
  const combined = outputKey === "composite";
  const output = combined ? selectedCase.composite : selectedCase.outputs[Number(outputKey)];
  const mode = selectedCase.showAlpha === false ? "native" : viewMode;
  const path = mode === "alpha" ? output.alpha : output.png;
  const description = selectedCase.title + "，" + output.label + (mode === "alpha" ? "的 Alpha 遮罩" : "");
  viewPicker.hidden = mode === "native";
  el("alpha-key").hidden = mode !== "alpha";
  markSelection(viewPicker, "view", mode);
  markSelection(layerPicker, "layer", outputKey);
  el("result-stage").dataset.mode = mode;
  el("result-caption").textContent = mode === "alpha" ? output.label + " · Alpha" : output.label;
  setImage(el("result-image"), path, description);
  el("result-open").href = path;
  el("result-open").setAttribute("aria-label", "打开原尺寸图像，" + description);

  const download = el("result-download");
  download.href = output.png;
  download.download = selectedCase.id + (combined ? "-composite" : "-output-" + (Number(outputKey) + 1)) + ".png";
  const multilayer = selectedCase.outputs.length > 1;
  download.textContent = combined ? "下载合成 PNG" : multilayer ? "下载当前图层 PNG" : "下载结果 PNG";
  openLocalAssetsInNewTabs();
}

function prepareLayers() {
  const options = selectedCase.outputs.map((out, index) => [String(index), out.label]);
  if (selectedCase.composite) options.push(["composite", selectedCase.composite.label]);
  el("layer-row").hidden = options.length < 2;
  layerPicker.replaceChildren(...options.map(([key, label]) => control(label, "layer", key, () => {
    outputKey = key;
    showOutput();
  })));
}

function changeCase(item) {
  if (selectedCase === item) return;
  selectCase(item);
  const url = readGalleryURL();
  url.searchParams.set("task", item.task);
  url.searchParams.set("case", item.id);
  writeGalleryURL(url, "pushState");
}

function caseButton(item) {
  const button = control("", "caseId", item.id, () => changeCase(item));
  button.className = "omni-case";
  const image = new Image();
  image.className = "case-thumb";
  image.alt = "";
  image.loading = "lazy";
  image.decoding = "async";
  image.src = item.thumbnail;
  const title = document.createElement("span");
  title.textContent = item.title;
  button.append(image, title);
  return button;
}

function selectCase(item) {
  const taskChanged = selectedCase?.task !== item.task;
  selectedCase = item;
  if (taskChanged) {
    const task = tasks.find((entry) => entry.id === item.task);
    const siblings = cases.filter((entry) => entry.task === item.task);
    casePicker.replaceChildren(...siblings.map(caseButton));
    el("case-count").textContent = siblings.length + " 组";
    el("task-summary").textContent = task.summary;
    markSelection(taskPicker, "task", task.id);
  }
  markSelection(casePicker, "caseId", item.id);
  el("case-title").textContent = item.title;
  el("case-note").textContent = item.note;
  el("note-block").hidden = !item.note;
  el("case-prompt").textContent = item.prompt;
  el("prompt-block").hidden = !item.prompt;
  el("case-format").textContent = item.width + " × " + item.height + " px";
  el("case-seed").textContent = item.seed == null ? "" : "Seed " + item.seed;
  inputMode = "image";
  outputKey = item.task === "layerdecompose" && item.outputs.length > 1 ? "1" : "0";
  prepareLayers();
  showInput();
  showOutput();
}

function selectFromLocation() {
  const query = readGalleryURL().searchParams;
  const item = cases.find((entry) => entry.id === query.get("case"))
    || cases.find((entry) => entry.task === query.get("task"))
    || cases.find((entry) => entry.task === tasks[0].id);
  selectCase(item);
}

for (const button of inputPicker.children) {
  button.addEventListener("click", () => {
    inputMode = button.dataset.input;
    showInput();
  });
}

for (const button of viewPicker.children) {
  button.addEventListener("click", () => {
    viewMode = button.dataset.view;
    showOutput();
  });
}

async function loadGallery() {
  try {
    const manifest = await readGalleryManifest("./omni-cases.json");
    cases = manifest.cases;
    tasks = manifest.tasks.filter((task) => cases.some((item) => item.task === task.id));
    if (!tasks.length) throw new Error("Empty gallery");
    taskPicker.replaceChildren(...tasks.map((task) => control(task.label, "task", task.id, () => {
      if (selectedCase.task !== task.id) changeCase(cases.find((entry) => entry.task === task.id));
    })));
    selectFromLocation();
    el("gallery-status").hidden = true;
    el("gallery-body").hidden = false;
    window.addEventListener("popstate", selectFromLocation);
  } catch {
    el("gallery-status").textContent = "暂时无法读取图像样例，请刷新页面重试。";
  }
}

loadGallery();
