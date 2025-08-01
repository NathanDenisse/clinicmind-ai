-- ========================================
-- CLINICMIND IA - DONNÉES DE TEST
-- ========================================

-- ========================================
-- UTILISATEURS (PRATICIENS)
-- ========================================
INSERT INTO users (id, email, password_hash, first_name, last_name, role, specialty, phone, address, city, postal_code, license_number) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'dr.martin@clinicmind.fr', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj4J/HS.iK2', 'Dr. Sophie', 'Martin', 'practitioner', 'Orthodontie', '01.42.34.56.78', '123 Rue de la Paix', 'Paris', '75001', 'ORD-123456'),
('550e8400-e29b-41d4-a716-446655440002', 'dr.bernard@clinicmind.fr', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj4J/HS.iK2', 'Dr. Pierre', 'Bernard', 'practitioner', 'Chirurgie orale', '01.42.34.56.79', '456 Avenue des Champs', 'Paris', '75008', 'CHI-789012'),
('550e8400-e29b-41d4-a716-446655440003', 'dr.leroy@clinicmind.fr', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj4J/HS.iK2', 'Dr. Marie', 'Leroy', 'practitioner', 'Parodontologie', '01.42.34.56.80', '789 Boulevard Saint-Germain', 'Paris', '75006', 'PAR-345678');

-- ========================================
-- PATIENTS
-- ========================================
INSERT INTO patients (id, file_number, first_name, last_name, birth_date, gender, email, phone, mobile, address, city, postal_code, emergency_contact_name, emergency_contact_phone, blood_type, allergies, medical_history, current_treatments, created_by) VALUES
('660e8400-e29b-41d4-a716-446655440001', 'P2024001', 'Jean', 'Dupont', '1985-03-15', 'M', 'jean.dupont@email.com', '01.23.45.67.89', '06.12.34.56.78', '10 Rue de la République', 'Lyon', '69001', 'Marie Dupont', '06.98.76.54.32', 'A+', 'Pénicilline', 'Hypertension', 'Amlodipine 5mg', '550e8400-e29b-41d4-a716-446655440001'),
('660e8400-e29b-41d4-a716-446655440002', 'P2024002', 'Marie', 'Durand', '1992-07-22', 'F', 'marie.durand@email.com', '01.23.45.67.90', '06.12.34.56.79', '25 Avenue Victor Hugo', 'Marseille', '13001', 'Pierre Durand', '06.98.76.54.33', 'O+', 'Aucune', 'Diabète type 2', 'Metformine 500mg', '550e8400-e29b-41d4-a716-446655440001'),
('660e8400-e29b-41d4-a716-446655440003', 'P2024003', 'Pierre', 'Moreau', '1978-11-08', 'M', 'pierre.moreau@email.com', '01.23.45.67.91', '06.12.34.56.80', '15 Place de la Concorde', 'Toulouse', '31000', 'Sophie Moreau', '06.98.76.54.34', 'B+', 'Latex', 'Asthme', 'Ventoline', '550e8400-e29b-41d4-a716-446655440002'),
('660e8400-e29b-41d4-a716-446655440004', 'P2024004', 'Sophie', 'Leroy', '1989-04-12', 'F', 'sophie.leroy@email.com', '01.23.45.67.92', '06.12.34.56.81', '8 Rue du Commerce', 'Nantes', '44000', 'Jean Leroy', '06.98.76.54.35', 'AB+', 'Aucune', 'Aucun', 'Aucun', '550e8400-e29b-41d4-a716-446655440002'),
('660e8400-e29b-41d4-a716-446655440005', 'P2024005', 'Michel', 'Garcia', '1965-09-30', 'M', 'michel.garcia@email.com', '01.23.45.67.93', '06.12.34.56.82', '42 Boulevard de la Liberté', 'Strasbourg', '67000', 'Isabelle Garcia', '06.98.76.54.36', 'O-', 'Sulfamides', 'Cardiopathie', 'Aspirine 100mg', '550e8400-e29b-41d4-a716-446655440003'),
('660e8400-e29b-41d4-a716-446655440006', 'P2024006', 'Isabelle', 'Roux', '1995-12-03', 'F', 'isabelle.roux@email.com', '01.23.45.67.94', '06.12.34.56.83', '3 Rue des Fleurs', 'Bordeaux', '33000', 'Thomas Roux', '06.98.76.54.37', 'A-', 'Aucune', 'Aucun', 'Aucun', '550e8400-e29b-41d4-a716-446655440003'),
('660e8400-e29b-41d4-a716-446655440007', 'P2024007', 'Thomas', 'Simon', '1982-06-18', 'M', 'thomas.simon@email.com', '01.23.45.67.95', '06.12.34.56.84', '17 Avenue Jean Jaurès', 'Lille', '59000', 'Camille Simon', '06.98.76.54.38', 'B-', 'Iode', 'Thyroïdite', 'Levothyrox 50µg', '550e8400-e29b-41d4-a716-446655440001'),
('660e8400-e29b-41d4-a716-446655440008', 'P2024008', 'Camille', 'Michel', '1990-01-25', 'F', 'camille.michel@email.com', '01.23.45.67.96', '06.12.34.56.85', '29 Rue de la Paix', 'Nice', '06000', 'Lucas Michel', '06.98.76.54.39', 'O+', 'Aucune', 'Aucun', 'Aucun', '550e8400-e29b-41d4-a716-446655440002'),
('660e8400-e29b-41d4-a716-446655440009', 'P2024009', 'Lucas', 'Petit', '1973-08-14', 'M', 'lucas.petit@email.com', '01.23.45.67.97', '06.12.34.56.86', '5 Place du Marché', 'Rennes', '35000', 'Emma Petit', '06.98.76.54.40', 'A+', 'Aucune', 'Hypertension', 'Enalapril 10mg', '550e8400-e29b-41d4-a716-446655440003'),
('660e8400-e29b-41d4-a716-446655440010', 'P2024010', 'Emma', 'Robert', '1987-05-07', 'F', 'emma.robert@email.com', '01.23.45.67.98', '06.12.34.56.87', '12 Rue Saint-Michel', 'Montpellier', '34000', 'Hugo Robert', '06.98.76.54.41', 'B+', 'Aucune', 'Aucun', 'Aucun', '550e8400-e29b-41d4-a716-446655440001');

-- ========================================
-- ACTES NGAP
-- ========================================
INSERT INTO ngap_acts (id, code, description, base_price, category) VALUES
('770e8400-e29b-41d4-a716-446655440001', 'CCAM001', 'Consultation de contrôle', 23.00, 'Consultation'),
('770e8400-e29b-41d4-a716-446655440002', 'CCAM002', 'Consultation spécialisée', 28.92, 'Consultation'),
('770e8400-e29b-41d4-a716-446655440003', 'CCAM003', 'Détartrage complet', 28.92, 'Soins'),
('770e8400-e29b-41d4-a716-446655440004', 'CCAM004', 'Surfaçage radiculaire', 115.68, 'Soins'),
('770e8400-e29b-41d4-a716-446655440005', 'CCAM005', 'Extraction dentaire', 33.44, 'Chirurgie'),
('770e8400-e29b-41d4-a716-446655440006', 'CCAM006', 'Extraction chirurgicale', 115.68, 'Chirurgie'),
('770e8400-e29b-41d4-a716-446655440007', 'CCAM007', 'Pose d''implant', 1078.00, 'Implantologie'),
('770e8400-e29b-41d4-a716-446655440008', 'CCAM008', 'Couronne céramique', 107.80, 'Prothèse'),
('770e8400-e29b-41d4-a716-446655440009', 'CCAM009', 'Bridge céramique', 323.40, 'Prothèse'),
('770e8400-e29b-41d4-a716-446655440010', 'CCAM010', 'Appareil amovible', 215.60, 'Prothèse');

-- ========================================
-- RENDEZ-VOUS (6 mois de données)
-- ========================================
INSERT INTO appointments (id, patient_id, practitioner_id, appointment_date, start_time, end_time, type, status) VALUES
-- Janvier 2024
('880e8400-e29b-41d4-a716-446655440001', '660e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440001', '2024-01-15', '09:00:00', '09:30:00', 'consultation', 'completed'),
('880e8400-e29b-41d4-a716-446655440002', '660e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440001', '2024-01-15', '10:00:00', '10:30:00', 'consultation', 'completed'),
('880e8400-e29b-41d4-a716-446655440003', '660e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440002', '2024-01-16', '14:00:00', '15:00:00', 'chirurgie', 'completed'),
('880e8400-e29b-41d4-a716-446655440004', '660e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440002', '2024-01-17', '11:00:00', '11:30:00', 'consultation', 'completed'),
('880e8400-e29b-41d4-a716-446655440005', '660e8400-e29b-41d4-a716-446655440005', '550e8400-e29b-41d4-a716-446655440003', '2024-01-18', '16:00:00', '16:30:00', 'consultation', 'completed'),

-- Février 2024
('880e8400-e29b-41d4-a716-446655440006', '660e8400-e29b-41d4-a716-446655440006', '550e8400-e29b-41d4-a716-446655440001', '2024-02-05', '09:00:00', '09:30:00', 'consultation', 'completed'),
('880e8400-e29b-41d4-a716-446655440007', '660e8400-e29b-41d4-a716-446655440007', '550e8400-e29b-41d4-a716-446655440002', '2024-02-07', '14:00:00', '15:00:00', 'chirurgie', 'completed'),
('880e8400-e29b-41d4-a716-446655440008', '660e8400-e29b-41d4-a716-446655440008', '550e8400-e29b-41d4-a716-446655440003', '2024-02-12', '10:00:00', '10:30:00', 'consultation', 'completed'),
('880e8400-e29b-41d4-a716-446655440009', '660e8400-e29b-41d4-a716-446655440009', '550e8400-e29b-41d4-a716-446655440001', '2024-02-14', '15:00:00', '15:30:00', 'consultation', 'completed'),
('880e8400-e29b-41d4-a716-446655440010', '660e8400-e29b-41d4-a716-446655440010', '550e8400-e29b-41d4-a716-446655440002', '2024-02-20', '11:00:00', '11:30:00', 'consultation', 'completed'),

-- Mars 2024
('880e8400-e29b-41d4-a716-446655440011', '660e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440003', '2024-03-05', '09:00:00', '09:30:00', 'consultation', 'completed'),
('880e8400-e29b-41d4-a716-446655440012', '660e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440001', '2024-03-08', '14:00:00', '14:30:00', 'consultation', 'completed'),
('880e8400-e29b-41d4-a716-446655440013', '660e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440002', '2024-03-12', '16:00:00', '17:00:00', 'chirurgie', 'completed'),
('880e8400-e29b-41d4-a716-446655440014', '660e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440003', '2024-03-15', '10:00:00', '10:30:00', 'consultation', 'completed'),
('880e8400-e29b-41d4-a716-446655440015', '660e8400-e29b-41d4-a716-446655440005', '550e8400-e29b-41d4-a716-446655440001', '2024-03-20', '11:00:00', '11:30:00', 'consultation', 'completed'),

-- Avril 2024
('880e8400-e29b-41d4-a716-446655440016', '660e8400-e29b-41d4-a716-446655440006', '550e8400-e29b-41d4-a716-446655440002', '2024-04-02', '09:00:00', '09:30:00', 'consultation', 'completed'),
('880e8400-e29b-41d4-a716-446655440017', '660e8400-e29b-41d4-a716-446655440007', '550e8400-e29b-41d4-a716-446655440003', '2024-04-05', '14:00:00', '14:30:00', 'consultation', 'completed'),
('880e8400-e29b-41d4-a716-446655440018', '660e8400-e29b-41d4-a716-446655440008', '550e8400-e29b-41d4-a716-446655440001', '2024-04-10', '16:00:00', '16:30:00', 'consultation', 'completed'),
('880e8400-e29b-41d4-a716-446655440019', '660e8400-e29b-41d4-a716-446655440009', '550e8400-e29b-41d4-a716-446655440002', '2024-04-15', '10:00:00', '10:30:00', 'consultation', 'completed'),
('880e8400-e29b-41d4-a716-446655440020', '660e8400-e29b-41d4-a716-446655440010', '550e8400-e29b-41d4-a716-446655440003', '2024-04-18', '11:00:00', '11:30:00', 'consultation', 'completed');

-- ========================================
-- CATÉGORIES DE STOCK
-- ========================================
INSERT INTO stock_categories (id, name, description) VALUES
('990e8400-e29b-41d4-a716-446655440001', 'Matériel de consultation', 'Matériel utilisé lors des consultations'),
('990e8400-e29b-41d4-a716-446655440002', 'Produits d''hygiène', 'Produits pour l''hygiène bucco-dentaire'),
('990e8400-e29b-41d4-a716-446655440003', 'Matériel chirurgical', 'Instruments et matériel pour la chirurgie'),
('990e8400-e29b-41d4-a716-446655440004', 'Prothèses', 'Matériaux pour les prothèses dentaires'),
('990e8400-e29b-41d4-a716-446655440005', 'Consommables', 'Produits consommables divers');

-- ========================================
-- PRODUITS DE STOCK
-- ========================================
INSERT INTO stock_items (id, name, description, category_id, sku, unit, current_stock, min_stock, max_stock, unit_price, supplier) VALUES
('aa0e8400-e29b-41d4-a716-446655440001', 'Gants latex taille M', 'Gants d''examen en latex', '990e8400-e29b-41d4-a716-446655440001', 'GL-M-001', 'paire', 150, 50, 300, 0.15, 'Fournitures Médicales Plus'),
('aa0e8400-e29b-41d4-a716-446655440002', 'Masques chirurgicaux', 'Masques de protection', '990e8400-e29b-41d4-a716-446655440001', 'MC-001', 'unité', 200, 100, 500, 0.25, 'Fournitures Médicales Plus'),
('aa0e8400-e29b-41d4-a716-446655440003', 'Brosses à dents', 'Brosses à dents souples', '990e8400-e29b-41d4-a716-446655440002', 'BD-001', 'unité', 80, 30, 150, 1.50, 'Dental Care Pro'),
('aa0e8400-e29b-41d4-a716-446655440004', 'Fil dentaire', 'Fil dentaire ciré', '990e8400-e29b-41d4-a716-446655440002', 'FD-001', 'rouleau', 120, 50, 200, 0.80, 'Dental Care Pro'),
('aa0e8400-e29b-41d4-a716-446655440005', 'Scalpel n°15', 'Lames de scalpel', '990e8400-e29b-41d4-a716-446655440003', 'SC-015', 'unité', 45, 20, 100, 2.50, 'Instruments Chirurgicaux'),
('aa0e8400-e29b-41d4-a716-446655440006', 'Ciment provisoire', 'Ciment pour couronnes provisoires', '990e8400-e29b-41d4-a716-446655440004', 'CP-001', 'tube', 25, 10, 50, 15.00, 'Prothèses Dentaires'),
('aa0e8400-e29b-41d4-a716-446655440007', 'Papier buvard', 'Papier pour séchage', '990e8400-e29b-41d4-a716-446655440005', 'PB-001', 'paquet', 60, 20, 100, 3.50, 'Fournitures Médicales Plus');

-- ========================================
-- COMMANDES
-- ========================================
INSERT INTO orders (id, order_number, supplier, order_date, expected_delivery, total_amount, status, created_by) VALUES
('bb0e8400-e29b-41d4-a716-446655440001', 'CMD-2024-001', 'Fournitures Médicales Plus', '2024-01-10', '2024-01-15', 150.00, 'delivered', '550e8400-e29b-41d4-a716-446655440001'),
('bb0e8400-e29b-41d4-a716-446655440002', 'CMD-2024-002', 'Dental Care Pro', '2024-02-05', '2024-02-10', 200.00, 'delivered', '550e8400-e29b-41d4-a716-446655440002'),
('bb0e8400-e29b-41d4-a716-446655440003', 'CMD-2024-003', 'Instruments Chirurgicaux', '2024-03-12', '2024-03-18', 300.00, 'delivered', '550e8400-e29b-41d4-a716-446655440003'),
('bb0e8400-e29b-41d4-a716-446655440004', 'CMD-2024-004', 'Prothèses Dentaires', '2024-04-01', '2024-04-08', 450.00, 'shipped', '550e8400-e29b-41d4-a716-446655440001'),
('bb0e8400-e29b-41d4-a716-446655440005', 'CMD-2024-005', 'Fournitures Médicales Plus', '2024-05-15', '2024-05-20', 180.00, 'confirmed', '550e8400-e29b-41d4-a716-446655440002'),
('bb0e8400-e29b-41d4-a716-446655440006', 'CMD-2024-006', 'Dental Care Pro', '2024-06-01', '2024-06-07', 250.00, 'pending', '550e8400-e29b-41d4-a716-446655440003');

-- ========================================
-- DÉPENSES (6 mois)
-- ========================================
INSERT INTO expenses (id, expense_date, category, description, amount, payment_method, supplier, created_by) VALUES
('cc0e8400-e29b-41d4-a716-446655440001', '2024-01-15', 'Fournitures', 'Commande fournitures médicales', 150.00, 'Virement', 'Fournitures Médicales Plus', '550e8400-e29b-41d4-a716-446655440001'),
('cc0e8400-e29b-41d4-a716-446655440002', '2024-01-20', 'Équipement', 'Maintenance équipement', 500.00, 'Carte bancaire', 'Maintenance Pro', '550e8400-e29b-41d4-a716-446655440001'),
('cc0e8400-e29b-41d4-a716-446655440003', '2024-02-10', 'Fournitures', 'Commande produits d''hygiène', 200.00, 'Virement', 'Dental Care Pro', '550e8400-e29b-41d4-a716-446655440002'),
('cc0e8400-e29b-41d4-a716-446655440004', '2024-02-25', 'Loyer', 'Loyer cabinet', 2500.00, 'Prélèvement', 'Immobilier Médical', '550e8400-e29b-41d4-a716-446655440002'),
('cc0e8400-e29b-41d4-a716-446655440005', '2024-03-18', 'Fournitures', 'Commande instruments chirurgicaux', 300.00, 'Virement', 'Instruments Chirurgicaux', '550e8400-e29b-41d4-a716-446655440003'),
('cc0e8400-e29b-41d4-a716-446655440006', '2024-03-30', 'Électricité', 'Facture électricité', 180.00, 'Prélèvement', 'EDF', '550e8400-e29b-41d4-a716-446655440003'),
('cc0e8400-e29b-41d4-a716-446655440007', '2024-04-08', 'Fournitures', 'Commande prothèses', 450.00, 'Virement', 'Prothèses Dentaires', '550e8400-e29b-41d4-a716-446655440001'),
('cc0e8400-e29b-41d4-a716-446655440008', '2024-04-25', 'Loyer', 'Loyer cabinet', 2500.00, 'Prélèvement', 'Immobilier Médical', '550e8400-e29b-41d4-a716-446655440002'),
('cc0e8400-e29b-41d4-a716-446655440009', '2024-05-20', 'Fournitures', 'Commande fournitures', 180.00, 'Virement', 'Fournitures Médicales Plus', '550e8400-e29b-41d4-a716-446655440002'),
('cc0e8400-e29b-41d4-a716-446655440010', '2024-05-31', 'Internet', 'Facture internet', 80.00, 'Prélèvement', 'Orange', '550e8400-e29b-41d4-a716-446655440003'),
('cc0e8400-e29b-41d4-a716-446655440011', '2024-06-07', 'Fournitures', 'Commande produits d''hygiène', 250.00, 'Virement', 'Dental Care Pro', '550e8400-e29b-41d4-a716-446655440003'),
('cc0e8400-e29b-41d4-a716-446655440012', '2024-06-25', 'Loyer', 'Loyer cabinet', 2500.00, 'Prélèvement', 'Immobilier Médical', '550e8400-e29b-41d4-a716-446655440001');

-- ========================================
-- RECETTES (6 mois)
-- ========================================
INSERT INTO revenues (id, revenue_date, category, description, amount, payment_method, created_by) VALUES
('dd0e8400-e29b-41d4-a716-446655440001', '2024-01-15', 'Consultation', 'Consultation Dr. Martin', 23.00, 'Espèces', '550e8400-e29b-41d4-a716-446655440001'),
('dd0e8400-e29b-41d4-a716-446655440002', '2024-01-15', 'Consultation', 'Consultation Dr. Martin', 23.00, 'Carte bancaire', '550e8400-e29b-41d4-a716-446655440001'),
('dd0e8400-e29b-41d4-a716-446655440003', '2024-01-16', 'Chirurgie', 'Extraction chirurgicale Dr. Bernard', 115.68, 'Carte bancaire', '550e8400-e29b-41d4-a716-446655440002'),
('dd0e8400-e29b-41d4-a716-446655440004', '2024-01-17', 'Consultation', 'Consultation Dr. Bernard', 23.00, 'Espèces', '550e8400-e29b-41d4-a716-446655440002'),
('dd0e8400-e29b-41d4-a716-446655440005', '2024-01-18', 'Consultation', 'Consultation Dr. Leroy', 23.00, 'Carte bancaire', '550e8400-e29b-41d4-a716-446655440003'),
('dd0e8400-e29b-41d4-a716-446655440006', '2024-02-05', 'Consultation', 'Consultation Dr. Martin', 23.00, 'Espèces', '550e8400-e29b-41d4-a716-446655440001'),
('dd0e8400-e29b-41d4-a716-446655440007', '2024-02-07', 'Chirurgie', 'Extraction chirurgicale Dr. Bernard', 115.68, 'Carte bancaire', '550e8400-e29b-41d4-a716-446655440002'),
('dd0e8400-e29b-41d4-a716-446655440008', '2024-02-12', 'Consultation', 'Consultation Dr. Leroy', 23.00, 'Espèces', '550e8400-e29b-41d4-a716-446655440003'),
('dd0e8400-e29b-41d4-a716-446655440009', '2024-02-14', 'Consultation', 'Consultation Dr. Martin', 23.00, 'Carte bancaire', '550e8400-e29b-41d4-a716-446655440001'),
('dd0e8400-e29b-41d4-a716-446655440010', '2024-02-20', 'Consultation', 'Consultation Dr. Bernard', 23.00, 'Espèces', '550e8400-e29b-41d4-a716-446655440002'),
('dd0e8400-e29b-41d4-a716-446655440011', '2024-03-05', 'Consultation', 'Consultation Dr. Leroy', 23.00, 'Carte bancaire', '550e8400-e29b-41d4-a716-446655440003'),
('dd0e8400-e29b-41d4-a716-446655440012', '2024-03-08', 'Consultation', 'Consultation Dr. Martin', 23.00, 'Espèces', '550e8400-e29b-41d4-a716-446655440001'),
('dd0e8400-e29b-41d4-a716-446655440013', '2024-03-12', 'Chirurgie', 'Extraction chirurgicale Dr. Bernard', 115.68, 'Carte bancaire', '550e8400-e29b-41d4-a716-446655440002'),
('dd0e8400-e29b-41d4-a716-446655440014', '2024-03-15', 'Consultation', 'Consultation Dr. Leroy', 23.00, 'Espèces', '550e8400-e29b-41d4-a716-446655440003'),
('dd0e8400-e29b-41d4-a716-446655440015', '2024-03-20', 'Consultation', 'Consultation Dr. Martin', 23.00, 'Carte bancaire', '550e8400-e29b-41d4-a716-446655440001');

-- ========================================
-- PROTHÈSES
-- ========================================
INSERT INTO prostheses (id, patient_id, practitioner_id, prosthesis_type, description, impression_date, fabrication_date, delivery_date, status) VALUES
('ee0e8400-e29b-41d4-a716-446655440001', '660e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440001', 'Couronne céramique', 'Couronne sur dent 16', '2024-01-20', '2024-02-05', '2024-02-15', 'delivered'),
('ee0e8400-e29b-41d4-a716-446655440002', '660e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440002', 'Bridge céramique', 'Bridge 3 unités 14-16', '2024-02-10', '2024-02-25', '2024-03-10', 'delivered'),
('ee0e8400-e29b-41d4-a716-446655440003', '660e8400-e29b-41d4-a716-446655440005', '550e8400-e29b-41d4-a716-446655440003', 'Appareil amovible', 'Appareil complet supérieur', '2024-03-15', '2024-04-01', '2024-04-15', 'delivered'),
('ee0e8400-e29b-41d4-a716-446655440004', '660e8400-e29b-41d4-a716-446655440007', '550e8400-e29b-41d4-a716-446655440001', 'Couronne céramique', 'Couronne sur dent 26', '2024-04-20', NULL, NULL, 'fabrication'),
('ee0e8400-e29b-41d4-a716-446655440005', '660e8400-e29b-41d4-a716-446655440009', '550e8400-e29b-41d4-a716-446655440002', 'Implant', 'Implant dent 46', '2024-05-10', NULL, NULL, 'impression'); 