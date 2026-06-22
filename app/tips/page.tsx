'use client'
import { useState } from 'react'
import Topbar from '@/components/Topbar'
import { IconHeart, IconHeartFilled, IconPlus, IconX } from '@tabler/icons-react'
import toast from 'react-hot-toast'
import { TipCategory } from '@/lib/types'

const CATEGORY_COLORS: Record<TipCategory, { bg: string; text: string }> = {
  'Approche': { bg: '#dbeafe', text: '#1d4ed8' },
  'Outil': { bg: '#d1fae5', text: '#059669' },
  'Ciblage': { bg: '#fef3c7', text: '#d97706' },
  'Secteur': { bg: '#fce7f3', text: '#be185d' },
  'Message': { bg: '#ede9fe', text: '#7c3aed' },
}

const MOCK_TIPS = [
  { id: '1', author: 'Julie Armand', author_initials: 'JA', category: 'Message' as TipCategory, content: 'Un message de 3 lignes max surperforme toujours les messages longs sur LinkedIn.', upvotes: 15, user_has_voted: false, created_at: '2024-01-05' },
  { id: '2', author: 'Ryan El Aroud', author_initials: 'RE', category: 'Approche' as TipCategory, content: "Commencer par mentionner une actualité récente de l'entreprise augmente le taux de réponse de 40%.", upvotes: 12, user_has_voted: false, created_at: '2024-01-08' },
  { id: '3', author: 'Ryan El Aroud', author_initials: 'RE', category: 'Outil' as TipCategory, content: 'LinkedIn Sales Navigator permet de filtrer par changement de poste récent — ciblez les nouvelles nominations.', upvotes: 8, user_has_voted: false, created_at: '2024-01-10' },
  { id: '4', author: 'Lina Driss', author_initials: 'LD', category: 'Ciblage' as TipCategory, content: 'Les DSI du secteur énergie sont très réceptifs aux sujets de data gouvernance post-transition énergétique.', upvotes: 6, user_has_voted: false, created_at: '2024-01-12' },
  { id: '5', author: 'Julie Armand', author_initials: 'JA', category: 'Secteur' as TipCategory, content: 'Le secteur automobile est en pleine transformation data — ciblez les équipes Connected Car et Manufacturing Analytics.', upvotes: 9, user_has_voted: false, created_at: '2024-01-14' },
]

const ALL_CATEGORIES: TipCategory[] = ['Approche', 'Outil', 'Ciblage', 'Secteur', 'Message']

