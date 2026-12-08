// Tomato Tik video player starter. Video sources must be direct MP4 URLs.
const videos = [];
let current = 0;
let liked = false;
let likes = 0;

const video = document.getElementById("video");
const emptyState = document.getElementById("emptyState");
const creator = document.getElementById("creator");
const caption = document.getElementById("caption");
const likeBtn = document.getElementById("likeBtn");
const likeCount = document.getElementById("likeCount");
const playIcon = document.getElementById("playIcon");
const progressBar = document.getElementById("progressBar");
const dialog = document.getElementById("addDialog");
const toast = document.getElementById("toast");

function notify(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(notify.timer);
  notify.timer = setTimeout(() => toast.classList.remove("show"), 2000);
}
function render() {
  if (!videos.length) {
    video.removeAttribute("src");
    video.load();
    emptyState.classList.remove("hidden");
    creator.textContent = "@nexora";
    caption.textContent = "أضف رابط فيديو MP4 مباشر للبدء.";
    return;
  }
  const item = videos[current];
  video.src = item.url;
  video.load();
  emptyState.classList.add("hidden");
  creator.textContent = item.creator || "@nexora";
  caption.textContent = item.caption || "";
  liked = false; likes = 0;
  likeBtn.classList.remove("liked");
  likeCount.textContent = "0";
  playIcon.textContent = "▶";
  video.play().catch(() => notify("اضغط تشغيل لبدء الفيديو."));
}
function next() {
  if (!videos.length) return notify("أضف فيديو أولاً.");
  current = (current + 1) % videos.length;
  render();
}
function previous() {
  if (!videos.length) return;
  current = (current - 1 + videos.length) % videos.length;
  render();
}
function openAdd() { dialog.showModal(); }
document.getElementById("addBtn").addEventListener("click", openAdd);
document.getElementById("addFirstBtn").addEventListener("click", openAdd);
document.getElementById("cancelAdd").addEventListener("click", () => dialog.close());

document.getElementById("addForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const url = document.getElementById("videoUrl").value.trim();
  const itemCaption = document.getElementById("videoCaption").value.trim();
  const itemCreator = document.getElementById("videoCreator").value.trim() || "@nexora";
  try {
    const parsed = new URL(url);
    if (!["http:", "https:"].includes(parsed.protocol)) throw new Error("bad protocol");
  } catch {
    return notify("تأكد من صحة رابط الفيديو.");
  }
  videos.push({url, caption:itemCaption, creator:itemCreator});
  current = videos.length - 1;
  dialog.close();
  event.target.reset();
  document.getElementById("videoCreator").value = "@nexora";
  render();
  notify("تمت إضافة الفيديو إلى قائمة التشغيل.");
});
likeBtn.addEventListener("click", () => {
  if (!videos.length) return notify("أضف فيديو أولاً.");
  liked = !liked; likes = liked ? 1 : 0;
  likeBtn.classList.toggle("liked", liked);
  likeCount.textContent = String(likes);
});
document.getElementById("playBtn").addEventListener("click", () => {
  if (!videos.length) return notify("أضف فيديو أولاً.");
  if (video.paused) video.play().then(() => playIcon.textContent = "Ⅱ").catch(() => notify("تعذر تشغيل هذا الرابط."));
  else { video.pause(); playIcon.textContent = "▶"; }
});
video.addEventListener("play", () => playIcon.textContent = "Ⅱ");
video.addEventListener("pause", () => playIcon.textContent = "▶");
video.addEventListener("timeupdate", () => {
  if (video.duration) progressBar.style.width = `${(video.currentTime / video.duration) * 100}%`;
});
video.addEventListener("ended", next);
document.getElementById("nextBtn").addEventListener("click", next);
document.getElementById("commentBtn").addEventListener("click", () => notify("التعليقات تحتاج خادماً وقاعدة بيانات."));
document.getElementById("profileBtn").addEventListener("click", () => notify("الحسابات ستضاف بمرحلة ربط الخادم."));
document.getElementById("homeBtn").addEventListener("click", () => notify("أنت في الصفحة الرئيسية."));

// Keyboard controls work in browser; on PS4 these can be mapped to controller buttons
// by the browser/runtime when it dispatches keyboard events.
document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowDown" || event.key === "PageDown") { event.preventDefault(); next(); }
  else if (event.key === "ArrowUp" || event.key === "PageUp") { event.preventDefault(); previous(); }
  else if (event.key === "Enter" || event.key === " ") {
    if (!dialog.open && videos.length) { event.preventDefault(); document.getElementById("playBtn").click(); }
  } else if (event.key.toLowerCase() === "l") likeBtn.click();
});

// Touch swipe navigation for phone testing.
let touchStartY = null;
document.getElementById("feed").addEventListener("touchstart", e => {
  touchStartY = e.changedTouches[0].clientY;
}, {passive:true});
document.getElementById("feed").addEventListener("touchend", e => {
  if (touchStartY === null) return;
  const delta = e.changedTouches[0].clientY - touchStartY;
  if (Math.abs(delta) > 65) delta < 0 ? next() : previous();
  touchStartY = null;
}, {passive:true});

render();
