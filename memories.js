(() => {
const stories = [
  {
    file: "edinburgh.jpg",
    city: ["爱丁堡", "Edinburgh"],
    title: ["留学的那座城", "The city where I studied"],
    alt: ["爱丁堡风景", "A view of Edinburgh"],
    note: ["爱丁堡是我留学的地方。它很美，但每次想起它，最先浮现的还是在那里生活过的那些日子。", "Edinburgh is where I studied. It’s a beautiful city, but when I think of it, what comes back first is the everyday life I had there."]
  },
  {
    file: "whitby.jpg",
    city: ["惠特比", "Whitby"],
    title: ["海边台阶上的婚纱", "A wedding dress by the sea"],
    alt: ["夕阳下，一对老夫妻沿台阶走向海边", "An older couple in wedding clothes walking down the steps towards the sea"],
    note: ["这是我在英国放假后的第一次旅行。刚到惠特比，我就被海边的景色惊艳到了。后来碰巧遇到一对穿着婚礼礼服的老夫妻，沿着台阶往下走。夕阳照在婚纱上，我当时就觉得，好浪漫啊。", "Whitby was the first trip I took during a break in the UK. The coast took me by surprise. Then I happened to see an older couple in wedding clothes walking down the steps. The evening light caught the dress and I remember thinking how romantic it was."]
  },
  {
    file: "budapest.jpg",
    city: ["布达佩斯", "Budapest"],
    title: ["街角的书摊", "The bookstall on the corner"],
    alt: ["暖黄色街道上的绿色书摊", "A green bookstall on a golden-yellow street"],
    note: ["我很喜欢布达佩斯的暖色调，尤其是街边那个绿色书摊。黄墙、树影、站着看书的人，凑在一起就有种很松弛的感觉。看到这样的街角，我就想走慢一点。", "I loved Budapest’s warm colours, especially around this green bookstall. The yellow walls, the shade of the trees and the people standing there browsing made the whole corner feel unhurried. It made me want to walk a little slower."]
  },
  {
    file: "barcelona-dusk.jpg",
    city: ["巴塞罗那", "Barcelona"],
    title: ["暮色里的圣家堂", "The Sagrada Família at dusk"],
    alt: ["暮色中俯瞰巴塞罗那，圣家堂的尖塔立在逐渐亮灯的街区之间", "The spires of the Sagrada Família rise above Barcelona as the streets begin to light up at dusk"],
    note: ["天色渐暗，街灯陆续亮起，圣家堂的尖塔还清晰地立在屋顶之间。", "As the sky darkens and the streetlights come on, the spires of the Sagrada Família still stand out above the rooftops."]
  },
  {
    file: "venice.jpg",
    city: ["威尼斯", "Venice"],
    title: ["顺着水走", "Following the water"],
    alt: ["威尼斯风景", "A view of Venice"],
    note: ["在威尼斯，顺着水走，就有了慢下来的理由。", "In Venice, following the water was reason enough to slow down."]
  },
  {
    file: "florence-cat.jpg",
    city: ["佛罗伦萨", "Florence"],
    title: ["书店里的一个懒腰", "A stretch in the bookshop"],
    alt: ["佛罗伦萨书店里一只刚睡醒、正在伸懒腰的猫", "A cat stretching after a nap in a Florence bookshop"],
    note: ["在佛罗伦萨的书店里，我刚好拍到一只猫睡醒后伸懒腰的样子。那一刻，连时间好像都慢了一点。", "In a Florence bookshop, I caught the moment a cat woke up and stretched. For a second, even time seemed to slow down."]
  },
  {
    file: "nagoya-sunset.jpg",
    city: ["名古屋", "Nagoya"],
    title: ["最梦幻的一次日落", "The dreamiest sunset"],
    alt: ["名古屋的日落", "Sunset in Nagoya"],
    note: ["在日本的三个月里，名古屋这场日落是我见过最梦幻的一次。", "Of all the sunsets I saw in three months in Japan, this one in Nagoya felt the most dreamlike."]
  },
  {
    file: "mount-fuji.jpg",
    city: ["富士山", "Mount Fuji"],
    title: ["便利店后面的富士山", "Mount Fuji behind the convenience store"],
    alt: ["一座罗森便利店背后露出覆雪的富士山", "Snow-capped Mount Fuji rises behind a Lawson convenience store"],
    note: ["街边是一家便利店，一抬头，富士山就在屋顶后面。", "There was a convenience store by the road. Look up, and there’s Mount Fuji just behind its roof."]
  }
];

const board = document.querySelector("[data-memories]");
if (!board || sessionStorage.getItem("avery-flight-AL306") !== "boarded") return;

board.innerHTML = `
<div class="wrap">
  <div class="memory-heading">
    <h2 data-memory-label="heading"></h2>
    <p data-memory-label="intro"></p>
  </div>
  <div class="memory-controls">
    <button type="button" data-direction="-1">←</button>
    <button type="button" data-direction="1">→</button>
  </div>
  <div class="polaroids" role="region" tabindex="0"></div>
</div>
<dialog class="memory-dialog" aria-labelledby="memory-title">
  <button class="memory-close" type="button" autofocus>×</button>
  <div class="memory-spread">
    <div class="memory-original"></div>
    <div class="memory-letter"><div class="memory-letter-text">
      <p class="memory-city"></p>
      <h2 id="memory-title"></h2>
      <p class="memory-note"></p>
    </div></div>
  </div>
</dialog>`;

const labels = {
  heading: ["探索", "Explore"],
  intro: ["我喜欢旅行，也喜欢带着相机慢慢走。一路上偶然留意到的小细节，往往是我记得最久的。", "I travel with a camera. The little things I notice along the way are often what I remember most."],
  pending: ["照片待补", "Photo to come"],
  empty: ["这张拍立得留给下一段旅行记忆。", "This space is reserved for another travel memory."],
  close: ["关闭旅行记忆", "Close travel memory"],
  previous: ["向左浏览", "Scroll left"],
  next: ["向右浏览", "Scroll right"],
  region: ["旅行拍立得", "Travel Polaroids"]
};
const carousel = board.querySelector(".polaroids");
const dialog = board.querySelector(".memory-dialog");
const original = dialog.querySelector(".memory-original");
const close = dialog.querySelector(".memory-close");
const prev = board.querySelector('[data-direction="-1"]');
const next = board.querySelector('[data-direction="1"]');
const cards = [];
let locale = 0;
let selected = 0;
let drag;
let suppressClick = false;

function content(index) {
  const entry = stories[index];
  return {
    city: entry ? entry.city[locale] : String(index + 1).padStart(2, "0"),
    title: entry ? entry.title[locale] : labels.pending[locale],
    note: entry ? entry.note[locale] : labels.empty[locale],
    alt: entry?.alt[locale] || ""
  };
}

function renderMemory() {
  const entry = content(selected);
  dialog.querySelector(".memory-city").textContent = entry.city;
  dialog.querySelector("#memory-title").textContent = entry.title;
  dialog.querySelector(".memory-note").textContent = entry.note;
  const photo = cards[selected].image;
  const cover = document.createElement(photo ? "img" : "span");
  if (photo) {
    const file = stories[selected].file;
    cover.src = matchMedia("(max-width: 700px)").matches ? "mobile/" + file : file;
    cover.alt = entry.alt;
    dialog.style.setProperty("--photo-ratio", photo.naturalWidth / photo.naturalHeight);
  } else {
    cover.textContent = labels.pending[locale];
    dialog.style.removeProperty("--photo-ratio");
  }
  original.replaceChildren(cover);
}

const thumbnailObserver = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    thumbnailObserver.unobserve(entry.target);
    const index = cards.findIndex(card => card.button === entry.target);
    loadThumbnail(index);
  }
}, {rootMargin:"180px"});

