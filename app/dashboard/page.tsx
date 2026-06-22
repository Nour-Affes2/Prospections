'use client'
import Topbar from '@/components/Topbar'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts'

const METRICS = [
  { label: 'Total contacts', value: 47, color: 'var(--sg)' },
  { label: 'RDV ce mois', value: 8, color: '#059669' },
  { label: 'Taux conversion', value: '17%', color: '#d97706' },
  { label: 'Campagnes actives', value: 2, color: '#7c3aed' },
]

const SECTOR_DATA = [
  { name: 'Automobile', contacts: 15 },
  { name: 'Énergie', contacts: 12 },
  { name: 'Luxe', contacts: 8 },
  { name: 'Finance', contacts: 7 },
  { name: 'Industrie', contacts: 5 },
]

const PIPELINE_DATA = [
  { name: 'À démarcher', value: 18, color: '#6b7280' },
  { name: 'Contacté', value: 12, color: '#1d4ed8' },
  { name: 'En discussion', value: 8, color: '#d97706' },
  { name: 'RDV planifié', value: 5, color: '#059669' },
  { name: 'Transmis', value: 3, color: '#7c3aed' },
  { name: 'Perdu', value: 1, color: '#dc2626' },
]

const CONSULTANT_DATA = [
  { name: 'Ryan', contactes: 18, rdv: 4 },
  { name: 'Lina', contactes: 14, rdv: 3 },
  { name: 'Julie', contactes: 15, rdv: 8 },
]

const CAMPAIGNS = [
  { name: 'Automobile Q1 2024', rdv: 5, target: 30, sector: 'Automobile' },
  { name: 'Énergie & Utilities', rdv: 3, target: 20, sector: 'Énergie' },
]

export default function Dashboard() {
  return (
    <div>
      <Topbar title="Dashboard" />
      <div style={{ padding: '24px 32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 28 }}>
          {METRICS.map(m => (
            <div key={m.label} style={{
              background: 'var(--card)', borderRadius: 12, padding: '20px 24px',
              boxShadow: '0 1px 4px rgba(87,35,243,0.07)', border: '1px solid #f0ecff'
            }}>
              <div style={{ fontSize: 32, fontWeight: 800, color: m.color }}>{m.value}</div>
              <div style={{ fontSize: 13, color: 'var(--gray)', marginTop: 4 }}>{m.label}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
          <div style={{ background: 'var(--card)', borderRadius: 16, padding: '24px', border: '1px solid #f0ecff' }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--ink)', marginBottom: 20 }}>Contacts par secteur</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={SECTOR_DATA} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#f0ecff" />
                <XAxis type="number" tick={{ fontSize: 12, fill: '#635c72' }} />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 12, fill: '#635c72' }} width={80} />
                <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #f0ecff', fontSize: 13 }} />
                <Bar dataKey="contacts" fill="#5723f3" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div style={{ background: 'var(--card)', borderRadius: 16, padding: '24px', border: '1px solid #f0ecff' }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--ink)', marginBottom: 20 }}>Pipeline par statut</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={PIPELINE_DATA} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                  {PIPELINE_DATA.map((entry, index) => <Cell key={index} fill={entry.color} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #f0ecff', fontSize: 13 }} />
                <Legend formatter={(value) => <span style={{ fontSize: 11, color: '#635c72' }}>{value}</span>} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <div style={{ background: 'var(--card)', borderRadius: 16, padding: '24px', border: '1px solid #f0ecff' }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--ink)', marginBottom: 20 }}>Performance par consultant</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={CONSULTANT_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0ecff" />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#635c72' }} />
                <YAxis tick={{ fontSize: 12, fill: '#635c72' }} />
                <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #f0ecff', fontSize: 13 }} />
                <Bar dataKey="contactes" name="Contactés" fill="#997cee" radius={[4, 4, 0, 0]} />
                <Bar dataKey="rdv" name="RDV" fill="#5723f3" radius={[4, 4, 0, 0]} />
                <Legend formatter={(value) => <span style={{ fontSize: 11, color: '#635c72' }}>{value}</span>} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div style={{ background: 'var(--card)', borderRadius: 16, padding: '24px', border: '1px solid #f0ecff' }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--ink)', marginBottom: 20 }}>Campagnes actives</h3>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  {['Campagne', 'Secteur', 'RDV / Objectif'].map(h => (
                    <th key={h} style={{ fontSize: 11, fontWeight: 600, color: 'var(--gray)', textAlign: 'left', paddingBottom: 12, textTransform: 'uppercase' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {CAMPAIGNS.map((c, i) => (
                  <tr key={i}>
                    <td style={{ padding: '12px 0', fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>{c.name}</td>
                    <td style={{ padding: '12px 8px', fontSize: 12, color: 'var(--gray)' }}>{c.sector}</td>
                    <td style={{ padding: '12px 0' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{ flex: 1, height: 6, background: '#f0ecff', borderRadius: 3 }}>
                          <div style={{ height: '100%', width: `${(c.rdv/c.target)*100}%`, background: 'var(--sg)', borderRadius: 3 }} />
                        </div>
                        <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--sg)', whiteSpace: 'nowrap' }}>{c.rdv}/{c.target}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
