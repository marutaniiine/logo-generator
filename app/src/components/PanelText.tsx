import type { FontPreset } from '../data/presets'
import styles from './Panel.module.css'

interface Props {
  text: string
  subtext: string
  font: FontPreset
  fontSize: number
  subtextSize: number
  fonts: FontPreset[]
  onTextChange: (v: string) => void
  onSubtextChange: (v: string) => void
  onFontChange: (f: FontPreset) => void
  onFontSizeChange: (v: number) => void
  onSubtextSizeChange: (v: number) => void
}

export default function PanelText({
  text, subtext, font, fontSize, subtextSize, fonts,
  onTextChange, onSubtextChange, onFontChange, onFontSizeChange, onSubtextSizeChange,
}: Props) {
  return (
    <div className={styles.panel}>
      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>メインテキスト</h3>
        <input
          type="text"
          className={styles.textInput}
          value={text}
          onChange={e => onTextChange(e.target.value)}
          placeholder="ブランド名"
          maxLength={30}
        />
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>サブテキスト（任意）</h3>
        <input
          type="text"
          className={styles.textInput}
          value={subtext}
          onChange={e => onSubtextChange(e.target.value)}
          placeholder="キャッチコピー・タグライン"
          maxLength={40}
        />
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>フォントスタイル</h3>
        <div className={styles.fontGrid}>
          {fonts.map(f => (
            <button
              key={f.id}
              className={`${styles.fontBtn} ${font.id === f.id ? styles.selected : ''}`}
              style={{ fontFamily: f.family, fontWeight: f.weight, letterSpacing: f.letterSpacing }}
              onClick={() => onFontChange(f)}
            >
              {f.label}<br /><span style={{ fontSize: '0.7rem' }}>Abc</span>
            </button>
          ))}
        </div>
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>メインサイズ: {fontSize}px</h3>
        <input type="range" min={18} max={56} value={fontSize} onChange={e => onFontSizeChange(+e.target.value)} className={styles.slider} />
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>サブサイズ: {subtextSize}px</h3>
        <input type="range" min={10} max={24} value={subtextSize} onChange={e => onSubtextSizeChange(+e.target.value)} className={styles.slider} />
      </div>
    </div>
  )
}
