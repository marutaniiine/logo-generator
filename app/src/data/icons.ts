export interface Icon {
  id: string
  label: string
  category: string
  path: string // SVG path data
}

export const ICONS: Icon[] = [
  // Tech
  { id: 'code', label: 'コード', category: 'テック', path: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4' },
  { id: 'cpu', label: 'CPU', category: 'テック', path: 'M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18' },
  { id: 'globe', label: '地球', category: 'テック', path: 'M12 2a10 10 0 100 20A10 10 0 0012 2zM2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z' },
  { id: 'zap', label: '稲妻', category: 'テック', path: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z' },
  { id: 'shield', label: 'シールド', category: 'テック', path: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z' },
  { id: 'lock', label: 'ロック', category: 'テック', path: 'M19 11H5a2 2 0 00-2 2v7a2 2 0 002 2h14a2 2 0 002-2v-7a2 2 0 00-2-2zM7 11V7a5 5 0 0110 0v4' },
  { id: 'wifi', label: 'WiFi', category: 'テック', path: 'M5 12.55a11 11 0 0114.08 0M1.42 9a16 16 0 0121.16 0M8.53 16.11a6 6 0 016.95 0M12 20h.01' },
  { id: 'terminal', label: 'ターミナル', category: 'テック', path: 'M4 17l6-6-6-6m8 14h8' },
  { id: 'database', label: 'DB', category: 'テック', path: 'M12 2C6.48 2 2 4.24 2 7v10c0 2.76 4.48 5 10 5s10-2.24 10-5V7c0-2.76-4.48-5-10-5zM2 12c0 2.76 4.48 5 10 5s10-2.24 10-5M2 7c0 2.76 4.48 5 10 5s10-2.24 10-5' },
  { id: 'cloud', label: 'クラウド', category: 'テック', path: 'M18 10h-1.26A8 8 0 109 20h9a5 5 0 000-10z' },
  // Nature
  { id: 'leaf', label: '葉', category: '自然', path: 'M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 008 20C19 20 22 3 22 3c-1 2-8 2-5 5-6 1-8 5-8 8 2-4 5-6 8-7z' },
  { id: 'sun', label: '太陽', category: '自然', path: 'M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42M12 17a5 5 0 100-10 5 5 0 000 10z' },
  { id: 'moon', label: '月', category: '自然', path: 'M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z' },
  { id: 'wave', label: '波', category: '自然', path: 'M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1' },
  { id: 'mountain', label: '山', category: '自然', path: 'M3 21l7-14 4 8 2-4 5 10H3z' },
  { id: 'flame', label: '炎', category: '自然', path: 'M8.5 14.5A2.5 2.5 0 0011 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 01-7 7 7 7 0 01-3.5-13.5c.7-.7 1.5-1.5 2-2.5.5 2.5 2 4.5 2 4.5z' },
  { id: 'snowflake', label: '雪', category: '自然', path: 'M2 12h20M12 2v20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07' },
  // Business
  { id: 'briefcase', label: 'ブリーフケース', category: 'ビジネス', path: 'M20 7H4a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2zM16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2' },
  { id: 'chart', label: 'グラフ', category: 'ビジネス', path: 'M18 20V10M12 20V4M6 20v-6' },
  { id: 'target', label: 'ターゲット', category: 'ビジネス', path: 'M12 22a10 10 0 100-20 10 10 0 000 20zM12 18a6 6 0 100-12 6 6 0 000 12zM12 14a2 2 0 100-4 2 2 0 000 4z' },
  { id: 'rocket', label: 'ロケット', category: 'ビジネス', path: 'M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 00-2.91-.09zM12 15l-3-3a22 22 0 012-3.95A12.88 12.88 0 0122 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 01-4 2z M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5' },
  { id: 'award', label: '賞', category: 'ビジネス', path: 'M12 15a7 7 0 100-14 7 7 0 000 14zM8.21 13.89L7 23l5-3 5 3-1.21-9.12' },
  { id: 'star', label: '星', category: 'ビジネス', path: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z' },
  { id: 'crown', label: '王冠', category: 'ビジネス', path: 'M2 20h20M5 20l-1-8 5 3 3-7 3 7 5-3-1 8' },
  // Creative
  { id: 'pen', label: 'ペン', category: 'クリエイティブ', path: 'M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z' },
  { id: 'brush', label: 'ブラシ', category: 'クリエイティブ', path: 'M9.06 11.9l8.07-8.06a2.85 2.85 0 014.03 4.03l-8.06 8.08M7.07 14.94C3.79 17.76 1 19.58 1 19.58c-.55-1.49-.55-2.57 0-3.81.6-1.29 2.55-2.54 3.06-3.06L7 9.41l2.83 2.83-2.76 2.7z' },
  { id: 'camera', label: 'カメラ', category: 'クリエイティブ', path: 'M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2zM12 17a4 4 0 100-8 4 4 0 000 8z' },
  { id: 'music', label: '音符', category: 'クリエイティブ', path: 'M9 18V5l12-2v13M9 18c0 1.1-.9 2-2 2s-2-.9-2-2 .9-2 2-2 2 .9 2 2zM21 16c0 1.1-.9 2-2 2s-2-.9-2-2 .9-2 2-2 2 .9 2 2z' },
  { id: 'film', label: 'フィルム', category: 'クリエイティブ', path: 'M19.82 2H4.18A2.18 2.18 0 002 4.18v15.64A2.18 2.18 0 004.18 22h15.64A2.18 2.18 0 0022 19.82V4.18A2.18 2.18 0 0019.82 2zM7 2v20M17 2v20M2 12h20M2 7h5M2 17h5M17 17h5M17 7h5' },
  { id: 'diamond', label: 'ダイヤ', category: 'クリエイティブ', path: 'M6 3h12l4 6-10 13L2 9l4-6zM2 9h20M12 22V9M4.5 6l2.5 3M19.5 6L17 9' },
  // People
  { id: 'user', label: 'ユーザー', category: 'ピープル', path: 'M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z' },
  { id: 'users', label: 'チーム', category: 'ピープル', path: 'M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75' },
  { id: 'heart', label: 'ハート', category: 'ピープル', path: 'M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z' },
  { id: 'smile', label: 'スマイル', category: 'ピープル', path: 'M12 22a10 10 0 100-20 10 10 0 000 20zM8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01' },
  // Abstract
  { id: 'hexagon', label: '六角形', category: '抽象', path: 'M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z' },
  { id: 'triangle', label: '三角形', category: '抽象', path: 'M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z' },
  { id: 'circle', label: '円', category: '抽象', path: 'M12 22a10 10 0 100-20 10 10 0 000 20z' },
  { id: 'layers', label: 'レイヤー', category: '抽象', path: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5' },
  { id: 'infinity', label: '無限', category: '抽象', path: 'M12 12c-2-2.5-4-4-6-4a4 4 0 000 8c2 0 4-1.5 6-4zm0 0c2 2.5 4 4 6 4a4 4 0 000-8c-2 0-4 1.5-6 4z' },
  { id: 'activity', label: '波形', category: '抽象', path: 'M22 12h-4l-3 9L9 3l-3 9H2' },
]

export const ICON_CATEGORIES = [...new Set(ICONS.map(i => i.category))]
