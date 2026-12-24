const STORAGE_KEY = 'text-counter-tabs-v1';
let tabs = [];
let activeTabId = null;
let storageWritable = true;
let storageWarningShown = false;
let lastSaved = null;

export function htmlTextTabs() {
  return `
    <div id="text-tabs-container">
      <div id="text-tabs" role="tablist" aria-label="テキストのタブ"></div>
      <button id="add-text-tab" type="button" title="タブを追加" aria-label="タブを追加">+</button>
    </div>
  `;
}

function createTab(text = '') {
  let number = 1;
  while (tabs.some(tab => tab.name === `タブ ${number}`)) number++;
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    name: `タブ ${number}`,
    text,
  };
}

function warnStorage() {
  if (storageWarningShown) return;
  storageWarningShown = true;
  window.alert('タブの保存データを読み書きできないか、別の画面で変更されました。この画面の本文をファイルに保存してから再読み込みしてください。');
}

function persistTabs() {
  if (!storageWritable) return;
  try {
    if (localStorage.getItem(STORAGE_KEY) !== lastSaved) {
      storageWritable = false;
      warnStorage();
      return;
    }
    const saved = JSON.stringify({ tabs, activeTabId });
    localStorage.setItem(STORAGE_KEY, saved);
    lastSaved = saved;
  } catch (error) {
    warnStorage();
  }
}

function loadTabs() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved !== null) {
      const data = JSON.parse(saved);
      if (!Array.isArray(data.tabs) || data.tabs.length === 0 ||
          !data.tabs.every(tab => tab && typeof tab.id === 'string' &&
            typeof tab.name === 'string' && typeof tab.text === 'string') ||
          new Set(data.tabs.map(tab => tab.id)).size !== data.tabs.length ||
          !data.tabs.some(tab => tab.id === data.activeTabId)) {
        throw new Error('Invalid tab data');
      }
      tabs = data.tabs;
      activeTabId = data.activeTabId;
      lastSaved = saved;
      return;
    }
    tabs = [createTab(localStorage.getItem('text') ?? '')];
    activeTabId = tabs[0].id;
    persistTabs();
  } catch (error) {
    storageWritable = false;
    warnStorage();
    let legacyText = '';
    try {
      legacyText = localStorage.getItem('text') ?? '';
    } catch (ignored) {
    }
    tabs = [createTab(legacyText)];
    activeTabId = tabs[0].id;
  }
}

function activeTab() {
  return tabs.find(tab => tab.id === activeTabId);
}

function renderTabs(editorElement, onChangeEditorValueListener) {
  const tabList = document.querySelector('#text-tabs');
  tabList.replaceChildren();

  tabs.forEach(tab => {
    const item = document.createElement('div');
    item.className = 'text-tab';
    const select = document.createElement('button');
    select.type = 'button';
    select.className = 'text-tab-select';
    select.setAttribute('role', 'tab');
    select.setAttribute('aria-selected', String(tab.id === activeTabId));
    select.textContent = tab.name;
    select.addEventListener('click', () => {
      if (tab.id === activeTabId) return;
      activeTabId = tab.id;
      persistTabs();
      onChangeEditorValueListener(tab.text);
      renderTabs(editorElement, onChangeEditorValueListener);
    });
    item.append(select);

    const rename = document.createElement('button');
    rename.type = 'button';
    rename.className = 'text-tab-action';
    rename.textContent = '✎';
    rename.title = `${tab.name}の名前を変更`;
    rename.setAttribute('aria-label', rename.title);
    rename.addEventListener('click', () => {
      const name = window.prompt('タブの名前', tab.name);
      if (name === null || !name.trim()) return;
      tab.name = name.trim();
      persistTabs();
      renderTabs(editorElement, onChangeEditorValueListener);
    });
    item.append(rename);

    if (tabs.length > 1) {
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'text-tab-action';
      remove.textContent = '×';
      remove.title = `${tab.name}を削除`;
      remove.setAttribute('aria-label', remove.title);
      remove.addEventListener('click', () => {
        if (!window.confirm(`「${tab.name}」を削除しますか？\nこのタブの本文も削除されます。`)) return;
        const index = tabs.indexOf(tab);
        tabs.splice(index, 1);
        if (tab.id === activeTabId) {
          activeTabId = tabs[Math.min(index, tabs.length - 1)].id;
          onChangeEditorValueListener(activeTab().text);
        }
        persistTabs();
        renderTabs(editorElement, onChangeEditorValueListener);
      });
      item.append(remove);
    }
    tabList.append(item);
  });
}

export function setupTextManager(editorElement, onChangeEditorValueListener) {
  if (!editorElement) return;
  loadTabs();
  onChangeEditorValueListener(activeTab().text);
  editorElement.addEventListener('input', () => updateTextManager(editorElement));
  document.querySelector('#add-text-tab').addEventListener('click', () => {
    const tab = createTab();
    tabs.push(tab);
    activeTabId = tab.id;
    persistTabs();
    onChangeEditorValueListener(tab.text);
    renderTabs(editorElement, onChangeEditorValueListener);
    editorElement.focus();
  });
  renderTabs(editorElement, onChangeEditorValueListener);
}

export function updateTextManager(editorElement) {
  if (!editorElement || !activeTab()) return;
  activeTab().text = editorElement.value;
  persistTabs();
}
