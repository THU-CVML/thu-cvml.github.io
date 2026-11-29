"use strict";

const byId = (id) => document.getElementById(id);
const video = byId("video");
const play = byId("play");
const scrubber = byId("scrubber");
const fullscreen = byId("fullscreen");
const playback = byId("playback");
const catalog = byId("catalog-list");
const modeButtons = [...document.querySelectorAll("[data-view]")];

let cases = [];
let currentCase = null;
let currentView = "black";
let wantPlayback = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let scrubbing = false;
let restoreTime = null;
let sourceRevision = 0;

function setStatus(message) {
  const element = byId("player-status");
  element.textContent = message;
  element.hidden = !message;
}

function updatePlayButton() {
  const label = wantPlayback ? "暂停视频" : "播放视频";
  play.classList.toggle("is-playing", wantPlayback);
  play.setAttribute("aria-label", label);
  play.title = label;
}

function syncPlayback() {
  updatePlayButton();
  if (!wantPlayback || scrubbing) {
    video.pause();
    return;
  }
  if (restoreTime !== null || video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) return;
  const revision = sourceRevision;
  video.play().catch((error) => {
    if (sourceRevision !== revision || error.name === "AbortError") return;
    wantPlayback = false;
    updatePlayButton();
  });
}

function showFrame(time) {
  if (!currentCase) return;
  const last = currentCase.frames - 1;
  const frame = Math.min(last, Math.max(0, Math.floor(time * currentCase.fps + 0.0001)));
  scrubber.value = frame;
  scrubber.style.setProperty("--played", (100 * frame / Math.max(1, last)) + "%");
  scrubber.setAttribute("aria-valuetext", "第 " + (frame + 1) + " 帧，共 " + currentCase.frames + " 帧");
  const width = String(currentCase.frames).length;
  byId("frame-count").textContent = String(frame + 1).padStart(width, "0") + " / " + currentCase.frames + " 帧";
}

function setSource(item, view) {
  const switchingView = currentCase === item;
  const time = switchingView ? (restoreTime ?? video.currentTime) : 0;
  currentCase = item;
  currentView = view;
  restoreTime = time;
  sourceRevision += 1;
  scrubbing = false;
  video.pause();
  if (!switchingView) {
    byId("case-title").textContent = item.title;
    byId("case-note").textContent = item.note;
    byId("case-prompt").textContent = item.prompt;
    byId("case-format").textContent = [item.width + " × " + item.height, item.fps + " fps", item.frames + " 帧"].join("  ·  ");
    byId("case-seed").textContent = "Seed " + item.seed;
    byId("cutout-link").href = item.cutout;
    byId("cutout-link").download = item.id + "-RGBA.png";
    byId("video-download").href = item.transparent;
    byId("video-download").download = item.id + "-RGBA.webm";
    openLocalAssetsInNewTabs();
    byId("case-details").hidden = false;
    for (const button of catalog.children) button.setAttribute("aria-pressed", String(button.dataset.caseId === item.id));
  }
  for (const button of modeButtons) button.setAttribute("aria-pressed", String(button.dataset.view === view));
  byId("alpha-key").hidden = view !== "alpha";
  const mode = modeButtons.find((button) => button.dataset.view === view).textContent.trim();
  video.setAttribute("aria-label", item.title + "，" + mode + "视图");
  byId("screen").style.aspectRatio = item.width + " / " + item.height;
  scrubber.max = item.frames - 1;
  scrubber.disabled = true;
  play.disabled = false;
  updatePlayButton();
  showFrame(time);
  if (view === "black") video.poster = item.poster;
  else video.removeAttribute("poster");
  setStatus("正在载入视频…");
  video.src = item.views[view];
  video.load();
}

function alignMedia() {
  if (!currentCase || restoreTime === null || video.readyState < HTMLMediaElement.HAVE_METADATA) return;
  const target = Math.min(restoreTime, (currentCase.frames - 1) / currentCase.fps);
  if (Math.abs(video.currentTime - target) > 0.002) {
    video.currentTime = target;
    return;
  }
  if (video.seeking || video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) return;
  restoreTime = null;
  scrubber.disabled = false;
  setStatus("");
  showFrame(video.currentTime);
  syncPlayback();
}

function createCaseButton(item) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "case-button";
  button.dataset.caseId = item.id;
  button.setAttribute("aria-pressed", "false");
  const thumb = document.createElement("span");
  thumb.className = "thumb";
  const image = new Image();
  image.loading = "lazy";
  image.decoding = "async";
  image.src = item.poster;
  image.alt = "";
  thumb.append(image);
  const description = document.createElement("span");
  const title = document.createElement("span");
  title.className = "case-button-title";
  title.textContent = item.title;
  const category = document.createElement("span");
  category.className = "case-button-category";
  category.textContent = item.category;
  description.append(title, category);
  button.append(thumb, description);
  button.addEventListener("click", () => {
    if (currentCase === item) return;
    const url = readGalleryURL();
    url.searchParams.set("case", item.id);
    writeGalleryURL(url, "replaceState");
    setSource(item, currentView);
  });
  return button;
}

async function initialize() {
  try {
    const manifest = await readGalleryManifest("./cases.json");
    cases = manifest.cases;
    if (!cases.length) throw new Error("暂无样例");
    catalog.replaceChildren(...cases.map(createCaseButton));
    byId("sample-count").textContent = "精选 " + cases.length + " 段样例";
    const url = readGalleryURL();
    const requested = url.searchParams.get("case");
    const selected = cases.find((item) => item.id === requested);
    if (requested && !selected) {
      url.searchParams.delete("case");
      writeGalleryURL(url, "replaceState");
    }
    setSource(selected || cases[0], currentView);
  } catch {
    setStatus("样例清单暂时无法读取，请刷新页面重试。");
  }
}

for (const button of modeButtons) {
  button.addEventListener("click", () => {
    if (currentCase && currentView !== button.dataset.view) setSource(currentCase, button.dataset.view);
  });
}

play.addEventListener("click", () => {
  if (video.error) {
    wantPlayback = true;
    setSource(currentCase, currentView);
    return;
  }
  wantPlayback = !wantPlayback;
  syncPlayback();
});
video.addEventListener("click", () => play.click());
for (const event of ["loadedmetadata", "loadeddata", "seeked", "canplay"]) video.addEventListener(event, alignMedia);
video.addEventListener("timeupdate", () => {
  if (restoreTime === null && !scrubbing) showFrame(video.currentTime);
});
video.addEventListener("error", () => {
  if (!video.error) return;
  wantPlayback = false;
  updatePlayButton();
  setStatus("此视图暂时无法播放。可重新播放或切换视图。");
});

scrubber.addEventListener("pointerdown", (event) => {
  scrubbing = true;
  scrubber.setPointerCapture(event.pointerId);
  video.pause();
});
scrubber.addEventListener("input", () => {
  const time = Number(scrubber.value) / currentCase.fps;
  video.currentTime = time;
  showFrame(time);
});
scrubber.addEventListener("lostpointercapture", () => {
  scrubbing = false;
  syncPlayback();
});

if (!document.fullscreenEnabled && !video.webkitEnterFullscreen) fullscreen.hidden = true;
fullscreen.addEventListener("click", () => {
  if (document.fullscreenElement) document.exitFullscreen();
  else if (playback.requestFullscreen) playback.requestFullscreen().catch(() => {});
  else if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();
});
document.addEventListener("fullscreenchange", () => {
  const label = document.fullscreenElement ? "退出全屏" : "全屏预览";
  fullscreen.title = label;
  fullscreen.setAttribute("aria-label", label);
});

initialize();
