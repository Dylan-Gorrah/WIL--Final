import { useState } from 'react'
import { C, F } from '../theme'
import Icon from './Icon'
import Button from './Button'

export default function FileUpload({ onUpload, accept = 'application/pdf', label = 'Drop PDF here', hint = 'or click to browse' }) {
  const [state, setState] = useState('idle') // idle | uploading | done
  const [fileName, setFileName] = useState('')
  const [dragging, setDragging] = useState(false)

  function simulate(name) {
    const n = name || 'document.pdf'
    setState('uploading')
    setTimeout(() => {
      setState('done')
      setFileName(n)
      onUpload?.(n)
    }, 1400)
  }

  function handleFile(file) {
    if (!file) return
    simulate(file.name)
  }

  function handleDrop(e) {
    e.preventDefault()
    setDragging(false)
    handleFile(e.dataTransfer.files[0])
  }

  function handleChange(e) {
    handleFile(e.target.files[0])
  }

  function reset() {
    setState('idle')
    setFileName('')
    onUpload?.(null)
  }

  const borderColor = dragging ? C.gold : state === 'done' ? C.gold : C.border
  const bgColor = state === 'done' ? 'rgba(200,168,64,0.04)' : dragging ? 'rgba(200,168,64,0.04)' : C.bg

  return (
    <div
      onDragOver={e => { e.preventDefault(); setDragging(true) }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      style={{ border: `2px dashed ${borderColor}`, borderRadius: 2, padding: '44px 24px', textAlign: 'center', background: bgColor, transition: 'all 0.2s' }}
    >
      {state === 'done' ? (
        <>
          <div style={{ marginBottom: 8 }}><Icon name="checkCircle" size={36} color={C.green} /></div>
          <div style={{ fontSize: 14, fontWeight: 600, color: C.text, marginBottom: 4 }}>Uploaded</div>
          <div style={{ fontSize: 12, color: C.muted, marginBottom: 12 }}>{fileName}</div>
          <button onClick={reset} style={{ background: 'none', border: 'none', color: C.muted, fontSize: 12, cursor: 'pointer', fontFamily: F.b }}>Re-upload</button>
        </>
      ) : state === 'uploading' ? (
        <>
          <div style={{ marginBottom: 8 }}><Icon name="loader" size={36} color={C.gold} /></div>
          <div style={{ fontSize: 14, color: C.muted }}>Processing document...</div>
        </>
      ) : (
        <>
          <div style={{ marginBottom: 8 }}><Icon name="fileUp" size={36} color={C.muted} /></div>
          <div style={{ fontSize: 14, fontWeight: 600, color: C.text, marginBottom: 4 }}>{label}</div>
          <div style={{ fontSize: 12, color: C.muted, marginBottom: 16 }}>{hint}</div>
          <label style={{ cursor: 'pointer' }}>
            <input type="file" accept={accept} onChange={handleChange} style={{ display: 'none' }} />
            <Button variant="outline" small>Choose File</Button>
          </label>
        </>
      )}
    </div>
  )
}
