(() => {
  const STYLE_ID = "st-dj-book-stack-style";
  const ROOT_ID = "st-dj-book-stack-root";
  const HIDDEN_CLASS = "dj-original-hidden";

  const CSS = `
/* 关键：不 display:none，固定在视口透明层里，让酒馆继续懒加载后面所有头像 */
.recentChat.${HIDDEN_CLASS} {
  position: fixed !important;
  top: 0 !important;
  left: 0 !important;
  width: 100% !important;
  opacity: 0 !important;
  visibility: visible !important;
  pointer-events: none !important;
  z-index: -9999 !important;
  margin: 0 !important;
}

#${ROOT_ID} {
  --dj-ink: #263F37;
  --dj-ink-soft: #526B63;
  --dj-ink-muted: #7D948C;
  --dj-accent: #367364;
  --dj-card: rgba(250, 252, 251, 0.97);
  --dj-border: rgba(54, 115, 100, 0.18);
  --dj-tag-bg: #EDF5F0;
  --dj-tag-border: #C9E2D8;
  font-family: "PingFang SC", "HarmonyOS Sans SC", "Microsoft YaHei", system-ui, sans-serif;
  width: 100%;
  box-sizing: border-box;
  margin: 10px 0 8px;
  color: var(--dj-ink);
}

#${ROOT_ID} .dj-stack-wrap {
  position: relative;
  width: 100%;
  height: 174px;
  margin: 8px 0 4px;
  box-sizing: border-box;
}

#${ROOT_ID} .dj-card {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 128px;
  box-sizing: border-box;
  padding: 12px 13px 10px;
  border-radius: 14px;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.62) 0%, rgba(255, 255, 255, 0) 44px),
    var(--dj-card);
  border: 1px solid var(--dj-border);
  box-shadow:
    inset 0 0 0 2px rgba(255, 255, 255, 0.60),
    0 4px 14px rgba(24, 34, 31, 0.07);
  display: flex;
  align-items: flex-start;
  gap: 11px;
  transition: all 0.6s cubic-bezier(0.25, 1, 0.5, 1);
  opacity: 0;
  transform: translateY(46px) scale(0.86);
  z-index: 0;
  pointer-events: none;
  overflow: visible;
}

#${ROOT_ID} .dj-card[data-devil-state="active"] {
  opacity: 1;
  transform: translateY(0) scale(1) rotate(0deg);
  z-index: 3;
  pointer-events: auto;
  cursor: pointer;
  box-shadow:
    inset 0 0 0 2px rgba(255, 255, 255, 0.68),
    0 8px 20px rgba(24, 34, 31, 0.10);
}

#${ROOT_ID} .dj-card[data-devil-state="next-1"] {
  opacity: 0.85;
  transform: translateY(15px) scale(0.955) rotate(1deg);
  z-index: 2;
  box-shadow: 0 2px 9px rgba(24, 34, 31, 0.05);
}

#${ROOT_ID} .dj-card[data-devil-state="next-2"] {
  opacity: 0.40;
  transform: translateY(29px) scale(0.91) rotate(-1deg);
  z-index: 1;
}

#${ROOT_ID} .dj-card[data-devil-state="hidden"] {
  opacity: 0;
  transform: translateY(46px) scale(0.86);
  z-index: 0;
}

#${ROOT_ID} .dj-tape {
  position: absolute;
  top: -8px;
  left: 50%;
  width: 58px;
  height: 16px;
  transform: translateX(-50%) rotate(-1.5deg);
  background: rgba(204, 228, 219, 0.88);
  box-shadow: 0 1px 3px rgba(24, 34, 31, 0.06);
  z-index: 2;
  clip-path: polygon(3% 0, 98% 2%, 100% 100%, 2% 96%);
  pointer-events: none;
}
#${ROOT_ID} .dj-card:nth-child(2n) .dj-tape { transform: translateX(-50%) rotate(1.8deg); }
#${ROOT_ID} .dj-card:nth-child(3n) .dj-tape { transform: translateX(-50%) rotate(-2deg); }

#${ROOT_ID} .dj-photo-frame {
  flex-shrink: 0;
  width: 50px;
  height: 50px;
  background: #F4F8F6;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px dashed #C5DCD3;
  box-shadow: inset 0 0 0 2px rgba(255, 255, 255, 0.8);
  margin-top: 2px;
  overflow: hidden;
}

#${ROOT_ID} .dj-avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

#${ROOT_ID} .dj-avatar-fallback {
  font-size: 18px;
  font-weight: 700;
  color: var(--dj-accent);
  opacity: 0.85;
  user-select: none;
}

#${ROOT_ID} .dj-info {
  flex: 1;
  min-width: 0;
  height: 100%;
  display: flex;
  flex-direction: column;
}

#${ROOT_ID} .dj-top-line {
  display: flex;
  align-items: baseline;
  gap: 7px;
  margin-bottom: 3px;
  min-width: 0;
  padding-right: 68px;
}

#${ROOT_ID} .dj-name {
  font-size: 14.5px;
  font-weight: 700;
  color: var(--dj-ink);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

#${ROOT_ID} .dj-date {
  font-size: 10px;
  color: var(--dj-ink-muted);
  font-weight: 600;
  white-space: nowrap;
  flex-shrink: 0;
}

#${ROOT_ID} .dj-desc {
  font-size: 11px;
  line-height: 1.42;
  color: var(--dj-ink-soft);
  margin-bottom: 6px;
  text-align: justify;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  word-break: break-word;
}

#${ROOT_ID} .dj-bottom-line {
  margin-top: auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 6px;
}

#${ROOT_ID} .dj-tag-wrap {
  display: flex;
  gap: 5px;
  flex-wrap: wrap;
  min-width: 0;
}

#${ROOT_ID} .dj-tag {
  font-size: 9px;
  padding: 2px 7px;
  border-radius: 999px;
  background: var(--dj-tag-bg);
  color: #3D5B52;
  font-weight: 600;
  border: 1px solid var(--dj-tag-border);
  white-space: nowrap;
}

#${ROOT_ID} .dj-controls {
  display: flex;
  align-items: center;
  gap: 5px;
  flex-shrink: 0;
}

#${ROOT_ID} .dj-orig-actions {
  position: absolute;
  top: 10px;
  right: 12px;
  display: flex;
  gap: 4px;
  z-index: 4;
}

#${ROOT_ID} .dj-action-btn,
#${ROOT_ID} .dj-btn {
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
  transition: all 0.18s ease;
}

#${ROOT_ID} .dj-action-btn {
  width: 20px;
  height: 20px;
  font-size: 10px;
  opacity: 0.88;
}

#${ROOT_ID} .dj-action-btn:hover,
#${ROOT_ID} .dj-btn:hover {
  color: var(--dj-accent);
  background: #E3F2EC;
  transform: scale(1.08);
}

#${ROOT_ID} .dj-action-btn:active,
#${ROOT_ID} .dj-btn:active {
  transform: scale(0.95);
}

@media (max-width: 460px) {
  #${ROOT_ID} .dj-card {
    height: 130px;
    padding: 11px 11px 9px;
    gap: 9px;
  }
  #${ROOT_ID} .dj-photo-frame {
    width: 44px;
    height: 44px;
  }
  #${ROOT_ID} .dj-name {
    font-size: 13.8px;
  }
  #${ROOT_ID} .dj-desc {
    font-size: 10.6px;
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

  function isValidImageUrl(u) {
    if (!u) return false;
    const s = u.trim();
    if (!s || s === "#" || s.startsWith("javascript:")) return false;
    if (/ai4\.png|default.*avatar|placeholder|question/i.test(s)) return false;
    try {
      const abs = new URL(s, document.baseURI).href;
      const base = document.baseURI.split(/[?#]/)[0];
      if (abs === base || abs === base + "/" || abs === window.location.href) return false;
    } catch (e) {}
    return true;
  }

  function extractAvatarFromDom(el) {
    const candidates = [];

    const bgNodes = [
      el.querySelector(".avatar"),
      el.querySelector("img.avatar"),
      ...Array.from(el.querySelectorAll("[style*='background-image'], [style*='background']"))
    ].filter(Boolean);

    for (const node of bgNodes) {
      const bg = (node.style && node.style.backgroundImage) || getComputedStyle(node).backgroundImage;
      if (bg && bg !== "none") {
        const matches = [...bg.matchAll(/url\((["']?)(.*?)\1\)/g)];
        for (const m of matches) {
          const u = (m[2] || "").trim();
          if (isValidImageUrl(u)) candidates.push(u);
        }
      }
    }

    const imgs = Array.from(el.querySelectorAll("img"));
    for (const img of imgs) {
      const dataSrc = (img.getAttribute("data-src") || "").trim();
      const attrSrc = (img.getAttribute("src") || "").trim();
      const currentSrc = (img.currentSrc || "").trim();
      for (const u of [dataSrc, attrSrc, currentSrc]) {
        if (isValidImageUrl(u)) candidates.push(u);
      }
    }

    const real = candidates.find(u => !u.startsWith("data:image/svg+xml"));
    return real || "";
  }

  function cleanChatName(rawName) {
    return (rawName || "")
      .replace(/\s*-\s*\d{4}[-/]\d{1,2}[-/]\d{1,2}.*$/, "")
      .split(/\s+-\s+/)[0]
      .replace(/\s*@.*$/, "")
      .trim();
  }

  function getAvatarUrlsFromContext(rawName) {
    try {
      const ctx = (window.SillyTavern && window.SillyTavern.getContext && window.SillyTavern.getContext()) || null;
      if (!ctx) return [];

      const cleanName = cleanChatName(rawName);
      if (!cleanName) return [];

      const urls = [];
      const pushUrls = (file) => {
        if (!file) return;
        if (/^https?:\/\//i.test(file) || file.startsWith("/")) {
          urls.push(file);
          return;
        }
        const enc = encodeURIComponent(file);
        urls.push(new URL(`thumbnail?type=avatar&file=${enc}`, document.baseURI).href);
        urls.push(new URL(`characters/${enc}`, document.baseURI).href);
        urls.push(new URL(`User%20Avatars/${enc}`, document.baseURI).href);
        urls.push(new URL(`User Avatars/${enc}`, document.baseURI).href);
      };

      const chars = ctx.characters || [];
      let hit = chars.find(c => c && c.name === cleanName);
      if (!hit) hit = chars.find(c => c && cleanName.startsWith(c.name));
      if (!hit) hit = chars.find(c => c && (c.name || "").includes(cleanName));
      if (!hit) hit = chars.find(c => c && cleanName.includes(c.name));

      if (hit) {
        if (hit.avatar_url) pushUrls(hit.avatar_url);
        if (hit.avatar) pushUrls(hit.avatar);
      }

      const groups = ctx.groups || [];
      const g = groups.find(x => x && (x.name === cleanName || cleanName.includes(x.name)));
      if (g) {
        if (g.avatar_url) pushUrls(g.avatar_url);
        if (g.avatar) pushUrls(g.avatar);
      }

      return [...new Set(urls)];
    } catch (e) {
      return [];
    }
  }

  function extractBestAvatarUrls(el, rawName) {
    const urls = [];
    const domAv = extractAvatarFromDom(el);
    if (domAv) urls.push(domAv);

    const ctxUrls = getAvatarUrlsFromContext(rawName);
    for (const u of ctxUrls) {
      if (u && !urls.includes(u)) urls.push(u);
    }
    return urls;
  }

  function setFallbackLetter(frame, altName) {
    if (frame.querySelector(".dj-avatar-fallback")) return;
    const fallback = document.createElement("span");
    fallback.className = "dj-avatar-fallback";
    fallback.textContent = cleanChatName(altName || "喵").slice(0, 1) || "喵";
    frame.appendChild(fallback);
  }

  function setCardAvatar(frame, candidateUrls, altName) {
    if (!frame) return;
    const urls = (Array.isArray(candidateUrls) ? candidateUrls : [candidateUrls]).filter(Boolean);

    const existingImg = frame.querySelector("img.dj-avatar-img");
    if (existingImg && existingImg.complete && existingImg.naturalWidth > 0) return;

    if (frame.dataset.djLoading === "1") return;

    if (!urls.length) {
      setFallbackLetter(frame, altName);
      return;
    }

    frame.dataset.djLoading = "1";
    if (existingImg) existingImg.remove();
    const fb = frame.querySelector(".dj-avatar-fallback");
    if (fb) fb.remove();

    const img = document.createElement("img");
    img.className = "dj-avatar-img";
    img.alt = altName || "";
    img.loading = "eager";

    let idx = 0;
    img.onload = () => {
      frame.dataset.djLoading = "0";
    };
    img.onerror = () => {
      idx++;
      if (idx < urls.length) {
        img.src = urls[idx];
      } else {
        frame.dataset.djLoading = "0";
        img.remove();
        setFallbackLetter(frame, altName);
      }
    };

    img.src = urls[0];
    frame.appendChild(img);
  }

  function extractItemData(el) {
    const textContent = (el.textContent || "").replace(/\s+/g, " ").trim();
    const dateMatch = textContent.match(/\b\d{1,2}\/\d{1,2}\/\d{4}\b/);
    const date = dateMatch ? dateMatch[0] : "";

    let name = "";
    const nameNode = el.querySelector(
      ".chatName, .characterName, .name_text, .chat_name, .chat_file_name, strong, b, h3, h4"
    );
    if (nameNode) {
      name = (nameNode.getAttribute("title") || nameNode.textContent || "").trim();
    }
    if (!name) {
      name = textContent.replace(date, "").slice(0, 24).trim();
    }

    const avatarUrls = extractBestAvatarUrls(el, name);

    let desc = "";
    const descNode = el.querySelector(
      ".chatMessage, .lastMessage, .preview, .mes_text, .chat_preview, p"
    );
    if (descNode && descNode.textContent.trim()) {
      desc = descNode.textContent.trim();
    } else {
      desc = textContent
        .replace(name, "")
        .replace(date, "")
        .replace(/💬\s*\d+/g, "")
        .replace(/\b\d+(?:\.\d+)?\s*KB\b/gi, "")
        .replace(/\|/g, "")
        .trim() || "点击打开这段聊天";
    }

    const tags = [];
    const msgMatch = textContent.match(/💬\s*(\d+)/) || textContent.match(/(\d+)\s*(?:条|消息)/);
    if (msgMatch) tags.push(`💬 ${msgMatch[1]}`);
    const kbMatch = textContent.match(/(\d+(?:\.\d+)?\s*KB)/i);
    if (kbMatch) tags.push(kbMatch[1].replace(/\s+/g, " "));

    const rawButtons = Array.from(
      el.querySelectorAll("button, .menu_button, [role='button']")
    ).filter(btn => btn.innerHTML.trim() !== "");

    return { el, avatarUrls, name, date, desc, tags, rawButtons };
  }

  function buildCard(item, onOpen, onForwardAction) {
    const card = document.createElement("div");
    card.className = "dj-card";
    card.setAttribute("data-devil-state", "hidden");

    const tape = document.createElement("div");
    tape.className = "dj-tape";
    card.appendChild(tape);

    const frame = document.createElement("div");
    frame.className = "dj-photo-frame";
    setCardAvatar(frame, item.avatarUrls, item.name);
    card.appendChild(frame);

    const info = document.createElement("div");
    info.className = "dj-info";

    const topLine = document.createElement("div");
    topLine.className = "dj-top-line";

    const nameEl = document.createElement("span");
    nameEl.className = "dj-name";
    nameEl.textContent = item.name;
    topLine.appendChild(nameEl);

    const dateEl = document.createElement("span");
    dateEl.className = "dj-date";
    dateEl.textContent = item.date || "";
    topLine.appendChild(dateEl);
    info.appendChild(topLine);

    const descEl = document.createElement("div");
    descEl.className = "dj-desc";
    descEl.textContent = item.desc;
    info.appendChild(descEl);

    const bottomLine = document.createElement("div");
    bottomLine.className = "dj-bottom-line";

    const tagWrap = document.createElement("div");
    tagWrap.className = "dj-tag-wrap";
    const finalTags = item.tags.length ? item.tags : ["最近聊天"];
    finalTags.slice(0, 2).forEach(tagText => {
      const tag = document.createElement("span");
      tag.className = "dj-tag";
      tag.textContent = tagText;
      tagWrap.appendChild(tag);
    });
    bottomLine.appendChild(tagWrap);

    const controls = document.createElement("div");
    controls.className = "dj-controls";

    const prevBtn = document.createElement("button");
    prevBtn.type = "button";
    prevBtn.className = "dj-btn dj-btn-prev";
    prevBtn.innerHTML = "&lt;";
    prevBtn.title = "上一张";
    controls.appendChild(prevBtn);

    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "dj-btn dj-btn-next";
    nextBtn.innerHTML = "&gt;";
    nextBtn.title = "下一张";
    controls.appendChild(nextBtn);

    bottomLine.appendChild(controls);
    info.appendChild(bottomLine);
    card.appendChild(info);

    const origActions = document.createElement("div");
    origActions.className = "dj-orig-actions";
    item.rawButtons.slice(0, 3).forEach((origBtn) => {
      const clone = origBtn.cloneNode(true);
      clone.classList.add("dj-action-btn");
      clone.removeAttribute("id");
      clone.type = "button";
      clone.addEventListener("click", e => {
        e.stopPropagation();
        onForwardAction(origBtn);
      });
      origActions.appendChild(clone);
    });
    card.appendChild(origActions);

    card.addEventListener("click", e => {
      if (e.target.closest("button")) return;
      if (card.getAttribute("data-devil-state") !== "active") return;
      onOpen();
    });

    return card;
  }

  let isEnhancing = false;
  let timer = null;

  function enhanceRecentChats() {
    if (isEnhancing) return;
    injectStyle();

    const panel = document.querySelector("#chat .welcomePanel") || document.querySelector(".welcomePanel");
    if (!panel) return;

    const items = Array.from(panel.querySelectorAll(".recentChat"));
    if (!items.length) return;

    const structSig = items
      .map(el => (el.textContent || "").replace(/\s+/g, " ").trim())
      .join("||");

    const existingRoot = document.getElementById(ROOT_ID);

    // 结构没变时，只静默补头像，不重置当前翻到哪一页
    if (existingRoot && existingRoot.dataset.structSig === structSig && panel.contains(existingRoot)) {
      const cardNodes = Array.from(existingRoot.querySelectorAll(".dj-card"));
      items.forEach((el, idx) => {
        const card = cardNodes[idx];
        if (!card) return;
        const frame = card.querySelector(".dj-photo-frame");
        const name = card.querySelector(".dj-name")?.textContent || "";
        if (!frame) return;

        const img = frame.querySelector("img.dj-avatar-img");
        const ok = img && img.complete && img.naturalWidth > 0;
        const hasFallback = !!frame.querySelector(".dj-avatar-fallback");

        if (!ok && !hasFallback && frame.dataset.djLoading !== "1") {
          const urls = extractBestAvatarUrls(el, name);
          if (urls.length) setCardAvatar(frame, urls, name);
        } else if (ok && hasFallback) {
          const fb = frame.querySelector(".dj-avatar-fallback");
          if (fb) fb.remove();
        }
      });
      return;
    }

    isEnhancing = true;

    try {
      const prevActiveIndex = existingRoot?._djCurrentIndex || 0;
      const dataList = items.map(extractItemData);

      if (existingRoot) existingRoot.remove();
      items.forEach(el => el.classList.add(HIDDEN_CLASS));

      const root = document.createElement("div");
      root.id = ROOT_ID;
      root.dataset.structSig = structSig;

      const stackWrap = document.createElement("div");
      stackWrap.className = "dj-stack-wrap";
      root.appendChild(stackWrap);

      const total = dataList.length;
      let currentIndex = Math.min(prevActiveIndex, total - 1);
      root._djCurrentIndex = currentIndex;
      let animating = false;

      const cards = dataList.map((item, idx) => {
        const card = buildCard(
          item,
          () => { item.el.click(); },
          (origBtn) => { origBtn.click(); }
        );

        if (idx === 0) card.setAttribute("data-devil-state", "active");
        else if (idx === 1) card.setAttribute("data-devil-state", "next-1");
        else if (idx === 2) card.setAttribute("data-devil-state", "next-2");
        else card.setAttribute("data-devil-state", "hidden");

        stackWrap.appendChild(card);
        return card;
      });

      if (total === 1) stackWrap.style.height = "136px";
      else if (total === 2) stackWrap.style.height = "154px";
      else stackWrap.style.height = "176px";

      function updateStack() {
        root._djCurrentIndex = currentIndex;
        cards.forEach((card, index) => {
          const offset = (index - currentIndex + total) % total;
          if (offset === 0) card.setAttribute("data-devil-state", "active");
          else if (offset === 1) card.setAttribute("data-devil-state", "next-1");
          else if (offset === 2) card.setAttribute("data-devil-state", "next-2");
          else card.setAttribute("data-devil-state", "hidden");
        });
      }

      updateStack();

      root.addEventListener("click", e => {
        if (animating || total <= 1) return;
        const next = e.target.closest(".dj-btn-next");
        const prev = e.target.closest(".dj-btn-prev");
        if (!next && !prev) return;

        e.stopPropagation();
        animating = true;
        currentIndex = next
          ? (currentIndex + 1) % total
          : (currentIndex - 1 + total) % total;
        updateStack();
        setTimeout(() => { animating = false; }, 460);
      });

      const firstItem = items[0];
      if (firstItem && firstItem.parentNode) {
        firstItem.parentNode.insertBefore(root, firstItem);
      } else {
        panel.appendChild(root);
      }
    } finally {
      setTimeout(() => { isEnhancing = false; }, 80);
    }
  }

  function scheduleEnhance() {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      timer = null;
      enhanceRecentChats();
    }, 150);
  }

  const observer = new MutationObserver((mutations) => {
    const root = document.getElementById(ROOT_ID);
    const onlyInsideRoot = root && mutations.every(m => root.contains(m.target));
    if (onlyInsideRoot) return;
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
