(() => {
  const STYLE_ID = "st-dj-book-native-style";
  const STAGE_ID = "st-dj-book-stage";

  const CSS = `
#chat .welcomePanel {
  overflow: visible !important;
}

#${STAGE_ID} {
  position: relative !important;
  width: 100% !important;
  height: 174px;
  margin: 12px 0 6px !important;
  box-sizing: border-box !important;
  overflow: visible !important;
}

#${STAGE_ID}[data-count="1"] { height: 136px; }
#${STAGE_ID}[data-count="2"] { height: 154px; }

#${STAGE_ID} .recentChat {
  position: absolute !important;
  top: 0 !important;
  left: 0 !important;
  width: 100% !important;
  height: 128px !important;
  box-sizing: border-box !important;
  margin: 0 !important;
  padding: 12px 13px 10px !important;
  border-radius: 14px !important;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.62) 0%, rgba(255, 255, 255, 0) 44px),
    rgba(250, 252, 251, 0.97) !important;
  border: 1px solid rgba(54, 115, 100, 0.18) !important;
  box-shadow:
    inset 0 0 0 2px rgba(255, 255, 255, 0.60),
    0 4px 14px rgba(24, 34, 31, 0.07) !important;
  transition: all 0.55s cubic-bezier(0.25, 1, 0.5, 1) !important;
  opacity: 0;
  transform: translateY(44px) scale(0.86);
  z-index: 0;
  pointer-events: none !important;
  overflow: visible !important;
}

#${STAGE_ID} .recentChat[data-devil-state="active"] {
  opacity: 1 !important;
  transform: translateY(0) scale(1) rotate(0deg) !important;
  z-index: 3 !important;
  pointer-events: auto !important;
  cursor: pointer !important;
  box-shadow:
    inset 0 0 0 2px rgba(255, 255, 255, 0.68),
    0 8px 20px rgba(24, 34, 31, 0.10) !important;
}

#${STAGE_ID} .recentChat[data-devil-state="next-1"] {
  opacity: 0.85 !important;
  transform: translateY(15px) scale(0.955) rotate(0.9deg) !important;
  z-index: 2 !important;
  box-shadow: 0 2px 9px rgba(24, 34, 31, 0.05) !important;
}

#${STAGE_ID} .recentChat[data-devil-state="next-2"] {
  opacity: 0.40 !important;
  transform: translateY(28px) scale(0.91) rotate(-0.9deg) !important;
  z-index: 1 !important;
}

#${STAGE_ID} .recentChat[data-devil-state="hidden"] {
  opacity: 0 !important;
  transform: translateY(44px) scale(0.86) !important;
  z-index: 0 !important;
}

/* 顶部胶带 */
#${STAGE_ID} .recentChat::before {
  content: "" !important;
  position: absolute !important;
  top: -8px !important;
  left: 50% !important;
  width: 58px !important;
  height: 16px !important;
  transform: translateX(-50%) rotate(-1.5deg) !important;
  background: rgba(204, 228, 219, 0.88) !important;
  box-shadow: 0 1px 3px rgba(24, 34, 31, 0.06) !important;
  clip-path: polygon(3% 0, 98% 2%, 100% 100%, 2% 96%) !important;
  pointer-events: none !important;
  z-index: 2 !important;
}
#${STAGE_ID} .recentChat:nth-of-type(2n)::before {
  transform: translateX(-50%) rotate(1.8deg) !important;
}
#${STAGE_ID} .recentChat:nth-of-type(3n)::before {
  transform: translateX(-50%) rotate(-2deg) !important;
}

/* 头像虚线框（只改背景色，不覆盖原有头像图） */
#${STAGE_ID} .recentChat .avatar,
#${STAGE_ID} .recentChat img.avatar {
  width: 46px !important;
  height: 46px !important;
  min-width: 46px !important;
  border-radius: 10px !important;
  background-color: #F4F8F6 !important;
  border: 1px dashed #C5DCD3 !important;
  box-shadow: inset 0 0 0 2px rgba(255, 255, 255, 0.82) !important;
  object-fit: cover !important;
  overflow: hidden !important;
}

/* 右下翻页按钮 */
#${STAGE_ID} .dj-book-controls {
  position: absolute;
  right: 12px;
  bottom: 10px;
  z-index: 10;
  display: flex;
  gap: 5px;
}

#${STAGE_ID} .dj-book-btn {
  width: 23px;
  height: 23px;
  border-radius: 6px;
  background: linear-gradient(180deg, #FFFFFF, #EAF4EF);
  color: #4D6E64;
  border: 1px solid rgba(54, 115, 100, 0.2);
  box-shadow:
    inset 0 1px 1px rgba(255, 255, 255, 0.95),
    0 1px 2px rgba(24, 34, 31, 0.07);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: monospace;
  font-size: 12.5px;
  font-weight: 700;
  cursor: pointer;
  user-select: none;
  padding: 0;
  transition: all 0.16s ease;
}

#${STAGE_ID} .dj-book-btn:hover {
  color: #367364;
  background: #E3F2EC;
  transform: scale(1.08);
}

#${STAGE_ID} .dj-book-btn:active {
  transform: scale(0.95);
}

@media (max-width: 460px) {
  #${STAGE_ID} {
    height: 176px;
  }
  #${STAGE_ID} .recentChat {
    height: 130px !important;
    padding: 11px 11px 9px !important;
  }
  #${STAGE_ID} .recentChat .avatar,
  #${STAGE_ID} .recentChat img.avatar {
    width: 42px !important;
    height: 42px !important;
    min-width: 42px !important;
  }
}
`;

  function injectStyle() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = CSS;
    document.head.appendChild(style);
  }

  let currentIndex = 0;
  let animating = false;
  let timer = null;
  let isOrganizing = false;

  function getPanel() {
    return document.querySelector("#chat .welcomePanel") || document.querySelector(".welcomePanel");
  }

  function getOriginalRecentItems(panel, stage) {
    return Array.from(panel.querySelectorAll(".recentChat")).filter(el => {
      return !stage || el.parentElement === stage || !stage.contains(el);
    });
  }

  function organizeStack() {
    if (isOrganizing) return;
    const panel = getPanel();
    if (!panel) return;

    injectStyle();

    let stage = document.getElementById(STAGE_ID);
    const allInPanel = Array.from(panel.querySelectorAll(".recentChat"));
    if (!allInPanel.length) {
      if (stage) stage.remove();
      return;
    }

    isOrganizing = true;
    try {
      // 如果还没建舞台，建在第一个 recentChat 前面，把所有原生 recentChat 原样移进去
      if (!stage) {
        stage = document.createElement("div");
        stage.id = STAGE_ID;
        allInPanel[0].parentNode.insertBefore(stage, allInPanel[0]);

        const controls = document.createElement("div");
        controls.className = "dj-book-controls";
        controls.innerHTML = `
          <button type="button" class="dj-book-btn dj-book-prev" title="上一张">&lt;</button>
          <button type="button" class="dj-book-btn dj-book-next" title="下一张">&gt;</button>
        `;
        stage.appendChild(controls);

        stage.addEventListener("click", (e) => {
          const next = e.target.closest(".dj-book-next");
          const prev = e.target.closest(".dj-book-prev");
          if (!next && !prev) return;
          e.stopPropagation();

          const cards = Array.from(stage.querySelectorAll(".recentChat"));
          if (cards.length <= 1 || animating) return;

          animating = true;
          currentIndex = next
            ? (currentIndex + 1) % cards.length
            : (currentIndex - 1 + cards.length) % cards.length;
          updateStack(stage, cards);
          setTimeout(() => { animating = false; }, 460);
        });
      }

      // 只移动还不在 stage 里的原生 recentChat
      allInPanel.forEach(el => {
        if (el.parentElement !== stage) {
          stage.appendChild(el);
        }
      });

      const cards = Array.from(stage.querySelectorAll(".recentChat"));
      const total = cards.length;
      stage.dataset.count = String(total);
      if (currentIndex >= total) currentIndex = 0;

      // 等酒馆懒加载完当前可见卡片后，再按状态摆好
      updateStack(stage, cards);
    } finally {
      isOrganizing = false;
    }
  }

  function updateStack(stage, cards) {
    const total = cards.length;
    if (!total) return;

    cards.forEach((card, index) => {
      const offset = (index - currentIndex + total) % total;
      if (offset === 0) card.setAttribute("data-devil-state", "active");
      else if (offset === 1) card.setAttribute("data-devil-state", "next-1");
      else if (offset === 2) card.setAttribute("data-devil-state", "next-2");
      else card.setAttribute("data-devil-state", "hidden");
    });
  }

  function scheduleOrganize() {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      timer = null;
      organizeStack();
    }, 150);
  }

  const observer = new MutationObserver((mutations) => {
    const stage = document.getElementById(STAGE_ID);
    if (stage && mutations.every(m => stage.contains(m.target))) return;
    scheduleOrganize();
  });

  function boot() {
    injectStyle();
    scheduleOrganize();
    setTimeout(scheduleOrganize, 500);
    setTimeout(scheduleOrganize, 1200);
    setTimeout(scheduleOrganize, 2500);
    if (document.body) {
      observer.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["style", "src", "data-src"]
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
