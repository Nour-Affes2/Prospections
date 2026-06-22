INSERT INTO profiles (id, full_name, initials, role) VALUES
  ('00000000-0000-0000-0000-000000000001', 'Julie Armand', 'JA', 'manager'),
  ('00000000-0000-0000-0000-000000000002', 'Ryan El Aroud', 'RE', 'consultant'),
  ('00000000-0000-0000-0000-000000000003', 'Lina Driss', 'LD', 'consultant');

INSERT INTO companies (id, name, sector, website, employee_count) VALUES
  ('10000000-0000-0000-0000-000000000001', 'Renault Group', 'Automobile', 'renaultgroup.com', 110000),
  ('10000000-0000-0000-0000-000000000002', 'Stellantis', 'Automobile', 'stellantis.com', 167000),
  ('10000000-0000-0000-0000-000000000003', 'EDF', 'Énergie', 'edf.fr', 160000),
  ('10000000-0000-0000-0000-000000000004', 'Engie', 'Énergie', 'engie.com', 96000),
  ('10000000-0000-0000-0000-000000000005', 'LVMH', 'Luxe', 'lvmh.com', 196000);

INSERT INTO contacts (id, full_name, role, company_id, status, owner_id, is_shared, notes) VALUES
  ('20000000-0000-0000-0000-000000000001', 'Marie Dupont', 'CDO', '10000000-0000-0000-0000-000000000001', 'En discussion', '00000000-0000-0000-0000-000000000002', true, 'Très intéressée par notre offre Data Mesh'),
  ('20000000-0000-0000-0000-000000000002', 'Thomas Bernard', 'Data Engineer Lead', '10000000-0000-0000-0000-000000000003', 'Contacté', '00000000-0000-0000-0000-000000000002', false, 'A répondu positivement sur LinkedIn'),
  ('20000000-0000-0000-0000-000000000003', 'Sophie Laurent', 'CISO', '10000000-0000-0000-0000-000000000005', 'RDV planifié', '00000000-0000-0000-0000-000000000002', true, 'RDV Teams le 15/01'),
  ('20000000-0000-0000-0000-000000000004', 'Jean-Pierre Moreau', 'DSI', '10000000-0000-0000-0000-000000000002', 'À démarcher', '00000000-0000-0000-0000-000000000002', false, null),
  ('20000000-0000-0000-0000-000000000005', 'Camille Rousseau', 'Head of AI', '10000000-0000-0000-0000-000000000004', 'Transmis', '00000000-0000-0000-0000-000000000002', true, 'Transmis à Julie pour closing'),
  ('20000000-0000-0000-0000-000000000006', 'Alexandre Martin', 'VP Data', '10000000-0000-0000-0000-000000000001', 'En discussion', '00000000-0000-0000-0000-000000000003', true, 'Intéressé par formation MLOps'),
  ('20000000-0000-0000-0000-000000000007', 'Isabelle Chen', 'Data Scientist', '10000000-0000-0000-0000-000000000004', 'Contacté', '00000000-0000-0000-0000-000000000003', false, null),
  ('20000000-0000-0000-0000-000000000008', 'Marc Leroy', 'CDO', '10000000-0000-0000-0000-000000000002', 'À démarcher', '00000000-0000-0000-0000-000000000003', true, 'Nouvelle nomination janvier 2024'),
  ('20000000-0000-0000-0000-000000000009', 'Nathalie Petit', 'Directrice Innovation', '10000000-0000-0000-0000-000000000005', 'RDV planifié', '00000000-0000-0000-0000-000000000003', true, 'RDV en présentiel Paris 8e'),
  ('20000000-0000-0000-0000-000000000010', 'Pierre Dumont', 'Head of Data Platform', '10000000-0000-0000-0000-000000000003', 'En discussion', '00000000-0000-0000-0000-000000000002', true, 'Besoin urgent en gouvernance'),
  ('20000000-0000-0000-0000-000000000011', 'Léa Fontaine', 'Analytics Manager', '10000000-0000-0000-0000-000000000001', 'Contacté', '00000000-0000-0000-0000-000000000003', false, null),
  ('20000000-0000-0000-0000-000000000012', 'Hugo Garcin', 'Data Architect', '10000000-0000-0000-0000-000000000002', 'Perdu', '00000000-0000-0000-0000-000000000002', false, 'A choisi un concurrent');

INSERT INTO tips (id, author_id, category, content, upvotes) VALUES
  ('30000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000001', 'Message', 'Un message de 3 lignes max surperforme toujours les messages longs sur LinkedIn.', 15),
  ('30000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000002', 'Approche', 'Commencer par mentionner une actualité récente de l entreprise augmente le taux de réponse de 40%.', 12),
  ('30000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000000002', 'Outil', 'LinkedIn Sales Navigator permet de filtrer par changement de poste récent — ciblez les nouvelles nominations.', 8),
  ('30000000-0000-0000-0000-000000000004', '00000000-0000-0000-0000-000000000003', 'Ciblage', 'Les DSI du secteur énergie sont très réceptifs aux sujets de data gouvernance post-transition énergétique.', 6),
  ('30000000-0000-0000-0000-000000000005', '00000000-0000-0000-0000-000000000001', 'Secteur', 'Le secteur automobile est en pleine transformation data — ciblez les équipes Connected Car et Manufacturing Analytics.', 9);

INSERT INTO campaigns (id, name, sector, target_count, rdv_count, status, created_by) VALUES
  ('40000000-0000-0000-0000-000000000001', 'Automobile Q1 2024', 'Automobile', 30, 5, 'active', '00000000-0000-0000-0000-000000000001'),
  ('40000000-0000-0000-0000-000000000002', 'Énergie & Utilities', 'Énergie', 20, 3, 'active', '00000000-0000-0000-0000-000000000001');
