'use client'
import { useState } from 'react'
import Topbar from '@/components/Topbar'
import { IconX, IconRefresh, IconBuilding } from '@tabler/icons-react'
import toast from 'react-hot-toast'

const MOCK_COMPANIES = [
  { id: '1', name: 'Renault Group', sector: 'Automobile', employee_count: 110000, website: 'renaultgroup.com', contacts: 3 },
  { id: '2', name: 'Stellantis', sector: 'Automobile', employee_count: 167000, website: 'stellantis.com', contacts: 3 },
  { id: '3', name: 'EDF', sector: 'Énergie', employee_count: 160000, website: 'edf.fr', contacts: 2 },
  { id: '4', name: 'Engie', sector: 'Énergie', employee_count: 96000, website: 'engie.com', contacts: 2 },
  { id: '5', name: 'LVMH', sector: 'Luxe', employee_count: 196000, website: 'lvmh.com', contacts: 2 },
]

const SECTOR_COLORS: Record<string, { bg: string; text: string }> = {
  'Automobile': { bg: '#dbeafe', text: '#1d4ed8' },
  'Énergie': { bg: '#d1fae5', text: '#059669' },
  'Luxe': { bg: '#fce7f3', text: '#be185d' },
}

const MOCK_INTEL: Record<string, { stack: string[]; tools: string[]; job_signals: string[]; summary: string; last_scraped_at: string }> = {
  'Automobile': {
    stack: ['Azure Synapse', 'Databricks', 'Python', 'Power BI', 'Kafka'],
    tools: ['Jira', 'Confluence', 'GitLab'],
    job_signals: [
      'Recherche Data Engineer Senior pour équipe Connected Car',
      'Offre MLOps Engineer — manufacturing analytics',
      '3 postes Data Analyst ouverts Q1 2024',
    ],
    summary: 'Forte activité data autour de la transformation véhicule connecté. Budget data en hausse de 30% vs 2023.',
    last_scraped_at: new Date().toISOString()
  },
  'Énergie': {
    stack: ['AWS', 'Spark', 'dbt', 'Tableau', 'PostgreSQL'],
    tools: ['ServiceNow', 'SAP', 'Teams'],
    job_signals: [
      'CDO nouvellement nommé en janvier 2024',
      'Recherche consultant Data Governance',
      'Programme de modernisation SI 2024-2026',
    ],
    summary: 'Transition énergétique crée une forte demande en data engineering et IA prédictive.',
    last_scraped_at: new Date().toISOString()
  },
  'Luxe': {
    stack: ['GCP', 'BigQuery', 'Looker', 'Python', 'Vertex AI'],
    tools: ['Salesforce', 'Adobe Analytics', 'Figma'],
    job_signals: [
      'Head of Data Science recruté récemment',
      'Expansion data en Asie-Pacifique',
      'Budget IA générative alloué pour 2024',
    ],
    summary: 'Stratégie data centrée sur la personnalisation client et la supply chain.',
    last_scraped_at: new Date().toISOString()
  },
}

const COMPANY_CONTACTS: Record<string, string[]> = {
  '1': ['Marie Dupont (CDO)', 'Alexandre Martin (VP Data)', 'Léa Fontaine (Analytics Manager)'],
  '2': ['Jean-Pierre Moreau (DSI)', 'Marc Leroy (CDO)', 'Hugo Garcin (Data Architect)'],
  '3': ['Thomas Bernard (Data Engineer Lead)', 'Pierre Dumont (Head of Data Platform)'],
  '4': ['Camille Rousseau (Head of AI)', 'Isabelle Chen (Data Scientist)'],
  '5': ['Sophie Laurent (CISO)', 'Nathalie Petit (Directrice Innovation)'],
}

