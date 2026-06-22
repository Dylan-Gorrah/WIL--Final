import { C, F } from '../../theme'
import { MODULES } from '../../data/modules'
import Card from '../Card'
import Button from '../Button'
import Icon from '../Icon'

export default function SelectModulesStep({ selected, onToggle, onBack, onNext, isMobile }) {
  return (
    <Card>
      <h3 style={{ fontFamily: F.h, fontSize: 22, margin: '0 0 8px', color: C.text }}>Choose Modules</h3>
      <p style={{ fontSize: 13, color: C.muted, margin: '0 0 8px', lineHeight: 1.65 }}>
        Select modules you achieved <strong>75%+</strong> in.
      </p>

      <div style={{ background: C.amberBg, border: `1px solid ${C.amberBd}`, borderRadius: 2, padding: '10px 14px', fontSize: 12, color: C.amber, marginBottom: 20, display: 'flex', gap: 6, alignItems: 'center' }}>
        <Icon name="alertTriangle" size={14} color={C.amber} />
        Your marks will be automatically verified against your uploaded report card.
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {MODULES.map(m => {
          const isSelected = selected.includes(m.code)
          return (
            <div
              key={m.code}
              onClick={() => onToggle(m.code)}
              style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', border: `1.5px solid ${isSelected ? C.gold : C.border}`, borderRadius: 2, cursor: 'pointer', transition: 'all 0.15s', background: isSelected ? 'rgba(200,168,64,0.06)' : C.card }}
            >
              <div style={{ width: 18, height: 18, borderRadius: 2, border: `2px solid ${isSelected ? C.gold : C.border}`, background: isSelected ? C.gold : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                {isSelected && <Icon name="check" size={11} color={C.navy} />}
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 500, color: C.text }}>{m.name}</div>
                <div style={{ fontSize: 11, color: C.muted }}>{m.code}</div>
              </div>
            </div>
          )
        })}
      </div>

      <div style={{ marginTop: 24, display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: isMobile ? 10 : 0, justifyContent: 'space-between' }}>
        <Button onClick={onBack} variant="outline">← Back</Button>
        <Button onClick={onNext} disabled={selected.length === 0}>Continue ({selected.length}) →</Button>
      </div>
    </Card>
  )
}
