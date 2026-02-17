export interface ColorScheme {
  id: string
  label: string
  bg: string
  text: string
  icon: string
  accent: string
}

export interface LayoutPreset {
  id: string
  label: string
  iconPosition: 'left' | 'top' | 'right' | 'only' | 'none'
}

export interface FontPreset {
  id: string
  label: string
  family: string
  weight: number
  letterSpacing: string
}

export const COLOR_SCHEMES: ColorScheme[] = [
  { id: 'midnight', label: 'Midnight', bg: '#0f0c29', text: '#ffffff', icon: '#a78bfa', accent: '#7c3aed' },
  { id: 'ocean', label: 'Ocean', bg: '#0ea5e9', text: '#ffffff', icon: '#ffffff', accent: '#0284c7' },
  { id: 'forest', label: 'Forest', bg: '#166534', text: '#ffffff', icon: '#86efac', accent: '#15803d' },
  { id: 'sunset', label: 'Sunset', bg: '#f97316', text: '#ffffff', icon: '#ffffff', accent: '#ea580c' },
  { id: 'rose', label: 'Rose', bg: '#f43f5e', text: '#ffffff', icon: '#ffffff', accent: '#e11d48' },
  { id: 'slate', label: 'Slate', bg: '#1e293b', text: '#f1f5f9', icon: '#38bdf8', accent: '#0ea5e9' },
  { id: 'cream', label: 'Cream', bg: '#fef3c7', text: '#78350f', icon: '#d97706', accent: '#b45309' },
  { id: 'dark', label: 'Dark', bg: '#09090b', text: '#fafafa', icon: '#a1a1aa', accent: '#52525b' },
  { id: 'purple', label: 'Purple', bg: '#4c1d95', text: '#f5f3ff', icon: '#c4b5fd', accent: '#7c3aed' },
  { id: 'teal', label: 'Teal', bg: '#134e4a', text: '#f0fdfa', icon: '#5eead4', accent: '#0d9488' },
  { id: 'red', label: 'Red', bg: '#7f1d1d', text: '#fef2f2', icon: '#fca5a5', accent: '#dc2626' },
  { id: 'white', label: 'White', bg: '#ffffff', text: '#111827', icon: '#374151', accent: '#6b7280' },
  { id: 'gradient-violet', label: 'Violet Grad', bg: 'linear-gradient(135deg,#667eea,#764ba2)', text: '#ffffff', icon: '#ffffff', accent: '#c4b5fd' },
  { id: 'gradient-sunset', label: 'Sunset Grad', bg: 'linear-gradient(135deg,#f093fb,#f5576c)', text: '#ffffff', icon: '#ffffff', accent: '#fda4af' },
  { id: 'gradient-ocean', label: 'Ocean Grad', bg: 'linear-gradient(135deg,#4facfe,#00f2fe)', text: '#ffffff', icon: '#ffffff', accent: '#e0f2fe' },
  { id: 'gradient-forest', label: 'Forest Grad', bg: 'linear-gradient(135deg,#43e97b,#38f9d7)', text: '#1a2e1a', icon: '#064e3b', accent: '#065f46' },
  { id: 'gradient-fire', label: 'Fire Grad', bg: 'linear-gradient(135deg,#f7971e,#ffd200)', text: '#431407', icon: '#7c2d12', accent: '#92400e' },
  { id: 'gradient-night', label: 'Night Grad', bg: 'linear-gradient(135deg,#0f2027,#203a43,#2c5364)', text: '#e0f2fe', icon: '#7dd3fc', accent: '#38bdf8' },
  { id: 'gradient-candy', label: 'Candy Grad', bg: 'linear-gradient(135deg,#a18cd1,#fbc2eb)', text: '#3b0764', icon: '#4c1d95', accent: '#6d28d9' },
  { id: 'gradient-gold', label: 'Gold Grad', bg: 'linear-gradient(135deg,#f6d365,#fda085)', text: '#431407', icon: '#78350f', accent: '#92400e' },
]

export const LAYOUT_PRESETS: LayoutPreset[] = [
  { id: 'icon-left', label: 'アイコン左', iconPosition: 'left' },
  { id: 'icon-top', label: 'アイコン上', iconPosition: 'top' },
  { id: 'icon-right', label: 'アイコン右', iconPosition: 'right' },
  { id: 'icon-only', label: 'アイコンのみ', iconPosition: 'only' },
  { id: 'text-only', label: 'テキストのみ', iconPosition: 'none' },
]

export const FONT_PRESETS: FontPreset[] = [
  { id: 'bold', label: 'Bold', family: 'system-ui, sans-serif', weight: 900, letterSpacing: '0em' },
  { id: 'wide', label: 'Wide', family: 'system-ui, sans-serif', weight: 800, letterSpacing: '0.15em' },
  { id: 'mono', label: 'Mono', family: "'Courier New', monospace", weight: 700, letterSpacing: '0.05em' },
  { id: 'light', label: 'Light', family: 'system-ui, sans-serif', weight: 300, letterSpacing: '0.2em' },
  { id: 'serif', label: 'Serif', family: 'Georgia, serif', weight: 700, letterSpacing: '0.02em' },
  { id: 'impact', label: 'Impact', family: "'Impact', 'Arial Narrow', sans-serif", weight: 900, letterSpacing: '0.02em' },
]

export const SHAPE_PRESETS = [
  { id: 'none', label: 'なし' },
  { id: 'circle', label: '円' },
  { id: 'rounded', label: '角丸' },
  { id: 'square', label: '四角' },
  { id: 'hexagon', label: '六角形' },
  { id: 'diamond', label: 'ダイヤ' },
] as const

export type ShapeId = typeof SHAPE_PRESETS[number]['id']
