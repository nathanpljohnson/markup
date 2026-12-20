import type { ReactNode } from 'react'

export function SourceLink({ url, children }: { url: string; children: ReactNode }) {
  const report = url.match(/^https:\/\/www\.congress\.gov\/crs-product\/([A-Z0-9-]+)$/)?.[1]
  return (
    <>
      <a href={url} target="_blank" rel="noreferrer">{children}</a>
      {report && <> · <a href={`https://www.everycrsreport.com/reports/${report}.html`} target="_blank" rel="noreferrer" aria-label={`Archived copy of CRS report ${report}`}>Archived copy</a></>}
    </>
  )
}
