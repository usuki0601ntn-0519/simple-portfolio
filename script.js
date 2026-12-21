// =========================================================
// 作品データ
// image にスクリーンショットのパス（例："images/diary.png"）を入れると、カードに表示されます
// =========================================================
const categories = ["All", "Web", "App", "Motion"];

const works = [
  {
    id: 1,
    title: "Rihanna & Lauryn's Diary",
    category: "Web",
    year: "2026",
    image: "",
    description:
      "愛犬2匹の日常を紹介するサイト。「キラキラふわふわしたお空の夢の国」をテーマに、シャボン玉の背景や動く写真スライダーを作りました。",
    role: "Design / Coding",
    tools: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: 2,
    title: "Usuki Creative Portfolio",
    category: "Motion",
    year: "2026",
    image: "",
    description:
      "スクロールに合わせて光のリボンが左右にうねるポートフォリオ。ダンサー時代の写真は、円状に回るギャラリーで見せています。",
    role: "Design / Coding / Motion",
    tools: ["HTML", "CSS", "JavaScript", "GSAP"],
  },
  {
    id: 3,
    title: "Fun Flower",
    category: "Motion",
    year: "2026",
    image: "",
    description:
      "手描きの絵をGSAPで動かすインタラクティブ作品。ふわふわカラフルなお絵描きノートの世界を、できるだけそのままWebに再現しています。",
    role: "Illustration / Motion",
    tools: ["JavaScript", "GSAP"],
  },
  {
    id: 4,
    title: "Recipe Notebook",
    category: "App",
    year: "2026",
    image: "",
    description:
      "作った料理を記録するWebアプリ。料理名・作った日・分量・星評価・材料・作り方・メモを残せます。",
    role: "Design / Coding",
    tools: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: 5,
    title: "Photo Diary",
    category: "App",
    year: "2026",
    image: "",
    description:
      "写真を投稿できるミニSNSアプリ（制作中）。Reactで学んだことを使いながら、少しずつ機能を育てています。",
    role: "Design / Coding",
    tools: ["React", "Vite"],
  },
  {
    id: 6,
    title: "Shopping Cart",
    category: "Web",
    year: "2026",
    image: "",
    description:
      "商品の追加や数量の変更、合計金額の計算ができるカート機能。現場のチケット形式で、1週間かけて同じファイルを育てました。",
    role: "Coding",
    tools: ["HTML", "CSS", "JavaScript"],
  },
];

// =========================================================
// HTMLの要素を取ってくる
// =========================================================
const filter = document.querySelector("#filter");
const worksGrid = document.querySelector("#works-grid");
const worksCount = document.querySelector("#works-count");

const modal = document.querySelector("#modal");
const modalPanel = document.querySelector("#modal-panel");
const modalClose = document.querySelector("#modal-close");
const modalScreen = document.querySelector("#modal-screen");
const modalMeta = document.querySelector("#modal-meta");
const modalTitle = document.querySelector("#modal-title");
const modalDescription = document.querySelector("#modal-description");
const modalRole = document.querySelector("#modal-role");
const modalTools = document.querySelector("#modal-tools");

let selectedCategory = "All";

// =========================================================
// 小さい部品を作る関数
// =========================================================

// サムネイルの白い画面に、画像があれば入れる
const setScreenImage = (screen, work) => {
  screen.innerHTML = "";
  if (work.image === "") {
    return;
  }
  const img = document.createElement("img");
  img.src = work.image;
  img.alt = work.title;
  screen.appendChild(img);
};

// 作品カード1枚を作る
const createWorkCard = (work) => {
  const card = document.createElement("button");
  card.type = "button";
  card.className = "work-card";
  card.innerHTML = `
    <div class="thumbnail"><div class="thumbnail-screen"></div></div>
    <div class="work-info">
      <div class="work-text">
        <h3 class="text-title"></h3>
        <p class="text-caps text-muted"></p>
      </div>
      <p class="text-nav work-year"></p>
    </div>
  `;
  card.querySelector("h3").textContent = work.title;
  card.querySelector(".text-caps").textContent = work.category;
  card.querySelector(".work-year").textContent = work.year;
  setScreenImage(card.querySelector(".thumbnail-screen"), work);

  card.addEventListener("click", () => {
    openModal(work);
  });
  return card;
};

// =========================================================
// 画面を描く関数
// =========================================================

// 絞り込みボタンを描く
const renderFilter = () => {
  filter.innerHTML = "";
  categories.forEach((category) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "pill-button text-nav";
    button.textContent = category;

    if (category === selectedCategory) {
      button.classList.add("is-active");
    }

    button.addEventListener("click", () => {
      selectedCategory = category;
      renderFilter();
      renderWorks();
    });
    filter.appendChild(button);
  });
};

// 作品カードを描く
const renderWorks = () => {
  const visibleWorks = works.filter((work) => {
    if (selectedCategory === "All") {
      return true;
    }
    return work.category === selectedCategory;
  });

  worksGrid.innerHTML = "";
  visibleWorks.forEach((work) => {
    worksGrid.appendChild(createWorkCard(work));
  });

  worksCount.textContent = `SHOWING ${visibleWorks.length} OF ${works.length}`;
};

// =========================================================
// 詳細ウィンドウ
// =========================================================
const openModal = (work) => {
  setScreenImage(modalScreen, work);
  modalMeta.textContent = `${work.category.toUpperCase()}　ー　${work.year}`;
  modalTitle.textContent = work.title;
  modalDescription.textContent = work.description;
  modalRole.textContent = work.role;

  modalTools.innerHTML = "";
  work.tools.forEach((tool) => {
    const li = document.createElement("li");
    li.className = "chip text-nav";
    li.textContent = tool;
    modalTools.appendChild(li);
  });

  modal.hidden = false;
};

const closeModal = () => {
  modal.hidden = true;
};

modalClose.addEventListener("click", closeModal);

// 黒い背景の部分を押したら閉じる（白いパネルの中を押しても閉じない）
modal.addEventListener("click", closeModal);
modalPanel.addEventListener("click", (event) => {
  event.stopPropagation();
});

// Escキーでも閉じる
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
  }
});

// =========================================================
// 最初に1回描く
// =========================================================
renderFilter();
renderWorks();
