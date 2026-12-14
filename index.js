(() => {
  const STYLE_ID = "st-dj-book-native-style";
  const STAGE_ID = "st-dj-book-stage";

  const CSS = `
#chat .welcomePanel {
  overflow: visible !important;
}

/* ================= 最近聊天：原生节点叠卡翻书 ================= */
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

/* ================= 角色/Assistant 消息：情书折叠封套 ================= */
#chat > .mes.dj-letter-card {
  position: relative !important;
}

#chat > .mes.dj-letter-card:not(.dj-letter-open) {
  display: block !important;
  height: 104px !important;
  min-height: 104px !important;
  max-height: 104px !important;
  padding: 0 !important;
  margin: var(--neko-card-gap, 22px) 0 0 !important;
  overflow: hidden !important;
  cursor: pointer !important;
  background:
    linear-gradient(160deg, rgba(255, 255, 255, 0.86) 0%, #F2F8F5 48%, #E6EBDA 100%) !important;
  border: 1px solid rgba(54, 115, 100, 0.22) !important;
  border-radius: 16px !important;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.94),
    inset 0 0 0 2px rgba(255, 255, 255, 0.56),
    0 5px 16px rgba(24, 34, 31, 0.08) !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
}

#chat > .mes.dj-letter-card:not(.dj-letter-open) > .mesAvatarWrapper,
#chat > .mes.dj-letter-card:not(.dj-letter-open) > .mes_block {
  display: none !important;
}

#chat > .mes.dj-letter-card:not(.dj-letter-open)::before,
#chat > .mes.dj-letter-card:not(.dj-letter-open)::after {
  display: none !important;
  content: none !important;
}

/* 情书封面 */
.dj-letter-cover {
  position: absolute;
  inset: 0;
  z-index: 10;
  border-radius: inherit;
  overflow: hidden;
  display: none;
  pointer-events: none;
}

#chat > .mes.dj-letter-card:not(.dj-letter-open) .dj-letter-cover {
  display: block;
  pointer-events: auto;
}

/* 信封折线 */
.dj-letter-cover::before {
  content: "";
  position: absolute;
  inset: 0;
  background:
    linear-gradient(to top right, transparent 49.3%, rgba(54, 115, 100, 0.15) 49.8%, rgba(54, 115, 100, 0.15) 50.2%, transparent 50.7%),
    linear-gradient(to top left, transparent 49.3%, rgba(54, 115, 100, 0.15) 49.8%, rgba(54, 115, 100, 0.15) 50.2%, transparent 50.7%);
}

/* 顶部三角翻盖 */
.dj-letter-cover::after {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 60%;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.94) 0%, rgba(230, 244, 238, 0.84) 70%, rgba(212, 235, 226, 0.94) 100%);
  clip-path: polygon(0 0, 100% 0, 50% 100%);
  filter: drop-shadow(0 2px 3px rgba(54, 115, 100, 0.12));
}

.dj-letter-to {
  position: absolute;
  left: 16px;
  top: 11px;
  z-index: 4;
  font-size: 12px;
  font-weight: 700;
  color: #2E5248;
  letter-spacing: 0.03em;
  opacity: 0.9;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: calc(100% - 120px);
}

/* 中间绿色爱心蝴蝶结封口 */
.dj-letter-seal {
  position: absolute;
  left: 50%;
  top: 56%;
  transform: translate(-50%, -50%);
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: linear-gradient(145deg, #F8FCFA 0%, #D8EFE6 100%);
  border: 1px solid rgba(54, 115, 100, 0.28);
  box-shadow:
    0 2px 7px rgba(24, 52, 44, 0.14),
    inset 0 1px 1px rgba(255, 255, 255, 0.95);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 5;
}

.dj-letter-seal::before {
  content: "";
  width: 24px;
  height: 24px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%235CA38E'/%3E%3Cstop offset='0.55' stop-color='%23367364'/%3E%3Cstop offset='1' stop-color='%23245347'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d='M26 40 L18 56 L27 52 L31 57 L33 42 Z' fill='%2386C3B0'/%3E%3Cpath d='M38 40 L46 56 L37 52 L33 57 L31 42 Z' fill='%235FA28E'/%3E%3Cpath d='M32 50 C16 39 9 30 9 20.5 C9 13.5 14.5 8 21.5 8 C25.6 8 29.4 10 32 13.2 C34.6 10 38.4 8 42.5 8 C49.5 8 55 13.5 55 20.5 C55 30 48 39 32 50 Z' fill='url(%23g)'/%3E%3Cpath d='M20 15 C16.5 16.5 14 20 14 24' fill='none' stroke='rgba(255,255,255,0.55)' stroke-width='2.6' stroke-linecap='round'/%3E%3C/svg%3E") center / contain no-repeat;
  filter: drop-shadow(0 1px 1px rgba(255, 255, 255, 0.55));
}

.dj-letter-hint {
  position: absolute;
  right: 14px;
  bottom: 10px;
  z-index: 4;
  font-size: 10px;
  color: #5E7D73;
  letter-spacing: 0.06em;
  opacity: 0.86;
}

/* 展开状态：恢复原主题卡片，只多一个合上按钮 */
#chat > .mes.dj-letter-card.dj-letter-open .dj-letter-cover {
  display: none !important;
}

.dj-letter-close {
  position: absolute;
  left: 18px;
  top: -11px;
  z-index: 20;
  display: none;
  align-items: center;
  gap: 3px;
  padding: 2px 9px;
  border-radius: 999px;
  background: linear-gradient(180deg, #FFFFFF, #EAF4EF);
  border: 1px solid rgba(54, 115, 100, 0.24);
  color: #367364;
  font-size: 10.5px;
  font-weight: 600;
  cursor: pointer;
  user-select: none;
  box-shadow: 0 2px 6px rgba(24, 34, 31, 0.08);
}

#chat > .mes.dj-letter-card.dj-letter-open .dj-letter-close {
  display: inline-flex;
}

@media (max-width: 460px) {
  #${STAGE_ID} { height: 176px; }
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
  #chat > .mes.dj-letter-card:not(.dj-letter-open) {
    height: 100px !important;
    min-height: 100px !important;
    max-height: 100px !important;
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

  function escapeHtml(s) {
    return String(s || "").replace(/[&<>"']/g, m => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[m]));
  }

  /* ================= 最近聊天叠卡逻辑 ================= */
  let currentIndex = 0;
  let animating = false;
  let timer = null;
  let isOrganizing = false;

  function getPanel() {
    return document.querySelector("#chat .welcomePanel") || document.querySelector(".welcomePanel");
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

      allInPanel.forEach(el => {
        if (el.parentElement !== stage) {
          stage.appendChild(el);
        }
      });

      const cards = Array.from(stage.querySelectorAll(".recentChat"));
      const total = cards.length;
      stage.dataset.count = String(total);
      if (currentIndex >= total) currentIndex = 0;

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

  /* ================= 情书消息封套逻辑 ================= */
  function enhanceLetterCards() {
    const mesList = Array.from(
      document.querySelectorAll('#chat > .mes:not(.smallSysMes):not([is_user="true"])')
    );

    mesList.forEach(mes => {
      if (mes.classList.contains("dj-letter-card")) return;

      mes.classList.add("dj-letter-card");

      const nameEl = mes.querySelector(".ch_name .name_text, .name_text, .ch_name");
      const nameText = nameEl ? (nameEl.textContent || "").trim() : "来信";

      const cover = document.createElement("div");
      cover.className = "dj-letter-cover";
      cover.innerHTML = `
        <div class="dj-letter-to">To · ${escapeHtml(nameText)}</div>
        <div class="dj-letter-seal"></div>
        <div class="dj-letter-hint">轻触拆开 ✉</div>
      `;
      cover.addEventListener("click", (e) => {
        e.stopPropagation();
        mes.classList.add("dj-letter-open");
      });

      const closeBtn = document.createElement("div");
      closeBtn.className = "dj-letter-close";
      closeBtn.textContent = "✉ 合上";
      closeBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        mes.classList.remove("dj-letter-open");
      });

      mes.appendChild(cover);
      mes.appendChild(closeBtn);
    });
  }

  function runAll() {
    enhanceLetterCards();
    organizeStack();
  }

  function scheduleEnhance() {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      timer = null;
      runAll();
    }, 150);
  }

  const observer = new MutationObserver((mutations) => {
    const stage = document.getElementById(STAGE_ID);
    if (stage && mutations.every(m => stage.contains(m.target))) return;
    scheduleEnhance();
  });

  function boot() {
    injectStyle();
    scheduleEnhance();
    setTimeout(scheduleEnhance, 500);
    setTimeout(scheduleEnhance, 1200);
    setTimeout(scheduleEnhance, 2500);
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
