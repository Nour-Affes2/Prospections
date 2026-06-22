'use client'
import Topbar from '@/components/Topbar'
import { IconTarget, IconPlus } from '@tabler/icons-react'

const MOCK_CAMPAIGNS = [
  { id: '1', name: 'Automobile Q1 2024', sector: 'Automobile', target_count: 30, rdv_count: 5, status: 'active' as const, created_at: '2024-01-02' },
  { id: '2', name: 'Énergie & Utilities', sector: 'Énergie', target_count: 20, rdv_count: 3, status: 'active' as const, created_at: '2024-01-10' },
  { id: '3', name: 'Luxe & Retail 2023', sector: 'Luxe', target_count: 15, rdv_count: 8, status: 'terminée' as const, created_at: '2023-10-01' },
]

const STATUS_MAP = {
  'active': { label: 'Active', bg: '#d1fae5', text: '#059669' },
  'terminée': { label: 'Terminée', bg: '#f3f4f6', text: '#6b7280' },
  'en pause': { label: 'En pause', bg: '#fef3c7', text: '#d97706' },
}

const SECTOR_COLORS: Record<string, string> = {
  'Automobile': '#1d4ed8',
  'Énergie': '#059669',
  'Luxe': '#be185d',
}

export default function Campaigns() {
  return (
    <div>
      <Topbar title="Campagnes">
        <button style={{
          background: 'var(--sg)', color: '#fff', border: 'none', borderRadius: 8,
          padding: '9px 16px', fontWeight: 600, fontSize: 14, cursor: 'pointer',
          display: 'flex', alignItems: 'center', gap: 6
        }}>
          <IconPlus size={16} /> Nouvelle campagne
        </button>
      </Topbar>
      <div style={{ padding: '24px 32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
          {MOCK_CAMPAIGNS.map(campaign => {
            const st = STATUS_MAP[campaign.status]
            const progress = campaign.target_count ? (campaign.rdv_count / campaign.target_count) * 100 : 0
            return (
              <div key={campaign.id} style={{
                background: 'var(--card)', borderRadius: 16, padding: '24px',
                border: '1px solid #f0ecff', boxShadow: '0 1px 4px rgba(87,35,243,0.07)'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                  <div style={{
                    width: 42, height: 42, borderRadius: 10, background: 'var(--sg-l)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                  }}>
                    <IconTarget size={20} style={{ color: 'var(--sg-d)' }} />
                  </div>
                  <span style={{ background: st.bg, color: st.text, padding: '3px 10px', borderRadius: 20, fontSize: 12, fontWeight: 600 }}>{st.label}</span>
                </div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--ink)', marginBottom: 6 }}>{campaign.name}</h3>
                <div style={{ marginBottom: 20 }}>
                  <span style={{
                    background: '#f0f4ff', color: SECTOR_COLORS[campaign.sector] || '#6b7280',
                    padding: '2px 8px', borderRadius: 4, fontSize: 11, fontWeight: 600
                  }}>{campaign.sector}</span>
                </div>
                <div style={{ marginBottom: 16 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span style={{ fontSize: 12, color: 'var(--gray)' }}>Progression RDV</span>
                    <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--sg)' }}>{campaign.rdv_count}/{campaign.target_count}</span>
                  </div>
                  <div style={{ height: 8, background: '#f0ecff', borderRadius: 4, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${progress}%`, background: 'var(--sg)', borderRadius: 4 }} />
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--gray)', marginTop: 4 }}>{Math.round(progress)}% de l&apos;objectif</div>
                </div>
                <div style={{ fontSize: 12, color: 'var(--gray)' }}>
                  Créée le {new Date(campaign.created_at).toLocaleDateString('fr-FR')}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
