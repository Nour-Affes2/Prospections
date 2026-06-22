'use client'
import { useState } from 'react'
import Topbar from '@/components/Topbar'
import { ContactStatus } from '@/lib/types'
import { IconSearch, IconSparkles, IconPlus, IconX, IconEye, IconEyeOff } from '@tabler/icons-react'
import toast from 'react-hot-toast'

const STATUS_COLORS: Record<ContactStatus, { bg: string; text: string }> = {
  'À démarcher': { bg: '#f3f4f6', text: '#6b7280' },
  'Contacté': { bg: '#dbeafe', text: '#1d4ed8' },
  'En discussion': { bg: '#fef3c7', text: '#d97706' },
  'RDV planifié': { bg: '#d1fae5', text: '#059669' },
  'Transmis': { bg: '#ede9fe', text: '#7c3aed' },
  'Perdu': { bg: '#fee2e2', text: '#dc2626' },
}

const MOCK_CONTACTS = [
  { id: '1', full_name: 'Marie Dupont', role: 'CDO', company: 'Renault Group', sector: 'Automobile', status: 'En discussion' as ContactStatus, is_shared: true, notes: 'Très intéressée par notre offre Data Mesh', ai_message_suggestion: '' },
  { id: '2', full_name: 'Thomas Bernard', role: 'Data Engineer Lead', company: 'EDF', sector: 'Énergie', status: 'Contacté' as ContactStatus, is_shared: false, notes: 'A répondu positivement sur LinkedIn', ai_message_suggestion: '' },
  { id: '3', full_name: 'Sophie Laurent', role: 'CISO', company: 'LVMH', sector: 'Luxe', status: 'RDV planifié' as ContactStatus, is_shared: true, notes: 'RDV Teams le 15/01', ai_message_suggestion: '' },
  { id: '4', full_name: 'Jean-Pierre Moreau', role: 'DSI', company: 'Stellantis', sector: 'Automobile', status: 'À démarcher' as ContactStatus, is_shared: false, notes: '', ai_message_suggestion: '' },
  { id: '5', full_name: 'Camille Rousseau', role: 'Head of AI', company: 'Engie', sector: 'Énergie', status: 'Transmis' as ContactStatus, is_shared: true, notes: 'Transmis à Julie pour closing', ai_message_suggestion: '' },
  { id: '6', full_name: 'Alexandre Martin', role: 'VP Data', company: 'Renault Group', sector: 'Automobile', status: 'En discussion' as ContactStatus, is_shared: true, notes: 'Intéressé par formation MLOps', ai_message_suggestion: '' },
  { id: '7', full_name: 'Isabelle Chen', role: 'Data Scientist', company: 'Engie', sector: 'Énergie', status: 'Contacté' as ContactStatus, is_shared: false, notes: '', ai_message_suggestion: '' },
  { id: '8', full_name: 'Marc Leroy', role: 'CDO', company: 'Stellantis', sector: 'Automobile', status: 'À démarcher' as ContactStatus, is_shared: true, notes: 'Nouvelle nomination janvier 2024', ai_message_suggestion: '' },
  { id: '9', full_name: 'Nathalie Petit', role: 'Directrice Innovation', company: 'LVMH', sector: 'Luxe', status: 'RDV planifié' as ContactStatus, is_shared: true, notes: 'RDV en présentiel Paris 8e', ai_message_suggestion: '' },
  { id: '10', full_name: 'Pierre Dumont', role: 'Head of Data Platform', company: 'EDF', sector: 'Énergie', status: 'En discussion' as ContactStatus, is_shared: true, notes: 'Besoin urgent en gouvernance', ai_message_suggestion: '' },
  { id: '11', full_name: 'Léa Fontaine', role: 'Analytics Manager', company: 'Renault Group', sector: 'Automobile', status: 'Contacté' as ContactStatus, is_shared: false, notes: '', ai_message_suggestion: '' },
  { id: '12', full_name: 'Hugo Garcin', role: 'Data Architect', company: 'Stellantis', sector: 'Automobile', status: 'Perdu' as ContactStatus, is_shared: false, notes: 'A choisi un concurrent', ai_message_suggestion: '' },
]

