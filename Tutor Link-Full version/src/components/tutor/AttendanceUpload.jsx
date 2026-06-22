import { useState } from 'react'
import { C, F } from '../../theme'
import { fDate } from '../../utils'
import Card from '../Card'
import Select from '../Select'
import FileUpload from '../FileUpload'
import Button from '../Button'
import SectionHeader from '../SectionHeader'
import Icon from '../Icon'

export default function AttendanceUpload({ tutor, onUpload }) {
  const [module, setModule]   = useState('')
  const [fileName, setFileName] = useState('')
  const [done, setDone]       = useState(false)

  const moduleOptions = tutor.modules.map(c => ({ value: c, label: `${c}` }))

  function handleFileReady(name) {
    setFileName(name || '')
  }

  function handleUpload() {
    if (!module || !fileName) return
    onUpload({ module, name: `Attendance_${module}_${new Date().toLocaleDateString('en-ZA').replace(/\//g, '_')}.pdf` })
    setDone(true)
    setModule('')
    setFileName('')
    setTimeout(() => setDone(false), 3200)
  }

  return (
    <>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 36, fontFamily: F.h, margin: '0 0 4px', color: C.text }}>Attendance</h1>
        <p style={{ fontSize: 13, color: C.muted, margin: 0 }}>Upload a signed attendance register for each session</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        <Card>
          <h3 style={{ fontFamily: F.h, fontSize: 22, margin: '0 0 18px', color: C.text }}>Upload Register</h3>
          <Select
            label="Module"
            value={module}
            onChange={setModule}
            options={moduleOptions}
            placeholder="Select module…"
            required
          />
          <FileUpload onUpload={handleFileReady} />

          {done && (
            <div style={{ background: C.greenBg, border: `1px solid ${C.greenBd}`, borderRadius: 2, padding: '10px 14px', marginTop: 12, fontSize: 13, color: C.green, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Icon name="checkCircle" size={14} color={C.green} /> Uploaded successfully
            </div>
          )}

          <Button full onClick={handleUpload} disabled={!module || !fileName} style={{ marginTop: 16 }}>
            Upload
          </Button>
        </Card>

        <div>
          <SectionHeader title={`Documents (${tutor.attendanceDocs.length})`} />
          {tutor.attendanceDocs.map(d => (
            <div key={d.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', background: '#FFFFFF', border: `1px solid ${C.border}`, borderRadius: 2, marginBottom: 8 }}>
              <Icon name="fileText" size={20} color={C.muted} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: C.text }}>{d.name}</div>
                <div style={{ fontSize: 11, color: C.muted }}>{d.module} · {fDate(d.uploadedAt)}</div>
              </div>
            </div>
          ))}
          {tutor.attendanceDocs.length === 0 && (
            <div style={{ fontSize: 13, color: C.muted }}>No documents uploaded yet</div>
          )}
        </div>
      </div>
    </>
  )
}
