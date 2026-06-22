import { C, F } from '../../theme'
import { mName } from '../../utils'
import Card from '../Card'
import Button from '../Button'
import SectionHeader from '../SectionHeader'
import Icon from '../Icon'

export default function ConfirmSubmitStep({ user, selectedModules, onBack, onSubmit, isMobile }) {
  return (
    <Card>
      <h3 style={{ fontFamily: F.h, fontSize: 22, margin: '0 0 8px', color: C.text }}>Confirm & Submit</h3>
      <p style={{ fontSize: 13, color: C.muted, margin: '0 0 24px' }}>Review your application before submitting.</p>

      <SectionHeader title="Applicant Details" />
      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '8px 24px', fontSize: 13, marginBottom: 20 }}>
        <div><span style={{ color: C.muted }}>Name: </span>{user.name}</div>
        <div><span style={{ color: C.muted }}>Email: </span>{user.email}</div>
        <div><span style={{ color: C.muted }}>Student No: </span>{user.studentNumber}</div>
      </div>

      <SectionHeader title="Selected Modules" />
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 20 }}>
        {selectedModules.map(c => (
          <span key={c} style={{ padding: '5px 11px', background: C.bg, border: `1px solid ${C.border}`, borderRadius: 2, fontSize: 12 }}>
            <b>{c}</b> — {mName(c)}
          </span>
        ))}
      </div>

      <SectionHeader title="Document" />
      <div style={{ fontSize: 13, marginBottom: 24, display: 'flex', alignItems: 'center', gap: 6 }}>
        <Icon name="fileText" size={16} color={C.muted} />
        Academic_Statement_2025.pdf
        <span style={{ color: C.green, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          <Icon name="check" size={12} color={C.green} /> Uploaded
        </span>
      </div>

      <div style={{ background: C.bg, borderRadius: 2, padding: '12px 16px', fontSize: 12, color: C.muted, marginBottom: 24, lineHeight: 1.6 }}>
        All records must be authentic. Response in 2–3 business days.
      </div>

      <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: isMobile ? 10 : 0, justifyContent: 'space-between' }}>
        <Button onClick={onBack} variant="outline">← Back</Button>
        <Button onClick={onSubmit}>Submit Application</Button>
      </div>
    </Card>
  )
}
