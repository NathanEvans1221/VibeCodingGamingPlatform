// scripts/fetch-icons.js
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { parse } from 'node-html-parser';

const DEFAULT_DATA_PATH = path.resolve('src/data/games.json');
const DEFAULT_DOWNLOAD_DIR = path.resolve('public/icons');
const DEFAULT_MARKDOWN_PATH = path.resolve('src/data/icon-list.md');
const LIST_URL = 'https://www.xin-stars.com/GameIntro/GAME_List/';
const USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36';

export function parseCliArgs(argv) {
  const options = {
    download: false,
    downloadDir: DEFAULT_DOWNLOAD_DIR,
    useLocal: false,
    markdown: false,
    markdownPath: DEFAULT_MARKDOWN_PATH,
    offline: false,
    help: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') {
      options.help = true;
    } else if (arg === '--download') {
      options.download = true;
      const next = argv[i + 1];
      if (next && !next.startsWith('-')) {
        options.downloadDir = path.resolve(next);
        i++;
      }
    } else if (arg === '--use-local') {
      options.useLocal = true;
    } else if (arg === '--markdown') {
      options.markdown = true;
      const next = argv[i + 1];
      if (next && !next.startsWith('-')) {
        options.markdownPath = path.resolve(next);
        i++;
      }
    } else if (arg === '--offline') {
      options.offline = true;
    }
  }

  return options;
}

export function getIconExtension(urlString) {
  try {
    const ext = path.extname(new URL(urlString).pathname).toLowerCase();
    if (/^\.(png|jpe?g|webp|gif|svg)$/.test(ext)) {
      return ext;
    }
  } catch {
    // Fallback below
  }
  return '.png';
}

export function buildMarkdownTable(rows) {
  const lines = [
    '# 遊戲 ICON 對應清單',
    '',
    '| ID | 遊戲名稱 | 分類 | 原始 ICON URL | 本地檔案 |',
    '| --- | --- | --- | --- | --- |',
  ];

  for (const row of rows) {
    const safeName = String(row.name).replace(/\|/g, '\\|');
    const safeUrl = row.sourceUrl ? `[連結](${row.sourceUrl})` : '-';
    const safeLocal = row.localPath ? `\`${row.localPath}\`` : '-';
    lines.push(`| ${row.id} | ${safeName} | ${row.category} | ${safeUrl} | ${safeLocal} |`);
  }

  return `${lines.join('\n')}\n`;
}

function printUsage() {
  console.log(`Usage: node scripts/fetch-icons.js [options]

Options:
  --download [dir]     下載圖示至本地目錄（預設：public/icons）
  --use-local          搭配 --download 使用，將 games.json 的 icon 更新為本地路徑
  --markdown [file]    輸出遊戲 ICON Markdown 對應表（預設：src/data/icon-list.md）
  --offline            略過遠端列表抓取，直接使用現有 games.json 執行下載或輸出表格
  -h, --help           顯示說明`);
}

async function fetchIconsFromList() {
  const res = await fetch(LIST_URL, {
    headers: { 'User-Agent': USER_AGENT },
    signal: AbortSignal.timeout(15000),
  });

  if (!res.ok) {
    throw new Error(`List page returned HTTP ${res.status}`);
  }

  const html = await res.text();
  const root = parse(html);
  const cards = root.querySelectorAll('a.js-item.game-card');
  const map = new Map();
  cards.forEach((card) => {
    const img = card.querySelector('img');
    const nameSpan = card.querySelector('span');
    if (img && nameSpan) {
      const name = nameSpan.textContent.trim();
      const iconUrl = img.getAttribute('src');
      if (name && iconUrl) map.set(name, new URL(iconUrl, LIST_URL).href);
    }
  });

  if (map.size === 0) {
    throw new Error('No game icons found on the list page');
  }

  return map;
}

async function downloadIconFile(game, sourceUrl, downloadDir) {
  if (!/^https?:\/\//i.test(sourceUrl)) {
    return null;
  }

  const res = await fetch(sourceUrl, {
    headers: { 'User-Agent': USER_AGENT },
    signal: AbortSignal.timeout(15000),
  });

  if (!res.ok) {
    throw new Error(`HTTP ${res.status} downloading ${sourceUrl}`);
  }

  const ext = getIconExtension(sourceUrl);
  const fileName = `game-${game.id}${ext}`;
  const targetPath = path.join(downloadDir, fileName);
  const buffer = Buffer.from(await res.arrayBuffer());
  fs.mkdirSync(downloadDir, { recursive: true });
  fs.writeFileSync(targetPath, buffer);

  return `/icons/${fileName}`;
}

async function main() {
  const options = parseCliArgs(process.argv.slice(2));
  if (options.help) {
    printUsage();
    return;
  }

  const games = JSON.parse(fs.readFileSync(DEFAULT_DATA_PATH, 'utf-8'));
  const reportRows = [];
  let updatedJson = false;

  if (!options.offline) {
    console.log('🔎 Fetching icons from list page for', games.length, 'games...');
    const iconsMap = await fetchIconsFromList();
    let matched = 0;
    for (const game of games) {
      const newIcon = iconsMap.get(game.name);
      if (newIcon) {
        game.icon = newIcon;
        matched++;
        console.log(`✅ ${game.name} -> ${newIcon}`);
      } else {
        console.log(`⚠️ ${game.name} -> keep existing (${game.icon})`);
      }
    }

    if (matched === 0) {
      throw new Error('No local games matched the fetched icons; data file was not changed');
    }
    updatedJson = true;
    console.log(`🎉 Matched ${matched} of ${games.length} game icons`);
  }

  for (const game of games) {
    const sourceUrl = game.icon;
    let localPath = null;

    if (options.download) {
      try {
        localPath = await downloadIconFile(game, sourceUrl, options.downloadDir);
        if (localPath) {
          console.log(`💾 Downloaded ${game.name} -> ${localPath}`);
          if (options.useLocal) {
            game.icon = localPath;
            updatedJson = true;
          }
        }
      } catch (error) {
        console.warn(`⚠️ Failed to download ${game.name}: ${error.message}`);
      }
    }

    reportRows.push({
      id: game.id,
      name: game.name,
      category: game.category,
      sourceUrl,
      localPath,
    });
  }

  if (updatedJson) {
    fs.writeFileSync(DEFAULT_DATA_PATH, `${JSON.stringify(games, null, 2)}\n`, 'utf-8');
    console.log('📝 Updated src/data/games.json');
  }

  if (options.markdown) {
    fs.mkdirSync(path.dirname(options.markdownPath), { recursive: true });
    fs.writeFileSync(options.markdownPath, buildMarkdownTable(reportRows), 'utf-8');
    console.log(`📄 Wrote Markdown table to ${options.markdownPath}`);
  }
}

const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectRun) {
  main().catch((error) => {
    console.error('❌ Failed to update game icons:', error.message);
    process.exitCode = 1;
  });
}
