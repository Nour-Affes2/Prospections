import { NextRequest, NextResponse } from 'next/server'

const MOCK_INTEL_BY_SECTOR: Record<string, { stack: string[]; tools: string[]; job_signals: string[]; summary: string; last_scraped_at: string }> = {
  'Automobile': {
    stack: ['Azure Synapse', 'Databricks', 'Python', 'Power BI', 'Kafka'],
    tools: ['Jira', 'Confluence', 'GitLab'],
    job_signals: ['Recherche Data Engineer Senior pour équipe Connected Car', 'Offre MLOps Engineer — manufacturing analytics', '3 postes Data Analyst ouverts Q1 2024'],
    summary: 'Forte activité data autour de la transformation véhicule connecté. Budget data en hausse de 30% vs 2023.',
    last_scraped_at: new Date().toISOString()
  },
  'Énergie': {
    stack: ['AWS', 'Spark', 'dbt', 'Tableau', 'PostgreSQL'],
    tools: ['ServiceNow', 'SAP', 'Teams'],
    job_signals: ['CDO nouvellement nommé en janvier 2024', 'Recherche consultant Data Governance', 'Programme de modernisation SI 2024-2026'],
    summary: 'Transition énergétique crée une forte demande en data engineering et IA prédictive.',
    last_scraped_at: new Date().toISOString()
  },
  'Luxe': {
    stack: ['GCP', 'BigQuery', 'Looker', 'Python', 'Vertex AI'],
    tools: ['Salesforce', 'Adobe Analytics', 'Figma'],
    job_signals: ['Head of Data Science recruté récemment', 'Expansion data en Asie-Pacifique', 'Budget IA générative alloué pour 2024'],
    summary: 'Stratégie data centrée sur la personnalisation client et la supply chain.',
    last_scraped_at: new Date().toISOString()
  }
}

export async function POST(req: NextRequest) {
  const { sector } = await req.json()
  await new Promise(r => setTimeout(r, 2000))
  const intel = MOCK_INTEL_BY_SECTOR[sector] || MOCK_INTEL_BY_SECTOR['Automobile']
  return NextResponse.json({ intel })
}
