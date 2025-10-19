-- ============================================
-- JobBoard - Données d'exemple
-- ============================================
-- Ce fichier contient des données d'exemple pour tester l'API
-- Note: La table users est vide car les mots de passe doivent être
-- chiffrés via l'API (endpoint /api/v1/auth/signup)
-- ============================================

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";

-- ============================================
-- CATÉGORIES
-- ============================================

INSERT INTO `categories` (`id`, `name`) VALUES
(1, 'Tech'),
(2, 'Marketing'),
(3, 'Design'),
(4, 'Vente'),
(5, 'Finance'),
(6, 'RH'),
(7, 'Education'),
(8, 'Santé');

-- ============================================
-- ENTREPRISES
-- ============================================

INSERT INTO `companies` (`id`, `name`, `address`, `logo`, `website`, `description`, `siret`, `created_at`, `modified_at`) VALUES
(1, 'TechCorp', '123 Avenue des Champs-Élysées, 75008 Paris', 'https://via.placeholder.com/200x200?text=TechCorp', 'https://techcorp-example.com', 'Leader dans les solutions technologiques innovantes et le développement de logiciels sur mesure.', '12345678901234', NOW(), NOW()),
(2, 'InnovateLab', '45 Rue de la République, 69002 Lyon', 'https://via.placeholder.com/200x200?text=InnovateLab', 'https://innovatelab-example.com', 'Startup spécialisée dans l\'intelligence artificielle et le machine learning.', '23456789012345', NOW(), NOW()),
(3, 'DigitalSolutions', '78 Boulevard Haussmann, 75009 Paris', 'https://via.placeholder.com/200x200?text=DigitalSolutions', 'https://digitalsolutions-example.com', 'Agence de transformation digitale accompagnant les entreprises dans leur transition numérique.', '34567890123456', NOW(), NOW()),
(4, 'CreativeAgency', '12 Quai de la Tournelle, 75005 Paris', 'https://via.placeholder.com/200x200?text=CreativeAgency', 'https://creativeagency-example.com', 'Agence créative spécialisée dans le branding et le design graphique.', '45678901234567', NOW(), NOW()),
(5, 'StartupHub', '56 Rue de Rivoli, 75004 Paris', NULL, 'https://startuphub-example.com', 'Incubateur de startups technologiques à fort potentiel de croissance.', '56789012345678', NOW(), NOW());

-- ============================================
-- OFFRES D'EMPLOI
-- ============================================

INSERT INTO `job_offers` (`id`, `title`, `description`, `salary`, `location`, `contract_type`, `published_at`, `status`, `category_id`, `company_id`, `modified_at`) VALUES
-- TechCorp
(1, 'Développeur Full Stack Senior', 'Nous recherchons un développeur Full Stack expérimenté pour rejoindre notre équipe dynamique. Vous travaillerez sur des projets variés utilisant React, Node.js et PostgreSQL.\n\nMissions :\n- Développement de nouvelles fonctionnalités\n- Architecture et conception technique\n- Code review et mentorat\n- Maintenance et optimisation\n\nProfil recherché :\n- 5+ ans d\'expérience en développement web\n- Maîtrise de JavaScript/TypeScript\n- Expérience avec React et Node.js\n- Connaissance des bases de données SQL et NoSQL', 55000, 'Paris, France', 'PERMANENT', NOW(), 'ACTIVE', 1, 1, NOW()),

(2, 'Chef de Projet Digital', 'Rejoignez TechCorp en tant que Chef de Projet Digital pour piloter nos projets de transformation numérique.\n\nResponsabilités :\n- Pilotage de projets digitaux\n- Coordination des équipes techniques\n- Gestion du budget et des délais\n- Relation client\n\nCompétences requises :\n- 3+ ans d\'expérience en gestion de projet\n- Méthodologies Agile/Scrum\n- Excellente communication\n- Anglais courant', 48000, 'Paris, France', 'PERMANENT', NOW(), 'ACTIVE', 2, 1, NOW()),

-- InnovateLab
(3, 'Data Scientist', 'InnovateLab recherche un Data Scientist passionné par l\'IA et le Machine Learning.\n\nMissions :\n- Développement de modèles de ML\n- Analyse de données complexes\n- Optimisation des algorithmes\n- Collaboration avec les équipes produit\n\nProfil :\n- Master en Data Science ou équivalent\n- Python, TensorFlow, PyTorch\n- Expérience avec les données volumineuses\n- Esprit d\'analyse et créativité', 50000, 'Lyon, France', 'PERMANENT', NOW(), 'ACTIVE', 1, 2, NOW()),

(4, 'Stage Data Analyst', 'Stage de 6 mois en analyse de données au sein d\'une équipe dynamique.\n\nVous participerez à :\n- Collecte et nettoyage de données\n- Création de dashboards\n- Analyses statistiques\n- Reporting\n\nPré-requis :\n- Formation Bac+4/5 en cours\n- Bases en Python/R\n- SQL\n- Curiosité et rigueur', 1200, 'Lyon, France', 'INTERNSHIP', NOW(), 'ACTIVE', 1, 2, NOW()),

