// Run with node tools/check-visual-reviews.cjs. No dependencies or network.
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const assert = require("node:assert/strict");

const read = file => fs.readFileSync(path.join(__dirname, "..", file), "utf8");
const context = { window: {} };
for (const file of ["data-syllabus.JS", "data-images.js", "visual-reviews.js",
  "lesson-explorers.js", "visual-connections.js"]) {
  vm.runInNewContext(read("data/" + file), context, { filename: file });
}
const { visualReviews, lessonExplorers, visualTakeaways, reviewPhotos } = context.window;
const ids = Object.keys(context.syllabus.topicById).sort();
for (const bank of [visualReviews, lessonExplorers, visualTakeaways]) {
  assert.deepEqual(Object.keys(bank).sort(), ids);
}
const renderer = read("js/visual-review.js");
const worker = read("service-worker.js");
const icons = renderer.split("const art = {")[1].split("\n  };")[0];
const words = s => typeof s === "string" && s.trim().length > 0;
for (const id of ids) {
  const [title, ...scenes] = visualReviews[id];
  assert(words(title) && words(visualTakeaways[id]), id);
  assert.equal(scenes.length, 5, id);
  for (const scene of scenes) {
    assert.equal(scene.slice(0,4).filter(words).length, 4, id);
    if (scene[0].startsWith("duo:")) {
      const pair = scene[0].slice(4).split(" ");
      assert.equal(pair.length, 2, id);
      for (const key of pair) assert(icons.includes(" " + key + ":"), id + " " + key);
    }
  }
  const { question, answer, recall, options } = lessonExplorers[id];
  assert([question, answer, recall].every(words) && options.length >= 2, id);
  for (const {label, result, why, index} of options) {
    assert([label, result, why].every(words) && scenes[index], id);
  }
}
for (const [id, [key, x, y, title, contextLine, by]] of Object.entries(reviewPhotos)) {
  assert(ids.includes(id) && words(title) && words(contextLine), id);
  assert(x > 0 && x < 100 && y > 0 && y < 100, id);
  const asset = "images/review/" + key + ".webp";
  assert(worker.includes('"' + asset + '"') && read(asset).startsWith("RIFF"), asset);
  if (key === "calf") continue;
  const [source, n] = key.split("_");
  const credit = context.topicImages[source][n];
  assert(words(by) && credit.pageUrl && credit.licenseUrl, key);
  assert(["CC0", "Public domain"].includes(credit.license), key);
}
console.log(ids.length + " reviews, " + ids.length * 5 + " scenes, " +
  Object.keys(reviewPhotos).length + " illustrated openings. Structure checks passed.");
