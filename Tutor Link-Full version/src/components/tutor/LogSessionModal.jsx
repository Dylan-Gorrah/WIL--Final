import { useState } from 'react'
import Modal from '../Modal'
import Input from '../Input'
import Select from '../Select'
import Button from '../Button'
import { C } from '../../theme'

export default function LogSessionModal({ tutor, onLog, onClose }) {
  const [date, setDate]         = useState(new Date().toISOString().split('T')[0])
  const [module, setModule]     = useState('')
  const [students, setStudents] = useState('')
  const [err, setErr]           = useState('')

  const moduleOptions = tutor.modules.map(c => ({ value: c, label: c }))

  function submit() {
    if (!date || !module || !students) { setErr('Please fill in all fields.'); return }
    const count = parseInt(students, 10)
    if (isNaN(count) || count < 1) { setErr('Student count must be at least 1.'); return }
    onLog({ date, module, students: count, loggedBy: 'tutor' })
    onClose()
  }

  return (
    <Modal title="Log Session" subtitle="Tutor Portal" onClose={onClose} width={400}>
      {err && (
        <div style={{ background: '#FEF2F2', border: '1px solid #FCA5A5', borderRadius: 2, padding: '10px 14px', fontSize: 13, color: '#991B1B', marginBottom: 16 }}>
          {err}
        </div>
      )}
      <Input label="Session Date" value={date} onChange={setDate} type="date" required />
      <Select
        label="Module"
        value={module}
        onChange={setModule}
        options={moduleOptions}
        placeholder="Select module…"
        required
      />
      <Input label="Number of Students" value={students} onChange={setStudents} type="number" placeholder="e.g. 8" required />
      <p style={{ fontSize: 12, color: C.muted, margin: '0 0 16px', lineHeight: 1.6 }}>
        Once logged, your session will appear as <strong>Pending</strong> until an admin confirms it.
        Make sure to upload the signed attendance register from the Attendance tab.
      </p>
      <div style={{ display: 'flex', gap: 8 }}>
        <Button onClick={submit} full>Log Session</Button>
        <Button onClick={onClose} variant="outline" full>Cancel</Button>
      </div>
    </Modal>
  )
}
