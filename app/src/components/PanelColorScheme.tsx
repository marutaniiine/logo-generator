import type { ColorScheme } from '../data/presets'
import styles from './Panel.module.css'

interface Props {
  schemes: ColorScheme[]
  selected: ColorScheme
  onChange: (s: ColorScheme) => void
}

export default function PanelColorScheme({ schemes, selected, onChange }: Props) {
  const gradients = schemes.filter(s => s.bg.startsWith('linear-gradient'))
  const solids = schemes.filter(s => !s.bg.startsWith('linear-gradient'))

  const renderChip = (s: ColorScheme) => (
    <button
      key={s.id}
      className={`${styles.colorChip} ${selected.id === s.id ? styles.selectedChip : ''}`}
      style={{
        background: s.bg,
        border: selected.id === s.id ? `3px solid ${s.text}` : '3px solid transparent',
      }}
      onClick={() => onChange(s)}
      title={s.label}
      aria-label={s.label}
      aria-pressed={selected.id === s.id}
    />
  )

  return (
    <div className={styles.panel}>
      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>ソリッドカラー</h3>
        <div className={styles.colorGrid}>
          {solids.map(renderChip)}
        </div>
      </div>
      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>グラデーション</h3>
        <div className={styles.colorGrid}>
          {gradients.map(renderChip)}
        </div>
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>選択中: {selected.label}</h3>
        <div className={styles.colorPreview} style={{ background: selected.bg }}>
          <span style={{ color: selected.text, fontWeight: 700 }}>Aa</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={selected.icon} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
          </svg>
        </div>
      </div>
    </div>
  )
}