function loadThumbnail(index) {
  const card = cards[index];
  if (card.loading) return;
  card.loading = true;
  const image = new Image();
  image.draggable = false;
  image.onload = () => {
    card.image = image;
    image.alt = content(index).alt;
    card.frame.replaceChildren(image);
    if (dialog.open && selected === index) renderMemory();
  };
  image.onerror = () => { card.loading = false; };
  image.src = "thumbnails/" + stories[index].file.replace(/\.jpg$/, ".webp");
}

for (let index = 0; index < 8; index++) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "polaroid";
  button.setAttribute("aria-haspopup", "dialog");
  button.innerHTML = '<span class="polaroid-image" aria-hidden="true"></span><span class="polaroid-caption"><small></small><strong></strong></span>';
  const frame = button.querySelector(".polaroid-image");
  const card = {button, frame, city:button.querySelector("small"), title:button.querySelector("strong"), image:null};
  cards.push(card);
  carousel.append(button);
  if (stories[index]) thumbnailObserver.observe(button);
  button.addEventListener("click", () => {
    if (suppressClick) return;
    selected = index;
    if (stories[index]) loadThumbnail(index);
    renderMemory();
    dialog.showModal();
  });
}

function renderLanguage() {
  locale = document.documentElement.lang === "en" ? 1 : 0;
  board.querySelectorAll("[data-memory-label]").forEach(node => {
    node.textContent = labels[node.dataset.memoryLabel][locale];
  });
  board.setAttribute("aria-label", labels.heading[locale]);
  carousel.setAttribute("aria-label", labels.region[locale]);
  prev.setAttribute("aria-label", labels.previous[locale]);
  next.setAttribute("aria-label", labels.next[locale]);
  close.setAttribute("aria-label", labels.close[locale]);
  cards.forEach((card, index) => {
    const entry = content(index);
    card.city.textContent = entry.city;
    card.title.textContent = entry.title;
    if (card.image) card.image.alt = entry.alt;
    else card.frame.textContent = stories[index] ? entry.city : labels.pending[locale];
  });
  if (dialog.open) renderMemory();
}