export default function Tips() {
  const [tips, setTips] = useState(MOCK_TIPS)
  const [categoryFilter, setCategoryFilter] = useState<TipCategory | ''>('')
  const [sortBy, setSortBy] = useState<'votes' | 'date'>('votes')
  const [showForm, setShowForm] = useState(false)
  const [newTip, setNewTip] = useState({ category: 'Approche' as TipCategory, content: '' })

  function handleVote(id: string) {
    setTips(prev => prev.map(t => {
      if (t.id !== id) return t
      if (t.user_has_voted) return { ...t, upvotes: t.upvotes - 1, user_has_voted: false }
      return { ...t, upvotes: t.upvotes + 1, user_has_voted: true }
    }))
  }

  function handlePublish() {
    if (!newTip.content.trim()) return
    const t = {
      id: String(Date.now()),
      author: 'Ryan El Aroud', author_initials: 'RE',
      category: newTip.category, content: newTip.content,
      upvotes: 0, user_has_voted: false,
      created_at: new Date().toISOString().split('T')[0]
    }
    setTips(prev => [t, ...prev])
    setNewTip({ category: 'Approche', content: '' })
    setShowForm(false)
    toast.success('Tip publié !')
  }

  const filtered = tips
    .filter(t => !categoryFilter || t.category === categoryFilter)
    .sort((a, b) => sortBy === 'votes' ? b.upvotes - a.upvotes : new Date(b.created_at).getTime() - new Date(a.created_at).getTime())

  return (
    <div>
      <Topbar title="Tips & Bonnes pratiques">
        <button onClick={() => setShowForm(true)} style={{
          background: 'var(--sg)', color: '#fff', border: 'none', borderRadius: 8,
          padding: '9px 16px', fontWeight: 600, fontSize: 14, cursor: 'pointer',
          display: 'flex', alignItems: 'center', gap: 6
        }}>
          <IconPlus size={16} /> Partager un tip
        </button>
      </Topbar>

      <div style={{ padding: '24px 32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24, flexWrap: 'wrap' }}>
          <button onClick={() => setCategoryFilter('')} style={{
            padding: '6px 14px', borderRadius: 20, border: 'none',
            background: !categoryFilter ? 'var(--sg)' : '#f3f0ff',
            color: !categoryFilter ? '#fff' : 'var(--sg)',
            fontWeight: 600, fontSize: 13, cursor: 'pointer'
          }}>Tous</button>
          {ALL_CATEGORIES.map(cat => (
            <button key={cat} onClick={() => setCategoryFilter(cat === categoryFilter ? '' : cat)} style={{
              padding: '6px 14px', borderRadius: 20, border: 'none',
              background: categoryFilter === cat ? 'var(--sg)' : CATEGORY_COLORS[cat].bg,
              color: categoryFilter === cat ? '#fff' : CATEGORY_COLORS[cat].text,
              fontWeight: 600, fontSize: 13, cursor: 'pointer'
            }}>{cat}</button>
          ))}
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
            {(['votes', 'date'] as const).map(s => (
              <button key={s} onClick={() => setSortBy(s)} style={{
                padding: '6px 14px', borderRadius: 6, border: '1px solid #e8e4f5',
                background: sortBy === s ? 'var(--sg-l)' : 'transparent',
                color: sortBy === s ? 'var(--sg-d)' : 'var(--gray)',
                fontWeight: 600, fontSize: 12, cursor: 'pointer'
              }}>{s === 'votes' ? 'Par votes' : 'Par date'}</button>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {filtered.map(tip => {
            const colors = CATEGORY_COLORS[tip.category]
            return (
              <div key={tip.id} style={{
                background: 'var(--card)', borderRadius: 16, padding: '20px 24px',
                border: '1px solid #f0ecff', boxShadow: '0 1px 4px rgba(87,35,243,0.06)',
                display: 'flex', gap: 20
              }}>
                <button onClick={() => handleVote(tip.id)} style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
                  color: tip.user_has_voted ? '#ef4444' : 'var(--gray)',
                  padding: '4px 8px', borderRadius: 8, flexShrink: 0
                }}>
                  {tip.user_has_voted ? <IconHeartFilled size={20} /> : <IconHeart size={20} />}
                  <span style={{ fontSize: 14, fontWeight: 700 }}>{tip.upvotes}</span>
                </button>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                    <span style={{
                      background: colors.bg, color: colors.text,
                      padding: '3px 10px', borderRadius: 20, fontSize: 12, fontWeight: 600
                    }}>{tip.category}</span>
                    {tip.user_has_voted && <span style={{ fontSize: 11, color: '#ef4444', fontWeight: 600 }}>Voté</span>}
                  </div>
                  <p style={{ fontSize: 15, color: 'var(--ink)', lineHeight: 1.6, marginBottom: 12 }}>{tip.content}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{
                      width: 26, height: 26, borderRadius: '50%', background: 'var(--sg-l)',
                      color: 'var(--sg-d)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontWeight: 700, fontSize: 9
                    }}>{tip.author_initials}</div>
                    <span style={{ fontSize: 12, color: 'var(--gray)' }}>{tip.author}</span>
                    <span style={{ fontSize: 12, color: '#ccc' }}>•</span>
                    <span style={{ fontSize: 12, color: 'var(--gray)' }}>{new Date(tip.created_at).toLocaleDateString('fr-FR')}</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {showForm && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={() => setShowForm(false)} style={{ position: 'absolute', inset: 0, background: 'rgba(18,10,40,0.4)' }} />
          <div style={{
            position: 'relative', background: 'var(--card)', borderRadius: 16, padding: 32,
            width: 480, boxShadow: '0 20px 60px rgba(87,35,243,0.2)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
              <h2 style={{ fontSize: 18, fontWeight: 700 }}>Partager un tip</h2>
              <button onClick={() => setShowForm(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <IconX size={20} />
              </button>
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 13, fontWeight: 600, marginBottom: 6, display: 'block' }}>Catégorie</label>
              <select value={newTip.category} onChange={e => setNewTip(p => ({ ...p, category: e.target.value as TipCategory }))} style={{
                width: '100%', padding: '9px 12px', borderRadius: 8, border: '1px solid #e8e4f5', fontSize: 14
              }}>
                {ALL_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div style={{ marginBottom: 20 }}>
              <label style={{ fontSize: 13, fontWeight: 600, marginBottom: 6, display: 'block' }}>Contenu</label>
              <textarea value={newTip.content} onChange={e => setNewTip(p => ({ ...p, content: e.target.value }))}
                placeholder="Partagez votre tip de prospection..." rows={4} style={{
                  width: '100%', padding: '9px 12px', borderRadius: 8, border: '1px solid #e8e4f5',
                  fontSize: 14, resize: 'vertical', outline: 'none'
                }} />
            </div>
            <button onClick={handlePublish} style={{
              width: '100%', background: 'var(--sg)', color: '#fff', border: 'none',
              borderRadius: 8, padding: '12px', fontWeight: 700, fontSize: 15, cursor: 'pointer'
            }}>Publier</button>
          </div>
        </div>
      )}
    </div>
  )
}
