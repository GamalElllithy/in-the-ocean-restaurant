import React from 'react'

/* Empty / error states share one look so they read as part of the brand. */
export default function EmptyState({ title, body, action, tone = 'dark' }) {
  return (
    <div className={'empty empty--' + tone}>
      <span className="empty__mark" aria-hidden="true">
        <svg viewBox="0 0 64 24" width="64" height="24">
          <path d="M1 16c8-8 14 6 22-1s14 6 22-1 10 3 18-2" fill="none" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      </span>
      <p className="empty__title">{title}</p>
      {body && <p className="empty__body">{body}</p>}
      {action}
    </div>
  )
}
