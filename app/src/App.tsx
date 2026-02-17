import { useState, useCallback } from 'react'
import './App.css'
import type { Icon } from './data/icons'
import type { ColorScheme, LayoutPreset, FontPreset, ShapeId } from './data/presets'
import { COLOR_SCHEMES, LAYOUT_PRESETS, FONT_PRESETS } from './data/presets'
import { ICONS } from './data/icons'
import LogoCanvas from './components/LogoCanvas'
import PanelColorScheme from './components/PanelColorScheme'
import PanelIcon from './components/PanelIcon'
import PanelText from './components/PanelText'
import PanelLayout from './components/PanelLayout'
import PanelExport from './components/PanelExport'

export interface LogoConfig {
  text: string
  subtext: string
  icon: Icon | null
  colorScheme: ColorScheme
  layout: LayoutPreset
  font: FontPreset
  iconSize: number
  fontSize: number
  subtextSize: number
  shape: ShapeId
  padding: number
  iconStrokeWidth: number
  bgShape: ShapeId  // background shape for icon badge
}

const DEFAULT_CONFIG: LogoConfig = {
  text: 'MyBrand',
  subtext: 'Your Tagline Here',
  icon: ICONS.find(i => i.id === 'zap') ?? ICONS[0],
  colorScheme: COLOR_SCHEMES[0],
  layout: LAYOUT_PRESETS[0],
  font: FONT_PRESETS[0],
  iconSize: 36,
  fontSize: 32,
  subtextSize: 14,
  shape: 'circle',
  padding: 16,
  iconStrokeWidth: 2,
  bgShape: 'none',
}

type Panel = 'color' | 'icon' | 'text' | 'layout' | 'export'

export default function App() {
  const [config, setConfig] = useState<LogoConfig>(DEFAULT_CONFIG)
  const [activePanel, setActivePanel] = useState<Panel>('color')
  const [svgEl, setSvgEl] = useState<SVGSVGElement | null>(null)

  const update = useCallback(<K extends keyof LogoConfig>(key: K, value: LogoConfig[K]) => {
    setConfig(prev => ({ ...prev, [key]: value }))
  }, [])

  const PANELS: { id: Panel; label: string; emoji: string }[] = [
    { id: 'color', label: 'カラー', emoji: '🎨' },
    { id: 'icon', label: 'アイコン', emoji: '✦' },
    { id: 'text', label: 'テキスト', emoji: '📝' },
    { id: 'layout', label: 'レイアウト', emoji: '⊞' },
    { id: 'export', label: 'エクスポート', emoji: '⬇' },
  ]

  return (
    <div className="app">
      <header className="header">
        <div className="logo-brand">
          <span className="logo-icon">✦</span>
          <span className="logo-name">LogoCraft</span>
        </div>
        <p className="tagline">シンプルなロゴを、すぐ作れる</p>
      </header>

      <div className="workspace">
        {/* Preview */}
        <div className="preview-area">
          <div className="preview-wrap">
            <LogoCanvas config={config} onSvgReady={setSvgEl} />
          </div>
          <div className="preview-meta">
            <span className="preview-label">プレビュー</span>
            <button
              className="quick-export-btn"
              onClick={() => setActivePanel('export')}
            >
              ⬇ ダウンロード
            </button>
          </div>
        </div>

        {/* Controls */}
        <div className="controls">
          <div className="panel-tabs" role="tablist">
            {PANELS.map(p => (
              <button
                key={p.id}
                role="tab"
                aria-selected={activePanel === p.id}
                className={`panel-tab ${activePanel === p.id ? 'active' : ''}`}
                onClick={() => setActivePanel(p.id)}
              >
                <span className="panel-tab-emoji">{p.emoji}</span>
                <span className="panel-tab-label">{p.label}</span>
              </button>
            ))}
          </div>

          <div className="panel-body">
            {activePanel === 'color' && (
              <PanelColorScheme
                schemes={COLOR_SCHEMES}
                selected={config.colorScheme}
                onChange={s => update('colorScheme', s)}
              />
            )}
            {activePanel === 'icon' && (
              <PanelIcon
                icons={ICONS}
                selected={config.icon}
                iconSize={config.iconSize}
                strokeWidth={config.iconStrokeWidth}
                shape={config.shape}
                onChange={icon => update('icon', icon)}
                onSizeChange={v => update('iconSize', v)}
                onStrokeChange={v => update('iconStrokeWidth', v)}
                onShapeChange={v => update('shape', v)}
              />
            )}
            {activePanel === 'text' && (
              <PanelText
                text={config.text}
                subtext={config.subtext}
                font={config.font}
                fontSize={config.fontSize}
                subtextSize={config.subtextSize}
                fonts={FONT_PRESETS}
                onTextChange={v => update('text', v)}
                onSubtextChange={v => update('subtext', v)}
                onFontChange={f => update('font', f)}
                onFontSizeChange={v => update('fontSize', v)}
                onSubtextSizeChange={v => update('subtextSize', v)}
              />
            )}
            {activePanel === 'layout' && (
              <PanelLayout
                layouts={LAYOUT_PRESETS}
                selected={config.layout}
                padding={config.padding}
                onChange={l => update('layout', l)}
                onPaddingChange={v => update('padding', v)}
              />
            )}
            {activePanel === 'export' && (
              <PanelExport config={config} svgEl={svgEl} />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
