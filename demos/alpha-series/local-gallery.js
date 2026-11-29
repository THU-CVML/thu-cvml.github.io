"use strict";

async function readGalleryManifest(path) {
  if (location.protocol === "file:") {
    return JSON.parse(document.getElementById("local-manifest").textContent);
  }
  const response = await fetch(path, { cache: "no-cache" });
  if (!response.ok) throw new Error("无法读取样例清单");
  return response.json();
}

function readGalleryURL() {
  const url = new URL(location.href);
  if (url.protocol === "file:" && url.hash.startsWith("#?")) {
    url.search = url.hash.slice(1);
  }
  return url;
}

function writeGalleryURL(url, method) {
  if (url.protocol === "file:") {
    // File pages can update their fragment without changing the file's origin.
    const selection = url.search;
    url.search = location.search;
    url.hash = selection;
  }
  window.history[method](null, "", url);
}

function openLocalAssetsInNewTabs() {
  if (location.protocol !== "file:") return;
  for (const link of document.querySelectorAll("a[download]")) {
    link.removeAttribute("download");
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = link.textContent.replace(/^下载/, "打开");
  }
}