export default function Companies() {
  const [selected, setSelected] = useState<typeof MOCK_COMPANIES[0] | null>(null)
  const [intel, setIntel] = useState(MOCK_INTEL)
  const [refreshing, setRefreshing] = useState(false)

  async function handleRefresh() {
    if (!selected) return
    setRefreshing(true)
    try {
      const res = await fetch('/api/ai/company-intel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sector: selected.sector })
      })
      const data = await res.json()
      setIntel(prev => ({ ...prev, [selected.sector]: data.intel }))
      toast.success('Analyse actualisée !')
    } catch {
      toast.error("Erreur lors de l'actualisation")
    }
    setRefreshing(false)
  }

  const currentIntel = selected ? intel[selected.sector] : null

  return (
    <div>
      <Topbar title="Entreprises" />
      <div style={{ padding: '24px 32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
          {MOCK_COMPANIES.map(company => {
            const sectorColors = SECTOR_COLORS[company.sector] || { bg: '#f3f4f6', text: '#6b7280' }
            return (
              <div key={company.id} onClick={() => setSelected(company)} style={{
                background: 'var(--card)', borderRadius: 16, padding: '24px',
                border: '1px solid #f0ecff', cursor: 'pointer',
                boxShadow: '0 1px 4px rgba(87,35,243,0.07)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 10, background: 'var(--sg-l)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                  }}>
                    <IconBuilding size={20} style={{ color: 'var(--sg-d)' }} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--ink)' }}>{company.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--gray)' }}>{company.website}</div>
                  </div>
                </div>
                <span style={{
                  background: sectorColors.bg, color: sectorColors.text,
                  padding: '3px 10px', borderRadius: 20, fontSize: 12, fontWeight: 600
                }}>{company.sector}</span>
                <div style={{ marginTop: 16, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  <div style={{ background: '#faf8ff', borderRadius: 8, padding: '10px 12px' }}>
                    <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--sg)' }}>{company.employee_count?.toLocaleString('fr')}</div>
                    <div style={{ fontSize: 11, color: 'var(--gray)' }}>Employés</div>
                  </div>
                  <div style={{ background: '#faf8ff', borderRadius: 8, padding: '10px 12px' }}>
                    <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--sg)' }}>{company.contacts}</div>
                    <div style={{ fontSize: 11, color: 'var(--gray)' }}>Contacts</div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {selected && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 200 }}>
          <div onClick={() => setSelected(null)} style={{ position: 'absolute', inset: 0, background: 'rgba(18,10,40,0.3)' }} />
          <div style={{
            position: 'absolute', right: 0, top: 0, bottom: 0, width: 520,
            background: 'var(--card)', boxShadow: '-4px 0 24px rgba(87,35,243,0.12)',
            overflowY: 'auto'
          }}>
            <div style={{ padding: '24px 28px', borderBottom: '1px solid #f0ecff', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <h2 style={{ fontSize: 20, fontWeight: 700, color: 'var(--ink)' }}>{selected.name}</h2>
                <div style={{ fontSize: 13, color: 'var(--gray)', marginTop: 4 }}>{selected.website}</div>
              </div>
              <button onClick={() => setSelected(null)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <IconX size={20} />
              </button>
            </div>

            <div style={{ padding: '24px 28px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 24 }}>
                {[
                  { label: 'Secteur', value: selected.sector },
                  { label: 'Employés', value: selected.employee_count?.toLocaleString('fr') || '' },
                  { label: 'Contacts', value: String(selected.contacts) },
                ].map(info => (
                  <div key={info.label} style={{ background: '#faf8ff', borderRadius: 8, padding: '12px 16px' }}>
                    <div style={{ fontSize: 11, color: 'var(--gray)', marginBottom: 4 }}>{info.label}</div>
                    <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--ink)' }}>{info.value}</div>
                  </div>
                ))}
              </div>

              <div style={{ marginBottom: 24 }}>
                <h3 style={{ fontSize: 14, fontWeight: 700, color: 'var(--ink)', marginBottom: 12 }}>Contacts liés</h3>
                {(COMPANY_CONTACTS[selected.id] || []).map((c, i) => (
                  <div key={i} style={{
                    display: 'flex', alignItems: 'center', gap: 10,
                    padding: '10px 12px', borderRadius: 8, marginBottom: 6, background: '#faf8ff'
                  }}>
                    <div style={{
                      width: 30, height: 30, borderRadius: '50%', background: 'var(--sg-l)',
                      color: 'var(--sg-d)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontWeight: 700, fontSize: 10
                    }}>{c.split(' ').map((p: string) => p[0]).join('').substring(0, 2).toUpperCase()}</div>
                    <span style={{ fontSize: 13 }}>{c}</span>
                  </div>
                ))}
              </div>

              {currentIntel && (
                <div style={{ background: 'linear-gradient(135deg, #faf5ff 0%, #f0ebff 100%)', borderRadius: 12, padding: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                    <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--sg-d)' }}>Intelligence IA</h3>
                    <button onClick={handleRefresh} disabled={refreshing} style={{
                      background: 'var(--sg)', color: '#fff', border: 'none', borderRadius: 6,
                      padding: '6px 12px', fontSize: 12, fontWeight: 600, cursor: 'pointer',
                      display: 'flex', alignItems: 'center', gap: 6
                    }}>
                      <IconRefresh size={13} />
                      {refreshing ? 'Actualisation...' : 'Actualiser'}
                    </button>
                  </div>

                  <div style={{ marginBottom: 16 }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--gray)', marginBottom: 8, textTransform: 'uppercase' }}>Stack technique</div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                      {currentIntel.stack.map((s: string) => (
                        <span key={s} style={{ background: '#fff', border: '1px solid #ddd3fd', color: 'var(--sg-d)', padding: '3px 10px', borderRadius: 6, fontSize: 12 }}>{s}</span>
                      ))}
                    </div>
                  </div>

                  <div style={{ marginBottom: 16 }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--gray)', marginBottom: 8, textTransform: 'uppercase' }}>Signaux recrutement</div>
                    {currentIntel.job_signals.map((s: string, i: number) => (
                      <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 6 }}>
                        <span style={{ color: 'var(--sg)', flexShrink: 0 }}>•</span>
                        <span style={{ fontSize: 13, color: 'var(--ink)' }}>{s}</span>
                      </div>
                    ))}
                  </div>

                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--gray)', marginBottom: 8, textTransform: 'uppercase' }}>Analyse Saegus</div>
                    <p style={{ fontSize: 13, lineHeight: 1.6, color: 'var(--ink)' }}>{currentIntel.summary}</p>
                  </div>

                  <div style={{ marginTop: 12, fontSize: 11, color: 'var(--gray)' }}>
                    Dernière analyse: {new Date(currentIntel.last_scraped_at).toLocaleDateString('fr-FR')}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
