import React from 'react'

interface TopbarProps {
  title: string
  children?: React.ReactNode
}

export default function Topbar({ title, children }: TopbarProps) {
  return (
    <div style={{
      position: 'sticky', top: 0, zIndex: 50,
      background: 'rgba(251,250,255,0.95)', backdropFilter: 'blur(8px)',
      borderBottom: '1px solid #ede9fe',
      padding: '16px 32px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between'
    }}>
      <h1 style={{ fontSize: 20, fontWeight: 700, color: 'var(--ink)' }}>{title}</h1>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {children}
      </div>
    </div>
  )
}
