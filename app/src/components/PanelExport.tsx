import { useState } from 'react'
import type { LogoConfig } from '../App'
import styles from './Panel.module.css'

interface Props {
  config: LogoConfig
  svgEl: SVGSVGElement | null
}

export default function PanelExport({ config, svgEl }: Props) {
  const [pngSize, setPngSize] = useState(512)
  const [copied, setCopied] = useState(false)
  const [exporting, setExporting] = useState(false)

  const getSvgString = () => {
    if (!svgEl) return ''
    return new XMLSerializer().serializeToString(svgEl)
  }

  const downloadSvg = () => {
    const str = getSvgString()
    if (!str) return
    const blob = new Blob([str], { type: 'image/svg+xml' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${config.text || 'MyBrand'}.svg`
    a.click()
    URL.revokeObjectURL(url)
  }

  const downloadPng = async () => {
    if (!svgEl || exporting) return
    setExporting(true)
    try {
      const str = getSvgString()
      const blob = new Blob([str], { type: 'image/svg+xml;charset=utf-8' })
      const url = URL.createObjectURL(blob)

      const img = new Image()
      img.onload = () => {
        const vb = svgEl.viewBox.baseVal
        const scale = pngSize / Math.max(vb.width, vb.height)
        const canvas = document.createElement('canvas')
        canvas.width = Math.round(vb.width * scale)
        canvas.height = Math.round(vb.height * scale)
        const ctx = canvas.getContext('2d')!
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        URL.revokeObjectURL(url)

        canvas.toBlob(b => {
          if (!b) { setExporting(false); return }
          const pngUrl = URL.createObjectURL(b)
          const a = document.createElement('a')
          a.href = pngUrl
          a.download = `${config.text || 'MyBrand'}_${pngSize}px.png`
          a.click()
          URL.revokeObjectURL(pngUrl)
          setExporting(false)
        }, 'image/png')
      }
      img.onerror = () => { URL.revokeObjectURL(url); setExporting(false) }
      img.src = url
    } catch {
      setExporting(false)
    }
  }

  const copySvg = async () => {
    const str = getSvgString()
    if (!str) return
    await navigator.clipboard.writeText(str)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const PNG_SIZES = [256, 512, 1024, 2048]

  return (
    <div className={styles.panel}>
      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>SVGダウンロード</h3>
        <p className={styles.hint}>ベクター形式。拡大しても劣化しません。</p>
        <button className={styles.exportBtn} onClick={downloadSvg}>
          ⬇ SVGをダウンロード
        </button>
        <button className={`${styles.exportBtn} ${styles.secondary}`} onClick={copySvg}>
          {copied ? '✅ コピーしました！' : '📋 SVGコードをコピー'}
        </button>
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>PNGダウンロード</h3>
        <p className={styles.hint}>ラスター形式。{pngSize}×{pngSize}px（長辺基準）</p>
        <div className={styles.pngSizes}>
          {PNG_SIZES.map(s => (
            <button
              key={s}
              className={`${styles.sizeBtn} ${pngSize === s ? styles.selected : ''}`}
              onClick={() => setPngSize(s)}
            >
              {s}px
            </button>
          ))}
        </div>
        <button
          className={`${styles.exportBtn} ${exporting ? styles.loading : ''}`}
          onClick={downloadPng}
          disabled={exporting}
        >
          {exporting ? '⏳ 生成中...' : `⬇ PNG (${pngSize}px) をダウンロード`}
        </button>
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>現在の設定</h3>
        <div className={styles.configSummary}>
          <div>カラー: <strong>{config.colorScheme.label}</strong></div>
          <div>アイコン: <strong>{config.icon?.label ?? 'なし'}</strong></div>
          <div>フォント: <strong>{config.font.label}</strong></div>
          <div>レイアウト: <strong>{config.layout.label}</strong></div>
        </div>
      </div>
    </div>
  )
}
