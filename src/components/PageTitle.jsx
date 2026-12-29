import './PageTitle.css'

export default function PageTitle({ eyebrow, title }) {
  return (
    <div className="page-title">
      <p className="eyebrow page-title-eyebrow">
        <span className="eyebrow-dot" aria-hidden="true" />
        {eyebrow}
      </p>
      <h1 className="page-title-heading">{title}</h1>
    </div>
  )
}
