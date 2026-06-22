import { useState } from 'react'
import { C, F } from '../../theme'
import Card from '../Card'
import Input from '../Input'
import Button from '../Button'
import SectionHeader from '../SectionHeader'

export default function AdminSettings({ settings, onUpdateSettings }) {
  const [rate, setRate] = useState(String(settings.ratePerSession))

  function save() {
    const parsed = parseFloat(rate)
    if (!isNaN(parsed) && parsed > 0) {
      onUpdateSettings({ ratePerSession: parsed })
    }
  }

  return (
    <>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 36, fontFamily: F.h, margin: '0 0 4px', color: C.text }}>Settings</h1>
        <p style={{ fontSize: 13, color: C.muted, margin: 0 }}>Configuration</p>
      </div>

      <div style={{ maxWidth: 620 }}>
        <Card style={{ marginBottom: 20 }}>
          <SectionHeader title="Session Rate" />
          <div style={{ display: 'flex', gap: 12, alignItems: 'flex-end' }}>
            <div style={{ flex: 1 }}>
              <Input label="Rate Per Session (ZAR)" value={rate} onChange={setRate} type="number" />
            </div>
            <div style={{ marginBottom: 16 }}>
              <Button onClick={save}>Save</Button>
            </div>
          </div>
          <div style={{ fontSize: 12, color: C.muted }}>
            Current: <strong>R{settings.ratePerSession}</strong> per confirmed session
          </div>
        </Card>

        <Card>
          <SectionHeader title="Response Templates" />
          {settings.predefinedResponses.map(r => (
            <div key={r.id} style={{ padding: '14px 16px', background: '#FAFAF8', border: `1px solid ${C.border}`, borderRadius: 2, marginBottom: 8 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: C.text, marginBottom: 4 }}>{r.label}</div>
              <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.65 }}>{r.text}</div>
            </div>
          ))}
        </Card>
      </div>
    </>
  )
}