function StatusPill({ status }: { status: ContactStatus }) {
  const colors = STATUS_COLORS[status]
  return (
    <span style={{
      background: colors.bg, color: colors.text,
      padding: '3px 10px', borderRadius: 20, fontSize: 12, fontWeight: 600, whiteSpace: 'nowrap'
    }}>{status}</span>
  )
}

function Avatar({ name }: { name: string }) {
  const initials = name.split(' ').map(p => p[0]).join('').substring(0, 2).toUpperCase()
  return (
    <div style={{
      width: 32, height: 32, borderRadius: '50%', background: 'var(--sg-l)',
      color: 'var(--sg-d)', display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontWeight: 700, fontSize: 12, flexShrink: 0
    }}>{initials}</div>
  )
}

export default function MesProspects() {
  const [contacts, setContacts] = useState(MOCK_CONTACTS)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [sectorFilter, setSectorFilter] = useState('')
  const [loadingAI, setLoadingAI] = useState<string | null>(null)
  const [showDrawer, setShowDrawer] = useState(false)
  const [showTransmitModal, setShowTransmitModal] = useState<string | null>(null)
  const [newContact, setNewContact] = useState({ full_name: '', role: '', company: '', sector: '', notes: '' })

  const metrics = [
    { label: 'Mes contacts', value: 12, color: 'var(--sg)' },
    { label: 'En discussion', value: 4, color: '#d97706' },
    { label: 'RDV ce mois', value: 2, color: '#059669' },
    { label: 'Transmis', value: 1, color: '#7c3aed' },
  ]

  const filtered = contacts.filter(c => {
    const matchSearch = c.full_name.toLowerCase().includes(search.toLowerCase()) ||
      c.company.toLowerCase().includes(search.toLowerCase())
    const matchStatus = !statusFilter || c.status === statusFilter
    const matchSector = !sectorFilter || c.sector === sectorFilter
    return matchSearch && matchStatus && matchSector
  })

  async function handleGenerateAI(contact: typeof MOCK_CONTACTS[0]) {
    setLoadingAI(contact.id)
    try {
      const res = await fetch('/api/ai/suggest-message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contact_name: contact.full_name,
          role: contact.role,
          company_name: contact.company,
          sector: contact.sector,
          notes: contact.notes
        })
      })
      const data = await res.json()
      setContacts(prev => prev.map(c => c.id === contact.id ? { ...c, ai_message_suggestion: data.suggestion } : c))
      toast.success('Suggestion générée !')
    } catch {
      toast.error('Erreur lors de la génération')
    }
    setLoadingAI(null)
  }

  function handleAddContact() {
    if (!newContact.full_name) return
    const c = {
      id: String(Date.now()),
      ...newContact,
      status: 'À démarcher' as ContactStatus,
      is_shared: false,
      ai_message_suggestion: ''
    }
    setContacts(prev => [c, ...prev])
    setNewContact({ full_name: '', role: '', company: '', sector: '', notes: '' })
    setShowDrawer(false)
    toast.success('Contact ajouté !')
  }

  return (
    <div>
      <Topbar title="Mes Prospects">
        <button onClick={() => setShowDrawer(true)} style={{
          background: 'var(--sg)', color: '#fff', border: 'none', borderRadius: 8,
          padding: '9px 16px', fontWeight: 600, fontSize: 14, cursor: 'pointer',
          display: 'flex', alignItems: 'center', gap: 6
        }}>
          <IconPlus size={16} /> Ajouter un contact
        </button>
      </Topbar>

      <div style={{ padding: '24px 32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 28 }}>
          {metrics.map(m => (
            <div key={m.label} style={{
              background: 'var(--card)', borderRadius: 12, padding: '20px 24px',
              boxShadow: '0 1px 4px rgba(87,35,243,0.07)', border: '1px solid #f0ecff'
            }}>
              <div style={{ fontSize: 28, fontWeight: 800, color: m.color }}>{m.value}</div>
              <div style={{ fontSize: 13, color: 'var(--gray)', marginTop: 4 }}>{m.label}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <IconSearch size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--gray)' }} />
            <input
              value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Rechercher un contact ou une entreprise..."
              style={{
                width: '100%', padding: '9px 12px 9px 36px', borderRadius: 8,
                border: '1px solid #e8e4f5', fontSize: 14, background: 'var(--card)',
                outline: 'none', color: 'var(--ink)'
              }}
            />
          </div>
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} style={{
            padding: '9px 12px', borderRadius: 8, border: '1px solid #e8e4f5',
            fontSize: 14, background: 'var(--card)', color: 'var(--ink)', cursor: 'pointer'
          }}>
            <option value="">Tous les statuts</option>
            {Object.keys(STATUS_COLORS).map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <select value={sectorFilter} onChange={e => setSectorFilter(e.target.value)} style={{
            padding: '9px 12px', borderRadius: 8, border: '1px solid #e8e4f5',
            fontSize: 14, background: 'var(--card)', color: 'var(--ink)', cursor: 'pointer'
          }}>
            <option value="">Tous les secteurs</option>
            {['Automobile', 'Énergie', 'Luxe'].map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div style={{ background: 'var(--card)', borderRadius: 12, border: '1px solid #f0ecff', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#faf8ff' }}>
                {['Contact', 'Rôle', 'Statut', 'Suggestion IA', 'Note', 'Visibilité', 'Actions'].map(h => (
                  <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: 12, fontWeight: 600, color: 'var(--gray)', borderBottom: '1px solid #f0ecff' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((c, i) => (
                <tr key={c.id} style={{ borderBottom: i < filtered.length - 1 ? '1px solid #f8f6ff' : 'none' }}>
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <Avatar name={c.full_name} />
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--ink)' }}>{c.full_name}</div>
                        <div style={{ fontSize: 12, color: 'var(--gray)' }}>{c.company}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '14px 16px', fontSize: 13, color: 'var(--gray)' }}>{c.role}</td>
                  <td style={{ padding: '14px 16px' }}><StatusPill status={c.status} /></td>
                  <td style={{ padding: '14px 16px', maxWidth: 220 }}>
                    {c.ai_message_suggestion ? (
                      <div style={{ fontSize: 12, color: 'var(--gray)', lineHeight: 1.4 }}>
                        {c.ai_message_suggestion.substring(0, 100)}...
                      </div>
                    ) : (
                      <button onClick={() => handleGenerateAI(c)} disabled={loadingAI === c.id} style={{
                        background: 'var(--sg-l)', color: 'var(--sg-d)', border: 'none',
                        borderRadius: 6, padding: '5px 10px', fontSize: 12, fontWeight: 600,
                        cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4
                      }}>
                        {loadingAI === c.id ? '...' : <><IconSparkles size={13} /> Générer</>}
                      </button>
                    )}
                  </td>
                  <td style={{ padding: '14px 16px', fontSize: 12, color: 'var(--gray)', maxWidth: 160 }}>
                    {c.notes || '—'}
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    {c.is_shared ? <IconEye size={16} style={{ color: 'var(--sg-m)' }} /> : <IconEyeOff size={16} style={{ color: '#ccc' }} />}
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    {c.status !== 'Transmis' && (
                      <button onClick={() => setShowTransmitModal(c.id)} style={{
                        background: 'var(--sg-l)', color: 'var(--sg-d)', border: 'none',
                        borderRadius: 6, padding: '5px 10px', fontSize: 12, fontWeight: 600, cursor: 'pointer'
                      }}>Transmettre</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: 40, color: 'var(--gray)' }}>Aucun contact trouvé</div>
          )}
        </div>
      </div>

      {showDrawer && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 200 }}>
          <div onClick={() => setShowDrawer(false)} style={{ position: 'absolute', inset: 0, background: 'rgba(18,10,40,0.3)' }} />
          <div style={{
            position: 'absolute', right: 0, top: 0, bottom: 0, width: 420,
            background: 'var(--card)', boxShadow: '-4px 0 24px rgba(87,35,243,0.12)',
            padding: 32, display: 'flex', flexDirection: 'column', gap: 20
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ fontSize: 18, fontWeight: 700 }}>Ajouter un contact</h2>
              <button onClick={() => setShowDrawer(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <IconX size={20} />
              </button>
            </div>
            {[
              { key: 'full_name', label: 'Nom complet', placeholder: 'ex: Marie Dupont' },
              { key: 'role', label: 'Rôle', placeholder: 'ex: CDO' },
              { key: 'company', label: 'Entreprise', placeholder: 'ex: Renault Group' },
              { key: 'sector', label: 'Secteur', placeholder: 'ex: Automobile' },
            ].map(f => (
              <div key={f.key}>
                <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)', marginBottom: 6, display: 'block' }}>{f.label}</label>
                <input
                  value={(newContact as Record<string, string>)[f.key]}
                  onChange={e => setNewContact(prev => ({ ...prev, [f.key]: e.target.value }))}
                  placeholder={f.placeholder}
                  style={{
                    width: '100%', padding: '9px 12px', borderRadius: 8,
                    border: '1px solid #e8e4f5', fontSize: 14, outline: 'none', color: 'var(--ink)'
                  }}
                />
              </div>
            ))}
            <div>
              <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)', marginBottom: 6, display: 'block' }}>Notes</label>
              <textarea
                value={newContact.notes}
                onChange={e => setNewContact(prev => ({ ...prev, notes: e.target.value }))}
                placeholder="Notes optionnelles..."
                rows={3}
                style={{
                  width: '100%', padding: '9px 12px', borderRadius: 8,
                  border: '1px solid #e8e4f5', fontSize: 14, outline: 'none',
                  resize: 'vertical', color: 'var(--ink)'
                }}
              />
            </div>
            <button onClick={handleAddContact} style={{
              background: 'var(--sg)', color: '#fff', border: 'none', borderRadius: 8,
              padding: '12px', fontWeight: 700, fontSize: 15, cursor: 'pointer', marginTop: 'auto'
            }}>Ajouter</button>
          </div>
        </div>
      )}

      {showTransmitModal && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={() => setShowTransmitModal(null)} style={{ position: 'absolute', inset: 0, background: 'rgba(18,10,40,0.4)' }} />
          <div style={{
            position: 'relative', background: 'var(--card)', borderRadius: 16,
            padding: 32, width: 400, boxShadow: '0 20px 60px rgba(87,35,243,0.2)'
          }}>
            <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20 }}>Transmettre le contact</h2>
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 13, fontWeight: 600, marginBottom: 6, display: 'block' }}>Manager</label>
              <select style={{
                width: '100%', padding: '9px 12px', borderRadius: 8,
                border: '1px solid #e8e4f5', fontSize: 14
              }}>
                <option>Julie Armand (Manager)</option>
              </select>
            </div>
            <div style={{ marginBottom: 20 }}>
              <label style={{ fontSize: 13, fontWeight: 600, marginBottom: 6, display: 'block' }}>Note</label>
              <textarea rows={3} placeholder="Raison de la transmission..." style={{
                width: '100%', padding: '9px 12px', borderRadius: 8,
                border: '1px solid #e8e4f5', fontSize: 14, resize: 'vertical'
              }} />
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              <button onClick={() => setShowTransmitModal(null)} style={{
                flex: 1, padding: '10px', borderRadius: 8, border: '1px solid #e8e4f5',
                background: 'none', cursor: 'pointer', fontSize: 14
              }}>Annuler</button>
              <button onClick={() => {
                setContacts(prev => prev.map(c => c.id === showTransmitModal ? { ...c, status: 'Transmis' as ContactStatus } : c))
                setShowTransmitModal(null)
                toast.success('Contact transmis !')
              }} style={{
                flex: 1, padding: '10px', borderRadius: 8, border: 'none',
                background: 'var(--sg)', color: '#fff', cursor: 'pointer', fontWeight: 600, fontSize: 14
              }}>Transmettre</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
