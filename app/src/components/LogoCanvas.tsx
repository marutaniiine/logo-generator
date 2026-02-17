import { useEffect, useRef } from 'react'
import type { LogoConfig } from '../App'
import styles from './LogoCanvas.module.css'

interface Props {
  config: LogoConfig
  onSvgReady: (el: SVGSVGElement) => void
}

function getShapeClipPath(shape: string, size: number): string {
  const r = size / 2
  switch (shape) {
    case 'circle':
      return `M ${r},0 a ${r},${r} 0 1,0 0.001,0 Z`
    case 'rounded':
      return `M ${r*0.2},0 H ${r*1.8} Q ${size},0 ${size},${r*0.2} V ${r*1.8} Q ${size},${size} ${r*1.8},${size} H ${r*0.2} Q 0,${size} 0,${r*1.8} V ${r*0.2} Q 0,0 ${r*0.2},0 Z`
    case 'square':
      return `M 0,0 H ${size} V ${size} H 0 Z`
    case 'hexagon': {
      const pts: string[] = []
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i - Math.PI / 6
        pts.push(`${r + r * Math.cos(angle)},${r + r * Math.sin(angle)}`)
      }
      return `M ${pts.join(' L ')} Z`
    }
    case 'diamond':
      return `M ${r},0 L ${size},${r} L ${r},${size} L 0,${r} Z`
    default:
      return ''
  }
}

export default function LogoCanvas({ config, onSvgReady }: Props) {
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    if (svgRef.current) onSvgReady(svgRef.current)
  }, [onSvgReady])

  const {
    text, subtext, icon, colorScheme, layout, font,
    iconSize, fontSize, subtextSize, shape, padding, iconStrokeWidth,
  } = config

  const isGradient = colorScheme.bg.startsWith('linear-gradient')
  const gradId = 'logo-bg-grad'
  const gradMatch = colorScheme.bg.match(/linear-gradient\((\d+)deg,(#[^,)]+),([^)]+)\)/)
  const gradAngleDeg = gradMatch ? Number(gradMatch[1]) : 135
  const gradColor1 = gradMatch ? gradMatch[2].trim() : '#667eea'
  const gradColor2 = gradMatch ? gradMatch[3].trim() : '#764ba2'
  const gradRad = ((gradAngleDeg - 90) * Math.PI) / 180
  const gradX1 = `${50 - 50 * Math.cos(gradRad)}%`
  const gradY1 = `${50 - 50 * Math.sin(gradRad)}%`
  const gradX2 = `${50 + 50 * Math.cos(gradRad)}%`
  const gradY2 = `${50 + 50 * Math.sin(gradRad)}%`

  const iconBadgeSize = iconSize + padding * 1.5
  const textGap = 12
  const subtextGap = 4

  // Compute dimensions based on layout
  let svgW = 400, svgH = 160

  const hasIcon = icon && layout.iconPosition !== 'none'
  const hasText = layout.iconPosition !== 'only'
  const isVertical = layout.iconPosition === 'top'

  if (layout.iconPosition === 'only') {
    svgW = 200; svgH = 200
  } else if (isVertical) {
    svgW = 320; svgH = 200
  } else if (!hasIcon) {
    svgW = 400; svgH = 140
  }

  // Icon element
  const iconEl = hasIcon && icon ? (
    <g>
      {shape !== 'none' && (
        <path
          d={getShapeClipPath(shape, iconBadgeSize)}
          fill={colorScheme.accent}
          fillOpacity="0.25"
        />
      )}
      <g transform={`translate(${(iconBadgeSize - iconSize) / 2},${(iconBadgeSize - iconSize) / 2})`}>
        <svg
          width={iconSize}
          height={iconSize}
          viewBox="0 0 24 24"
          fill="none"
          stroke={colorScheme.icon}
          strokeWidth={iconStrokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d={icon.path} />
        </svg>
      </g>
    </g>
  ) : null

  // Layout positioning
  let iconX = 0, iconY = 0
  let textX = 0, textY = 0, textAnchor: 'start' | 'middle' | 'end' = 'start'
  const cx = svgW / 2
  const cy = svgH / 2
  const subtextExtraH = subtext ? subtextSize + subtextGap + 4 : 0
  const totalTextH = fontSize + subtextExtraH

  if (layout.iconPosition === 'only') {
    iconX = (svgW - iconBadgeSize) / 2
    iconY = (svgH - iconBadgeSize) / 2
  } else if (layout.iconPosition === 'left') {
    iconX = padding
    iconY = (svgH - iconBadgeSize) / 2
    textX = padding + iconBadgeSize + textGap
    textY = cy - totalTextH / 2 + fontSize * 0.8
    textAnchor = 'start'
  } else if (layout.iconPosition === 'right') {
    textX = padding
    textY = cy - totalTextH / 2 + fontSize * 0.8
    iconX = svgW - padding - iconBadgeSize
    iconY = (svgH - iconBadgeSize) / 2
    textAnchor = 'start'
  } else if (layout.iconPosition === 'top') {
    iconX = cx - iconBadgeSize / 2
    iconY = padding
    textX = cx
    textY = padding + iconBadgeSize + textGap + fontSize * 0.8
    textAnchor = 'middle'
  } else {
    // text only
    textX = cx
    textY = cy - totalTextH / 2 + fontSize * 0.8
    textAnchor = 'middle'
  }

  const bgRect = (
    <rect
      width={svgW}
      height={svgH}
      fill={isGradient ? `url(#${gradId})` : colorScheme.bg}
      rx="12"
    />
  )

  return (
    <div className={styles.canvasWrap}>
      <svg
        ref={svgRef}
        width={svgW}
        height={svgH}
        viewBox={`0 0 ${svgW} ${svgH}`}
        xmlns="http://www.w3.org/2000/svg"
        className={styles.svg}
        aria-label="ロゴプレビュー"
      >
        <defs>
          {isGradient && (
            <linearGradient
              id={gradId}
              x1={gradX1}
              y1={gradY1}
              x2={gradX2}
              y2={gradY2}
            >
              <stop offset="0%" stopColor={gradColor1} />
              <stop offset="100%" stopColor={gradColor2} />
            </linearGradient>
          )}
        </defs>

        {bgRect}

        {hasIcon && icon && (
          <g transform={`translate(${iconX},${iconY})`}>
            {iconEl}
          </g>
        )}

        {hasText && (
          <g>
            <text
              x={textX}
              y={textY}
              textAnchor={textAnchor}
              fontFamily={font.family}
              fontWeight={font.weight}
              fontSize={fontSize}
              letterSpacing={font.letterSpacing}
              fill={colorScheme.text}
            >
              {text || 'MyBrand'}
            </text>
            {subtext && (
              <text
                x={textX}
                y={textY + fontSize * 0.2 + subtextGap + subtextSize}
                textAnchor={textAnchor}
                fontFamily={font.family}
                fontWeight={400}
                fontSize={subtextSize}
                letterSpacing="0.05em"
                fill={colorScheme.text}
                fillOpacity="0.6"
              >
                {subtext}
              </text>
            )}
          </g>
        )}
      </svg>
    </div>
  )
}
