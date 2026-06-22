'use client'
import { useState } from 'react'
import Topbar from '@/components/Topbar'
import { ContactStatus } from '@/lib/types'
import {
  DndContext, DragEndEvent, DragOverlay, DragStartEvent,
  PointerSensor, useSensor, useSensors, closestCorners
} from '@dnd-kit/core'
import { SortableContext, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { IconLayoutKanban, IconLayoutList, IconSearch } from '@tabler/icons-react'
import toast from 'react-hot-toast'

const STATUS_COLORS: Record<ContactStatus, { bg: string; text: string }> = {
  'À démarcher': { bg: '#f3f4f6', text: '#6b7280' },
  'Contacté': { bg: '#dbeafe', text: '#1d4ed8' },
  'En discussion': { bg: '#fef3c7', text: '#d97706' },
  'RDV planifié': { bg: '#d1fae5', text: '#059669' },
  'Transmis': { bg: '#ede9fe', text: '#7c3aed' },
  'Perdu': { bg: '#fee2e2', text: '#dc2626' },
}

const ALL_STATUSES: ContactStatus[] = ['À démarcher', 'Contacté', 'En discussion', 'RDV planifié', 'Transmis', 'Perdu']

const MOCK_CONTACTS = [
  { id: '1', full_name: 'Marie Dupont', role: 'CDO', company: 'Renault Group', sector: 'Automobile', status: 'En discussion' as ContactStatus, owner: 'RE', owner_name: 'Ryan El Aroud' },
  { id: '2', full_name: 'Thomas Bernard', role: 'Data Engineer Lead', company: 'EDF', sector: 'Énergie', status: 'Contacté' as ContactStatus, owner: 'RE', owner_name: 'Ryan El Aroud' },
  { id: '3', full_name: 'Sophie Laurent', role: 'CISO', company: 'LVMH', sector: 'Luxe', status: 'RDV planifié' as ContactStatus, owner: 'RE', owner_name: 'Ryan El Aroud' },
  { id: '4', full_name: 'Jean-Pierre Moreau', role: 'DSI', company: 'Stellantis', sector: 'Automobile', status: 'À démarcher' as ContactStatus, owner: 'RE', owner_name: 'Ryan El Aroud' },
  { id: '5', full_name: 'Camille Rousseau', role: 'Head of AI', company: 'Engie', sector: 'Énergie', status: 'Transmis' as ContactStatus, owner: 'RE', owner_name: 'Ryan El Aroud' },
  { id: '6', full_name: 'Alexandre Martin', role: 'VP Data', company: 'Renault Group', sector: 'Automobile', status: 'En discussion' as ContactStatus, owner: 'LD', owner_name: 'Lina Driss' },
  { id: '7', full_name: 'Isabelle Chen', role: 'Data Scientist', company: 'Engie', sector: 'Énergie', status: 'Contacté' as ContactStatus, owner: 'LD', owner_name: 'Lina Driss' },
  { id: '8', full_name: 'Marc Leroy', role: 'CDO', company: 'Stellantis', sector: 'Automobile', status: 'À démarcher' as ContactStatus, owner: 'LD', owner_name: 'Lina Driss' },
  { id: '9', full_name: 'Nathalie Petit', role: 'Directrice Innovation', company: 'LVMH', sector: 'Luxe', status: 'RDV planifié' as ContactStatus, owner: 'LD', owner_name: 'Lina Driss' },
  { id: '10', full_name: 'Pierre Dumont', role: 'Head of Data Platform', company: 'EDF', sector: 'Énergie', status: 'En discussion' as ContactStatus, owner: 'RE', owner_name: 'Ryan El Aroud' },
  { id: '11', full_name: 'Léa Fontaine', role: 'Analytics Manager', company: 'Renault Group', sector: 'Automobile', status: 'Contacté' as ContactStatus, owner: 'LD', owner_name: 'Lina Driss' },
  { id: '12', full_name: 'Hugo Garcin', role: 'Data Architect', company: 'Stellantis', sector: 'Automobile', status: 'Perdu' as ContactStatus, owner: 'RE', owner_name: 'Ryan El Aroud' },
]

type MockContact = typeof MOCK_CONTACTS[0]

function SortableCard({ contact }: { contact: MockContact }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: contact.id })
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  }
  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <div style={{
        background: 'var(--card)', borderRadius: 8, padding: '12px',
        border: '1px solid #f0ecff', cursor: 'grab', marginBottom: 8,
        boxShadow: '0 1px 4px rgba(87,35,243,0.06)'
      }}>
        <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--ink)', marginBottom: 2 }}>{contact.full_name}</div>
        <div style={{ fontSize: 11, color: 'var(--gray)', marginBottom: 8 }}>{contact.role} · {contact.company}</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 11, color: 'var(--gray)' }}>{contact.sector}</span>
          <div style={{
            width: 22, height: 22, borderRadius: '50%', background: 'var(--sg-l)',
            color: 'var(--sg-d)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 700, fontSize: 9
          }}>{contact.owner}</div>
        </div>
      </div>
    </div>
  )
}

