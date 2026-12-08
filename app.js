// TikTok PS4 - واجهة أولية قابلة للتطوير.
// هذه البيانات تجريبية. لا يوجد اتصال رسمي بخدمات TikTok في هذه النسخة.
const demoVideos = [
  { title: "أهلاً بك في TikTok PS4", creator: "@nexora", caption: "هذه بداية مشروع تيك توك للبلايستيشن." },
  { title: "الفيديو الثاني", creator: "@demo", caption: "يمكن إضافة نظام فيديوهات حقيقي في المرحلة القادمة." },
  { title: "قريباً", creator: "@tiktokps4", caption: "واجهة مصممة للتلفزيون والتحكم بيد PS4." }
];
let current = 0;
let liked = false;
let likes = 0;

const titleEl = document.getElementById("videoTitle");
const creatorEl = document.getElementById("creator");
const captionEl = document.getElementById("caption");
const likeCountEl = document.getElementById("likeCount");
const likeBtn = document.getElementById("likeBtn");
const toastEl = document.getElementById("toast");

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toastEl.classList.remove("show"), 1800);
}
function renderVideo() {
  const video = demoVideos[current];
  titleEl.textContent = video.title;
  creatorEl.textContent = video.creator;
  captionEl.textContent = video.caption;
  liked = false;
  likes = 0;
  likeBtn.classList.remove("liked");
  likeCountEl.textContent = likes;
}
document.getElementById("nextBtn").addEventListener("click", () => {
  current = (current + 1) % demoVideos.length;
  renderVideo();
});
likeBtn.addEventListener("click", () => {
  liked = !liked;
  likes = liked ? 1 : 0;
  likeBtn.classList.toggle("liked", liked);
  likeCountEl.textContent = likes;
});
document.getElementById("commentBtn").addEventListener("click", () => showToast("التعليقات ستُضاف عند ربط الخادم."));
document.getElementById("searchBtn").addEventListener("click", () => showToast("البحث قيد التطوير."));
document.getElementById("profileBtn").addEventListener("click", () => showToast("الملف الشخصي قيد التطوير."));

// دعم أزرار يد التحكم/لوحة المفاتيح في المتصفح التجريبي.
document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowDown" || event.key === "PageDown") {
    current = (current + 1) % demoVideos.length;
    renderVideo();
  } else if (event.key === "ArrowUp" || event.key === "PageUp") {
    current = (current - 1 + demoVideos.length) % demoVideos.length;
    renderVideo();
  } else if (event.key === "Enter" || event.key === " ") {
    likeBtn.click();
  }
});
