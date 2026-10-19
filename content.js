(() => {
  console.log('[AI to MD] Google AI 摘要外掛已啟動');

  const BUTTON_CLASS = 'google-ai-save-md-btn';

  // 1. 將 HTML 節點樹遞迴轉成乾淨的 Markdown
  function nodeToMarkdown(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      return node.textContent;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) {
      return '';
    }

    // 忽略我們自己插入的按鈕和操作按鈕列
    if (node.classList.contains(BUTTON_CLASS) || node.closest(`.${BUTTON_CLASS}`)) {
      return '';
    }
    if (node.tagName === 'BUTTON' || node.getAttribute('role') === 'button') {
      return '';
    }
    if (node.tagName === 'STYLE' || node.tagName === 'SCRIPT' || node.tagName === 'SVG') {
      return '';
    }

    let text = '';
    node.childNodes.forEach(child => {
      text += nodeToMarkdown(child);
    });

    const tag = node.tagName.toLowerCase();

    switch (tag) {
      case 'h1':
        return `\n\n# ${text.trim()}\n\n`;
      case 'h2':
        return `\n\n## ${text.trim()}\n\n`;
      case 'h3':
        return `\n\n### ${text.trim()}\n\n`;
      case 'h4':
      case 'h5':
      case 'h6':
        return `\n\n#### ${text.trim()}\n\n`;
      case 'strong':
      case 'b':
        return text.trim() ? ` **${text.trim()}** ` : '';
      case 'em':
      case 'i':
        return text.trim() ? ` *${text.trim()}* ` : '';
      case 'li': {
        const parent = node.parentElement;
        const isOrdered = parent && parent.tagName.toLowerCase() === 'ol';
        const prefix = isOrdered ? '1. ' : '- ';
        return `\n${prefix}${text.trim()}`;
      }
      case 'ul':
      case 'ol':
        return `\n${text}\n`;
      case 'p':
        return `\n\n${text.trim()}\n\n`;
      case 'a': {
        const href = node.getAttribute('href');
        const linkText = text.trim();
        if (linkText && href && !href.startsWith('javascript:')) {
          return `[${linkText}](${href})`;
        }
        return linkText;
      }
      default:
        return text;
    }
  }

  // 2. 觸發下載 .md 檔案
  function downloadMarkdown(filename, content) {
    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  // 3. 彈出提示通知
  function showToast(message) {
    const existing = document.querySelector('.save-md-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'save-md-toast';
    toast.innerHTML = `<span>💾</span><span>${message}</span>`;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      setTimeout(() => toast.remove(), 300);
    }, 2500);
  }

  // 4. 主流程：擷取並轉換
  function handleSave(aiContainer) {
    // 取得當前搜尋關鍵字
    const searchInput = document.querySelector('textarea[name="q"], input[name="q"]');
    const query = (searchInput ? searchInput.value : 'Google_AI_摘要').trim();

    // 轉換 Markdown
    let md = nodeToMarkdown(aiContainer);

    // 清理多餘換行
    md = md.replace(/\n{3,}/g, '\n\n').trim();

    const dateStr = new Date().toLocaleString();
    const fullMarkdown = `# ${query} - AI 摘要\n\n> 擷取自 Google 搜尋 AI 摘要\n> 建立時間：${dateStr}\n\n---\n\n${md}\n`;

    // 複製到剪貼簿
    navigator.clipboard.writeText(fullMarkdown).catch(() => {});

    // 下載檔案
    const safeFilename = `${query.replace(/[\\/:*?"<>|]/g, '_')}_AI摘要.md`;
    downloadMarkdown(safeFilename, fullMarkdown);

    showToast(`已儲存為 ${safeFilename} 並複製到剪貼簿！`);
  }

  // 5. 尋找 AI 摘要區塊並注入按鈕
  function injectButton() {
    // 如果已經注入過了，就不重複注入
    if (document.querySelector(`.${BUTTON_CLASS}`)) return;

    // 尋找包含「AI 摘要」或「AI Overview」的元素
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode(node) {
          const text = node.textContent.trim();
          if (text === 'AI 摘要' || text === 'AI Overview') {
            return NodeFilter.FILTER_ACCEPT;
          }
          return NodeFilter.FILTER_SKIP;
        }
      }
    );

    const titleNode = walker.nextNode();
    if (!titleNode) return;

    // 往上找外層容器（通常是整張 AI 摘要卡片）
    let container = titleNode.parentElement;
    for (let i = 0; i < 8; i++) {
      if (!container || !container.parentElement) break;
      // 當容器寬度足夠且包含多個子節點時，通常就是主卡片
      if (container.offsetHeight > 150) break;
      container = container.parentElement;
    }

    if (!container) return;

    // 尋找卡片下方的按鈕列（複製、分享、讚/倒讚）
    const buttons = container.querySelectorAll('button, div[role="button"]');
    let targetBar = null;

    for (const btn of buttons) {
      const label = btn.getAttribute('aria-label') || '';
      // 找到讚、倒讚、分享或複製按鈕的父容器
      if (label.includes('複製') || label.includes('Copy') || label.includes('讚') || label.includes('Like') || label.includes('分享') || label.includes('Share')) {
        targetBar = btn.parentElement;
        break;
      }
    }

    // 建立「儲存 MD」按鈕
    const saveBtn = document.createElement('button');
    saveBtn.className = `save-md-btn ${BUTTON_CLASS}`;
    saveBtn.type = 'button';
    saveBtn.innerHTML = `
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
        <polyline points="17 21 17 13 7 13 7 21"></polyline>
        <polyline points="7 3 7 8 15 8"></polyline>
      </svg>
      <span>儲存為 MD</span>
    `;

    saveBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      e.preventDefault();
      handleSave(container);
    });

    if (targetBar) {
      targetBar.appendChild(saveBtn);
      console.log('[AI to MD] 按鈕已成功注入到底部按鈕列！');
    } else {
      // 備案：若找不到按鈕列，直接插在容器底部
      container.appendChild(saveBtn);
      console.log('[AI to MD] 按鈕已注入到容器底部！');
    }
  }

  // 6. 監聽網頁動態變化（因為 Google AI 摘要常常是搜尋後 1~2 秒才動態渲染出來）
  const observer = new MutationObserver(() => {
    injectButton();
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true
  });

  // 初始也試著找一次
  injectButton();
})();