function updateControls() {
  prev.disabled = carousel.scrollLeft < 2;
  next.disabled = carousel.scrollWidth - carousel.clientWidth - carousel.scrollLeft < 2;
}
function slide(direction) {
  carousel.scrollBy({
    left:direction * carousel.clientWidth * .72,
    behavior:matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"
  });
}
prev.addEventListener("click", () => slide(-1));
next.addEventListener("click", () => slide(1));
carousel.addEventListener("scroll", updateControls, {passive:true});
new ResizeObserver(updateControls).observe(carousel);

carousel.addEventListener("wheel", event => {
  if (event.ctrlKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
  if ((event.deltaY < 0 && prev.disabled) || (event.deltaY > 0 && next.disabled)) return;
  event.preventDefault();
  const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? carousel.clientWidth : 1;
  carousel.scrollLeft += event.deltaY * unit;
}, {passive:false});
carousel.addEventListener("pointerdown", event => {
  suppressClick = false;
  if (event.pointerType !== "mouse" || event.button !== 0) return;
  drag = {id:event.pointerId, x:event.clientX, left:carousel.scrollLeft};
});
carousel.addEventListener("pointermove", event => {
  if (event.pointerId !== drag?.id) return;
  const offset = event.clientX - drag.x;
  if (!suppressClick && Math.abs(offset) < 6) return;
  if (!suppressClick) {
    carousel.setPointerCapture(event.pointerId);
    carousel.classList.add("is-dragging");
    suppressClick = true;
  }
  carousel.scrollLeft = drag.left - offset;
});
["pointerup", "pointercancel", "lostpointercapture", "pointerleave"].forEach(type => {
  carousel.addEventListener(type, event => {
    if (event.pointerId !== drag?.id || (type === "pointerleave" && suppressClick)) return;
    drag = undefined;
    carousel.classList.remove("is-dragging");
    setTimeout(() => { suppressClick = false; }, 0);
  });
});
close.addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
new MutationObserver(renderLanguage).observe(document.documentElement, {attributes:true, attributeFilter:["lang"]});
renderLanguage();
})();
