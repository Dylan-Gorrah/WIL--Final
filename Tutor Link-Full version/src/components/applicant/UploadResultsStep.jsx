import Card from '../Card'
import FileUpload from '../FileUpload'
import Button from '../Button'
import { C, F } from '../../theme'

export default function UploadResultsStep({ uploaded, onUploaded, onNext }) {
  return (
    <Card>
      <h3 style={{ fontFamily: F.h, fontSize: 22, margin: '0 0 8px', color: C.text }}>Upload Results</h3>
      <p style={{ fontSize: 13, color: C.muted, margin: '0 0 24px', lineHeight: 1.65 }}>
        Your official Academic Statement of Results from Rosebank College.
      </p>
      <FileUpload onUpload={name => onUploaded(!!name)} />
      <div style={{ marginTop: 24, display: 'flex', justifyContent: 'flex-end' }}>
        <Button onClick={onNext} disabled={!uploaded}>Continue →</Button>
      </div>
    </Card>
  )
}