export default function AllContacts() {
  const [contacts, setContacts] = useState(MOCK_CONTACTS)
  const [view, setView] = useState<'table' | 'kanban'>('table')
  const [search, setSearch] = useState('')
  const [activeId, setActiveId] = useState<string | null>(null)

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 8 } }))

  const filtered = contacts.filter(c =>
    c.full_name.toLowerCase().includes(search.toLowerCase()) ||
    c.company.toLowerCase().includes(search.toLowerCase())
  )

  function handleDragStart(event: DragStartEvent) {
    setActiveId(event.active.id as string)
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (!over) { setActiveId(null); return }
    const overId = over.id as string
    if (ALL_STATUSES.includes(overId as ContactStatus)) {
      setContacts(prev => prev.map(c => c.id === active.id ? { ...c, status: overId as ContactStatus } : c))
      toast.success('Statut mis à jour !')
    }
    setActiveId(null)
  }

  const activeContact = contacts.find(c => c.id === activeId)

  return (
    <div>
      <Topbar title="Tous les contacts">
        <div style={{ display: 'flex', border: '1px solid #e8e4f5', borderRadius: 8, overflow: 'hidden' }}>
          {[
            { v: 'table', icon: <IconLayoutList size={16} /> },
            { v: 'kanban', icon: <IconLayoutKanban size={16} /> },
          ].map(({ v, icon }) => (
            <button key={v} onClick={() => setView(v as 'table' | 'kanban')} style={{
              padding: '7px 12px', background: view === v ? 'var(--sg)' : 'transparent',
              color: view === v ? '#fff' : 'var(--gray)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center'
            }}>{icon}</button>
          ))}
        </div>
      </Topbar>

      <div style={{ padding: '24px 32px' }}>
        <div style={{ marginBottom: 20 }}>
          <div style={{ position: 'relative', maxWidth: 400 }}>
            <IconSearch size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--gray)' }} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Rechercher..."
              style={{ width: '100%', padding: '9px 12px 9px 36px', borderRadius: 8, border: '1px solid #e8e4f5', fontSize: 14, outline: 'none' }} />
          </div>
        </div>

        {view === 'table' ? (
          <div style={{ background: 'var(--card)', borderRadius: 12, border: '1px solid #f0ecff', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#faf8ff' }}>
                  {['Contact', 'Rôle', 'Statut', 'Secteur', 'Commercial', 'Actions'].map(h => (
                    <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: 12, fontWeight: 600, color: 'var(--gray)', borderBottom: '1px solid #f0ecff' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((c, i) => (
                  <tr key={c.id} style={{ borderBottom: i < filtered.length - 1 ? '1px solid #f8f6ff' : 'none' }}>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{
                          width: 32, height: 32, borderRadius: '50%', background: 'var(--sg-l)',
                          color: 'var(--sg-d)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontWeight: 700, fontSize: 12
                        }}>{c.full_name.split(' ').map(p => p[0]).join('').substring(0, 2).toUpperCase()}</div>
                        <div>
                          <div style={{ fontWeight: 600, fontSize: 14 }}>{c.full_name}</div>
                          <div style={{ fontSize: 12, color: 'var(--gray)' }}>{c.company}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '14px 16px', fontSize: 13, color: 'var(--gray)' }}>{c.role}</td>
                    <td style={{ padding: '14px 16px' }}>
                      <span style={{
                        background: STATUS_COLORS[c.status].bg, color: STATUS_COLORS[c.status].text,
                        padding: '3px 10px', borderRadius: 20, fontSize: 12, fontWeight: 600
                      }}>{c.status}</span>
                    </td>
                    <td style={{ padding: '14px 16px', fontSize: 13, color: 'var(--gray)' }}>{c.sector}</td>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{
                          width: 28, height: 28, borderRadius: '50%', background: 'var(--sg-l)',
                          color: 'var(--sg-d)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontWeight: 700, fontSize: 10
                        }}>{c.owner}</div>
                        <span style={{ fontSize: 12, color: 'var(--gray)' }}>{c.owner_name}</span>
                      </div>
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      <button style={{
                        background: 'var(--sg-l)', color: 'var(--sg-d)', border: 'none',
                        borderRadius: 6, padding: '5px 10px', fontSize: 12, fontWeight: 600, cursor: 'pointer'
                      }}>Voir</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <DndContext sensors={sensors} collisionDetection={closestCorners} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
            <div style={{ display: 'flex', gap: 16, overflowX: 'auto', paddingBottom: 16 }}>
              {ALL_STATUSES.map(status => {
                const cols = filtered.filter(c => c.status === status)
                const colors = STATUS_COLORS[status]
                return (
                  <div key={status} id={status} style={{
                    minWidth: 220, flexShrink: 0, background: '#faf8ff',
                    borderRadius: 12, padding: '12px', border: '1px solid #f0ecff'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                      <span style={{
                        background: colors.bg, color: colors.text,
                        padding: '3px 10px', borderRadius: 20, fontSize: 12, fontWeight: 600
                      }}>{status}</span>
                      <span style={{ fontSize: 12, color: 'var(--gray)' }}>{cols.length}</span>
                    </div>
                    <SortableContext items={cols.map(c => c.id)} strategy={verticalListSortingStrategy}>
                      {cols.map(c => <SortableCard key={c.id} contact={c} />)}
                    </SortableContext>
                  </div>
                )
              })}
            </div>
            <DragOverlay>
              {activeContact && (
                <div style={{
                  background: 'var(--card)', borderRadius: 8, padding: '12px',
                  border: '1px solid #e0d8ff', boxShadow: '0 8px 24px rgba(87,35,243,0.2)',
                  cursor: 'grabbing', width: 220
                }}>
                  <div style={{ fontWeight: 600, fontSize: 13 }}>{activeContact.full_name}</div>
                  <div style={{ fontSize: 11, color: 'var(--gray)' }}>{activeContact.company}</div>
                </div>
              )}
            </DragOverlay>
          </DndContext>
        )}
      </div>
    </div>
  )
}
