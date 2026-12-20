import { useState, type FormEvent } from 'react'
import { backupProgress, canSave, restoreProgress } from '../store'

export function ProgressBackup() {
  const [file, setFile] = useState<File>()
  const [status, setStatus] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function download() {
    const url = URL.createObjectURL(new Blob([backupProgress()], { type: 'application/json' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'markup-progress.json'
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
    setStatus('Progress backup downloaded.')
  }

  async function restore(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!file || !window.confirm('Replace the progress saved in this browser with this backup?')) return
    const form = event.currentTarget
    setLoading(true)
    setStatus('')
    setError('')
    try {
      restoreProgress(await file.text())
      form.reset()
      setFile(undefined)
      setStatus(canSave() ? 'Progress restored.' : 'Progress restored for this visit. Browser storage is unavailable.')
    } catch (error) {
      setError(error instanceof Error && !(error instanceof SyntaxError) ? error.message : 'Choose a valid Markup backup file.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="progress-controls" aria-labelledby="progress">
      <h2 id="progress" tabIndex={-1}>Progress backup</h2>
      <p>Back up section results, review cards, and confidence totals. In-progress attempts stay on this device.</p>
      <button type="button" className="btn hot" onClick={download}>Download progress backup</button>
      <form onSubmit={(event) => void restore(event)}>
        <p><label htmlFor="progress-file">Choose a Markup backup</label></p>
        <input id="progress-file" type="file" accept=".json,application/json" disabled={loading}
          onChange={(event) => { setFile(event.target.files?.[0]); setError(''); setStatus('') }}
          aria-describedby={error ? 'progress-error' : undefined} />
        <button type="submit" className="btn plain" disabled={!file || loading}>{loading ? 'Restoring…' : 'Restore progress'}</button>
      </form>
      {status && <p role="status">{status}</p>}
      {error && <p id="progress-error" role="alert">{error}</p>}
    </section>
  )
}