-- DigitalSolutions
(5, 'Consultant Digital Senior', 'Consultant expérimenté pour accompagner nos clients dans leur transformation digitale.\n\nActivités :\n- Audit digital\n- Recommandations stratégiques\n- Accompagnement au changement\n- Pilotage de projets\n\nExigences :\n- 5+ ans en consulting digital\n- Connaissance des outils digitaux\n- Excellente présentation\n- Mobilité France', 60000, 'Paris, France', 'PERMANENT', NOW(), 'ACTIVE', 2, 3, NOW()),

(6, 'Développeur Front-End React', 'Développeur Front-End pour créer des interfaces utilisateur modernes et performantes.\n\nStack technique :\n- React / Next.js\n- TypeScript\n- Tailwind CSS\n- REST/GraphQL\n\nProfil :\n- 3+ ans d\'expérience React\n- Sensibilité UX/UI\n- Tests unitaires (Jest)\n- Git', 45000, 'Paris, France', 'PERMANENT', NOW(), 'ACTIVE', 1, 3, NOW()),

-- CreativeAgency
(7, 'Designer UI/UX', 'Designer créatif pour concevoir des expériences utilisateur exceptionnelles.\n\nResponsabilités :\n- Wireframes et prototypes\n- Design d\'interfaces\n- Design system\n- User research\n\nCompétences :\n- Figma, Adobe XD\n- Portfolio solide\n- UX research\n- 2+ ans d\'expérience', 42000, 'Paris, France', 'PERMANENT', NOW(), 'ACTIVE', 3, 4, NOW()),

(8, 'Motion Designer', 'Créateur de contenu animé pour nos clients prestigieux.\n\nMissions :\n- Animations 2D/3D\n- Motion graphics\n- Vidéos promotionnelles\n- Storyboards\n\nOutils :\n- After Effects\n- Cinema 4D\n- Premiere Pro\n- Illustration', 38000, 'Paris, France', 'FIXED_TERM', NOW(), 'ACTIVE', 3, 4, NOW()),

-- StartupHub
(9, 'Développeur Mobile Flutter', 'Mission freelance pour développer une application mobile innovante.\n\nTechnos :\n- Flutter/Dart\n- Firebase\n- REST API\n- CI/CD\n\nDurée : 6 mois\nTaux : selon profil\n\nRecherché :\n- Apps Flutter en production\n- Architecture clean\n- Tests automatisés\n- Disponibilité immédiate', NULL, 'Remote', 'FREELANCE', NOW(), 'ACTIVE', 1, 5, NOW()),

(10, 'Growth Hacker', 'Stratège marketing pour accélérer la croissance de nos startups.\n\nMissions :\n- Stratégies d\'acquisition\n- A/B testing\n- Analytics et KPIs\n- Growth hacking\n\nProfil :\n- Expérience startup\n- Data-driven\n- Créativité\n- Tools : GA, Mixpanel, etc.', 40000, 'Paris, France', 'PERMANENT', NOW(), 'ACTIVE', 2, 5, NOW()),

-- Offres expirées/suspendues (pour tests)
(11, 'Développeur Backend Java', 'Offre expirée - exemple pour test', 50000, 'Lyon, France', 'PERMANENT', DATE_SUB(NOW(), INTERVAL 60 DAY), 'EXPIRED', 1, 2, NOW()),
(12, 'Chef de Produit', 'Offre suspendue - exemple pour test', 52000, 'Paris, France', 'PERMANENT', DATE_SUB(NOW(), INTERVAL 10 DAY), 'SUSPENDED', 2, 3, NOW());

COMMIT;

-- ============================================
-- NOTE IMPORTANTE : UTILISATEURS ET CANDIDATURES
-- ============================================
-- Les tables users et applications restent vides car :
--
-- 1. UTILISATEURS :
--    Les mots de passe doivent être chiffrés via l'API.
--    Pour créer des utilisateurs de test, utilisez :
--    POST /api/v1/auth/signup
--
--    Exemple :
--    {
--      "email": "john.doe@example.com",
--      "password": "SecurePassword123!",
--      "first_name": "John",
--      "last_name": "Doe",
--      "phone": "+33601020304",
--      "resume": "https://example.com/cv.pdf",
--      "bio": "Développeur passionné",
--      "address": "Paris, France"
--    }
--
--    Pour créer un ADMINISTRATEUR :
--    - Créer l'utilisateur via l'API
--    - Mettre is_admin = 1 dans la base manuellement
--
--    Pour créer un RECRUTEUR :
--    - Créer l'utilisateur via l'API
--    - Mettre company_id = <id_entreprise> dans la base manuellement
--
-- 2. CANDIDATURES :
--    Les candidatures nécessitent des utilisateurs créés ou
--    peuvent être créées sans compte via :
--    POST /api/v1/application
--
-- ============================================
-- RÉSUMÉ DES DONNÉES INSÉRÉES
-- ============================================
-- ✓ 8 catégories
-- ✓ 5 entreprises
-- ✓ 12 offres d'emploi (10 actives, 1 expirée, 1 suspendue)
-- ✗ 0 utilisateurs (à créer via l'API)
-- ✗ 0 candidatures (à créer via l'API)
-- ============================================
