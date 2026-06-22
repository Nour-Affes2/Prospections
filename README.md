# Prospection Saegus

Application web de suivi des prospects pour l'équipe commerciale Saegus — cabinet de conseil en data & IA.

## Stack
- **Frontend** : Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Backend** : Supabase (Postgres + Auth + RLS)
- **IA** : API Anthropic (claude-sonnet-4-6)

## Setup

### 1. Supabase
1. Créer un projet sur [supabase.com](https://supabase.com)
2. Dans l'éditeur SQL de Supabase, exécuter `supabase/migrations/001_schema.sql`
3. Puis exécuter `supabase/seed.sql` pour les données de démonstration
4. Copier `.env.local.example` → `.env.local` et remplir les variables

### 2. Lancer en local
```bash
npm install
npm run dev
```
Ouvrir [http://localhost:3000](http://localhost:3000)

### 3. Suggestions IA
Ajouter votre clé API Anthropic dans `.env.local` :
```
ANTHROPIC_API_KEY=sk-ant-...
```

## Prochaines étapes

### Vrai scraping intelligence entreprises
- Intégrer **Firecrawl** pour scraper les sites web + pages emploi (LinkedIn Jobs, Welcome to the Jungle)
- Parser les offres pour détecter la stack tech (Databricks, dbt, Snowflake, Spark...)
- Utiliser l'API **Pappers.fr** pour récupérer le CA (indicateur de budget data)
- Passer le contenu à Claude pour une extraction JSON structurée
- Stocker dans `companies.ai_intel` et planifier un refresh bi-mensuel

### Relances automatiques via n8n
- Workflow n8n : détecter les contacts sans interaction depuis X jours
- Générer automatiquement un message de relance via l'API Anthropic
- Notifier le consultant responsable (email ou Slack)
- La structure des `interactions` est déjà en place

### Authentification
- Activer la vraie auth Supabase (le RLS est déjà configuré)
- Page de login avec magic link ou OAuth Google
- Middleware Next.js pour protéger les routes

### Notifications push
- Utiliser Supabase Realtime pour les événements temps réel
- Web Push API pour les notifications navigateur
