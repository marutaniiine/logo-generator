import { useState } from 'react'
import type { Icon } from '../data/icons'
import { ICON_CATEGORIES } from '../data/icons'
import type { ShapeId } from '../data/presets'
import { SHAPE_PRESETS } from '../data/presets'
import styles from './Panel.module.css'

interface Props {
  icons: Icon[]
  selected: Icon | null
  iconSize: number
  strokeWidth: number
  shape: ShapeId
  onChange: (icon: Icon | null) => void
  onSizeChange: (v: number) => void
  onStrokeChange: (v: number) => void
  onShapeChange: (v: ShapeId) => void
}

export default function PanelIcon({
  icons, selected, iconSize, strokeWidth, shape,
  onChange, onSizeChange, onStrokeChange, onShapeChange,
}: Props) {
  const [category, setCategory] = useState<string>('すべて')
  const [search, setSearch] = useState('')

  const filtered = icons.filter(i => {
    if (search) return i.label.includes(search) || i.id.includes(search.toLowerCase())
    if (category !== 'すべて') return i.category === category
    return true
  })

  return (
    <div className={styles.panel}>
      <div className={styles.section}>
        <div className={styles.searchRow}>
          <input
            type="text"
            className={styles.searchInput}
            placeholder="🔍 アイコン検索"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <button
            className={`${styles.noneBtn} ${selected === null ? styles.selected : ''}`}
            onClick={() => onChange(null)}
          >
            なし
          </button>
        </div>
        <div className={styles.categoryTabs}>
          {['すべて', ...ICON_CATEGORIES].map(cat => (
            <button
              key={cat}
              className={`${styles.catTab} ${category === cat ? styles.active : ''}`}
              onClick={() => { setCategory(cat); setSearch('') }}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className={styles.iconGrid}>
          {filtered.map(icon => (
            <button
              key={icon.id}
              className={`${styles.iconBtn} ${selected?.id === icon.id ? styles.selected : ''}`}
              onClick={() => onChange(icon)}
              title={icon.label}
              aria-label={icon.label}
              aria-pressed={selected?.id === icon.id}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d={icon.path} />
              </svg>
            </button>
          ))}
        </div>
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>アイコン背景</h3>
        <div className={styles.shapeRow}>
          {SHAPE_PRESETS.map(s => (
            <button
              key={s.id}
              className={`${styles.shapeBtn} ${shape === s.id ? styles.selected : ''}`}
              onClick={() => onShapeChange(s.id)}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>アイコンサイズ: {iconSize}px</h3>
        <input type="range" min={20} max={60} value={iconSize} onChange={e => onSizeChange(+e.target.value)} className={styles.slider} />
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>線の太さ: {strokeWidth}</h3>
        <input type="range" min={1} max={3} step={0.5} value={strokeWidth} onChange={e => onStrokeChange(+e.target.value)} className={styles.slider} />
      </div>
    </div>
  )
}
