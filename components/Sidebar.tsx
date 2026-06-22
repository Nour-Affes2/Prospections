'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  IconUserCheck, IconUsers, IconBuilding, IconTarget,
  IconBulb, IconChartBar, IconLogout
} from '@tabler/icons-react'

const navItems = [
  { href: '/', icon: IconUserCheck, label: 'Mes Prospects' },
  { href: '/contacts', icon: IconUsers, label: 'Tous les contacts' },
  { href: '/companies', icon: IconBuilding, label: 'Entreprises' },
  { href: '/campaigns', icon: IconTarget, label: 'Campagnes' },
  { href: '/tips', icon: IconBulb, label: 'Tips & Pratiques' },
  { href: '/dashboard', icon: IconChartBar, label: 'Dashboard' },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, bottom: 0, width: 236,
      background: 'var(--card)', borderRight: '1px solid #ede9fe',
      display: 'flex', flexDirection: 'column', zIndex: 100
    }}>
      <div style={{ padding: '24px 20px', borderBottom: '1px solid #f3f0ff' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 40, height: 40, borderRadius: 12,
            background: 'var(--sg)', display: 'flex', alignItems: 'center',
            justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 18
          }}>S</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--ink)' }}>Saegus</div>
            <div style={{ fontSize: 11, color: 'var(--gray)', marginTop: 1 }}>Prospection</div>
          </div>
        </div>
      </div>

      <nav style={{ flex: 1, padding: '12px 12px', overflowY: 'auto' }}>
        {navItems.map(({ href, icon: Icon, label }) => {
          const active = pathname === href
          return (
            <Link key={href} href={href} style={{ textDecoration: 'none', display: 'block', marginBottom: 2 }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '9px 12px', borderRadius: 8,
                background: active ? 'var(--sg-l)' : 'transparent',
                color: active ? 'var(--sg-d)' : 'var(--gray)',
                fontWeight: active ? 600 : 400,
                fontSize: 14, cursor: 'pointer',
                transition: 'all 0.15s'
              }}>
                <Icon size={18} />
                {label}
              </div>
            </Link>
          )
        })}
      </nav>

      <div style={{ padding: '16px 16px', borderTop: '1px solid #f3f0ff' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 34, height: 34, borderRadius: '50%',
            background: 'var(--sg-l)', color: 'var(--sg-d)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 700, fontSize: 12, flexShrink: 0
          }}>RE</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>Ryan El Aroud</div>
            <div style={{ fontSize: 11, color: 'var(--gray)' }}>Consultant</div>
          </div>
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--gray)', padding: 4 }}>
            <IconLogout size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}
