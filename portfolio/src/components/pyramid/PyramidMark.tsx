/** The small two-faced pyramid used as the site's mark. */
export function PyramidMark() {
  return (
    <svg className="pyramid-mark" viewBox="0 0 20 16" aria-hidden="true" focusable="false">
      <path className="pyramid-mark-lit" d="M10 1 0 15h13z" />
      <path className="pyramid-mark-shade" d="M10 1l10 14h-7z" />
    </svg>
  )
}
