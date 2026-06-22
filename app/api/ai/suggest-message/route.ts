import Anthropic from '@anthropic-ai/sdk'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  const { contact_name, role, company_name, sector, notes } = await req.json()

  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

  const message = await client.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 300,
    system: `Tu es un assistant commercial expert pour Saegus, cabinet de conseil en data & IA. Tu génères des suggestions de premier message de prospection LinkedIn ou email. Le message doit être :
- Court (3-5 phrases max)
- Personnalisé au rôle et secteur du prospect
- Ancré dans un contexte data/IA concret et pertinent pour leur secteur
- Professionnel mais humain, jamais générique
Réponds uniquement avec le texte du message, sans guillemets ni explication.`,
    messages: [{
      role: 'user',
      content: `Génère un message de prospection pour : ${contact_name}, ${role} chez ${company_name} (secteur: ${sector}). Notes: ${notes || 'aucune'}`
    }]
  })

  const suggestion = message.content[0].type === 'text' ? message.content[0].text : ''
  return NextResponse.json({ suggestion })
}
