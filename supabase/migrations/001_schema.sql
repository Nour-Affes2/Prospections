CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  full_name TEXT NOT NULL,
  initials TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('consultant', 'manager', 'admin')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE companies (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  sector TEXT NOT NULL,
  website TEXT,
  linkedin_url TEXT,
  employee_count INTEGER,
  ai_intel JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE contacts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  full_name TEXT NOT NULL,
  role TEXT,
  company_id UUID REFERENCES companies(id),
  linkedin_url TEXT,
  email TEXT,
  status TEXT NOT NULL DEFAULT 'À démarcher' CHECK (status IN ('À démarcher', 'Contacté', 'En discussion', 'RDV planifié', 'Transmis', 'Perdu')),
  owner_id UUID REFERENCES profiles(id),
  is_shared BOOLEAN DEFAULT false,
  ai_message_suggestion TEXT,
  notes TEXT,
  last_interaction_at TIMESTAMPTZ,
  transmitted_to UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE interactions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  contact_id UUID REFERENCES contacts(id) ON DELETE CASCADE,
  author_id UUID REFERENCES profiles(id),
  type TEXT NOT NULL CHECK (type IN ('email', 'linkedin', 'call', 'meeting', 'note', 'relance')),
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE tips (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  author_id UUID REFERENCES profiles(id),
  category TEXT NOT NULL CHECK (category IN ('Approche', 'Outil', 'Ciblage', 'Secteur', 'Message')),
  content TEXT NOT NULL,
  upvotes INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE tip_votes (
  tip_id UUID REFERENCES tips(id) ON DELETE CASCADE,
  user_id UUID REFERENCES profiles(id),
  PRIMARY KEY (tip_id, user_id)
);

CREATE TABLE campaigns (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  sector TEXT,
  target_count INTEGER,
  rdv_count INTEGER DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'terminée', 'en pause')),
  created_by UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
