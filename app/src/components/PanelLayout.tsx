import type { LayoutPreset } from '../data/presets'
import styles from './Panel.module.css'

interface Props {
  layouts: LayoutPreset[]
  selected: LayoutPreset
  padding: number
  onChange: (l: LayoutPreset) => void
  onPaddingChange: (v: number) => void
}

const LAYOUT_ICONS: Record<string, string> = {
  'icon-left': '◀ Aa',
  'icon-top': '▲\nAa',
  'icon-right': 'Aa ▶',
  'icon-only': '◉',
  'text-only': 'Aa',
}

export default function PanelLayout({ layouts, selected, padding, onChange, onPaddingChange }: Props) {
  return (
    <div className={styles.panel}>
      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>レイアウト</h3>
        <div className={styles.layoutGrid}>
          {layouts.map(l => (
            <button
              key={l.id}
              className={`${styles.layoutBtn} ${selected.id === l.id ? styles.selected : ''}`}
              onClick={() => onChange(l)}
              aria-pressed={selected.id === l.id}
            >
              <span className={styles.layoutPreview}>{LAYOUT_ICONS[l.id]}</span>
              <span className={styles.layoutLabel}>{l.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>余白: {padding}px</h3>
        <input
          type="range"
          min={8}
          max={40}
          value={padding}
          onChange={e => onPaddingChange(+e.target.value)}
          className={styles.slider}
        />
      </div>
    </div>
  )
}
