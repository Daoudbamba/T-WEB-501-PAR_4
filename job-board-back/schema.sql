-- phpMyAdmin SQL Dump
-- version 5.2.2
-- https://www.phpmyadmin.net/
--
-- Hôte : localhost
-- Généré le : sam. 11 oct. 2025 à 15:09
-- Version du serveur : 12.0.2-MariaDB-log
-- Version de PHP : 8.4.13

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de données : `jobboard_new`
--

-- --------------------------------------------------------

--
-- Structure de la table `alembic_version`
--

CREATE TABLE `alembic_version` (
  `version_num` varchar(32) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `alembic_version`
--

INSERT INTO `alembic_version` (`version_num`) VALUES
('b4fd5b131ce6');

-- --------------------------------------------------------

--
-- Structure de la table `applications`
--

CREATE TABLE `applications` (
  `id` int(11) NOT NULL,
  `candidate_id` uuid DEFAULT NULL,
  `cover_letter` text DEFAULT NULL,
  `job_offer_id` int(11) NOT NULL,
  `resume` varchar(256) NOT NULL,
  `status` enum('PENDING','ACCEPTED','REJECTED') NOT NULL DEFAULT 'PENDING',
  `applied_at` datetime DEFAULT current_timestamp(),
  `personal_info` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL CHECK (json_valid(`personal_info`))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `applications`
--

INSERT INTO `applications` (`id`, `candidate_id`, `cover_letter`, `job_offer_id`, `resume`, `status`, `applied_at`, `personal_info`) VALUES
(1, 'c8171b2c-50c2-481a-bc56-57b230ee7c4b', NULL, 1, 'https://kdrive.infomaniak.com/app/share/939320/6a73489c-41bf-411b-b138-8b8d3f8cf9db', 'ACCEPTED', '2025-10-09 16:18:40', '{\"first_name\": \"Chris Emerson\", \"last_name\": \"Kouassi\", \"address\": \"\", \"phone\": \"+330101010101\", \"email\": \"chris@snowsky-dev.com\"}'),
(2, NULL, NULL, 1, 'https://kdrive.infomaniak.com/app/share/939320/6a73489c-41bf-411b-b138-8b8d3f8cf9db', 'PENDING', '2025-10-09 16:34:47', '{\"first_name\": \"Chris Emerson\", \"last_name\": \"Kouassi\", \"address\": \"\", \"phone\": \"+330101010101\", \"email\": \"dede@test.com\"}'),
(3, NULL, NULL, 1, 'https://kdrive.infomaniak.com/app/share/939320/6a73489c-41bf-411b-b138-8b8d3f8cf9db', 'PENDING', '2025-10-09 16:42:29', '{\"first_name\": \"Chris Emerson\", \"last_name\": \"Kouassi\", \"address\": \"\", \"phone\": \"+330101010101\", \"email\": \"dede@test.com\"}'),
(4, NULL, NULL, 1, 'https://kdrive.infomaniak.com/app/share/939320/6a73489c-41bf-411b-b138-8b8d3f8cf9db', 'PENDING', '2025-10-09 16:43:40', '{\"first_name\": \"Chris Emerson\", \"last_name\": \"Kouassi\", \"address\": \"\", \"phone\": \"+330101010101\", \"email\": \"chrisemersonk@gmail.com\"}'),
(5, 'c8171b2c-50c2-481a-bc56-57b230ee7c4b', NULL, 2, 'https://kdrive.infomaniak.com/app/share/939320/6a73489c-41bf-411b-b138-8b8d3f8cf9db', 'PENDING', '2025-10-10 11:49:11', '{\"first_name\": \"Chris Emerson\", \"last_name\": \"Kouassi\", \"address\": \"\", \"phone\": \"+330101010101\", \"email\": \"chris@snowsky-dev.com\"}');

-- --------------------------------------------------------

--
-- Structure de la table `categories`
--

CREATE TABLE `categories` (
  `id` int(11) NOT NULL,
  `name` varchar(150) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `categories`
--

INSERT INTO `categories` (`id`, `name`) VALUES
(1, 'Tech'),
(2, 'Education');

-- --------------------------------------------------------

--
-- Structure de la table `companies`
--

CREATE TABLE `companies` (
  `id` int(11) NOT NULL,
  `name` varchar(150) NOT NULL,
  `address` varchar(256) NOT NULL,
  `logo` varchar(256) DEFAULT NULL,
  `website` varchar(256) DEFAULT NULL,
  `description` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `companies`
--

INSERT INTO `companies` (`id`, `name`, `address`, `logo`, `website`, `description`) VALUES
(1, 'Epitech', '24 Rue Pasteur, 94270 Le Kremlin-Bicêtre', 'https://upload.wikimedia.org/wikipedia/commons/f/fe/Epitech_Official_Logo.png', 'https://www.epitech.eu/', 'Epitech, l’école de l’excellence informatique forme depuis 25 ans les experts de la tech qui façonneront le monde de demain.'),
(2, 'SnowSky', 'Random address', NULL, NULL, NULL);

-- --------------------------------------------------------

--
-- Structure de la table `expired_tokens`
--

CREATE TABLE `expired_tokens` (
  `id` int(11) NOT NULL,
  `token` varchar(256) NOT NULL,
  `created_at` datetime DEFAULT current_timestamp(),
  `type` enum('PASSWORD_RESET') NOT NULL,
  `user_id` uuid NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Structure de la table `job_offers`
--

CREATE TABLE `job_offers` (
  `id` int(11) NOT NULL,
  `title` varchar(150) NOT NULL,
  `description` text NOT NULL,
  `salary` float DEFAULT NULL,
  `location` varchar(150) NOT NULL,
  `contract_type` enum('PERMANENT','FIXED_TERM','INTERNSHIP','FREELANCE') NOT NULL,
  `published_at` datetime DEFAULT current_timestamp(),
  `status` enum('ACTIVE','EXPIRED','SUSPENDED') NOT NULL DEFAULT 'ACTIVE',
  `category_id` int(11) NOT NULL,
  `company_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `job_offers`
--

INSERT INTO `job_offers` (`id`, `title`, `description`, `salary`, `location`, `contract_type`, `published_at`, `status`, `category_id`, `company_id`) VALUES
(1, 'Accompagnateur Pédagogique', 'Une chic description', 1000, '24 Rue du Kremlin Bicêtre', 'FREELANCE', '2025-10-09 12:31:36', 'ACTIVE', 2, 1),
(2, 'Développeur Fullstack', '', NULL, 'Paris', 'INTERNSHIP', '2025-10-10 11:48:30', 'ACTIVE', 1, 2),
(3, 'Some example', 'Une chic description', NULL, 'Kremlin Bicêtre', 'PERMANENT', '2025-10-11 13:10:28', 'ACTIVE', 1, 1);

-- --------------------------------------------------------

--
-- Structure de la table `users`
--

CREATE TABLE `users` (
  `id` uuid NOT NULL,
  `first_name` varchar(100) NOT NULL,
  `last_name` varchar(100) NOT NULL,
  `email` varchar(80) NOT NULL,
  `password` varchar(256) NOT NULL,
  `phone` varchar(20) NOT NULL,
  `created_at` datetime DEFAULT current_timestamp(),
  `modified_at` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `is_admin` tinyint(1) NOT NULL DEFAULT 0,
  `bio` text DEFAULT NULL,
  `address` varchar(256) DEFAULT NULL,
  `company_id` int(11) DEFAULT NULL,
  `resume` varchar(256) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `users`
--

INSERT INTO `users` (`id`, `first_name`, `last_name`, `email`, `password`, `phone`, `created_at`, `modified_at`, `is_admin`, `bio`, `address`, `company_id`, `resume`) VALUES
('c8171b2c-50c2-481a-bc56-57b230ee7c4b', 'Chris Emerson', 'Kouassi', 'chris@snowsky-dev.com', 'scrypt:32768:8:1$UhIoUFEnDAwDGEHo$83e78ab7f6f2be082b35cb53dca1efc8f3ea45f086d47a7a20f0493e8b2cc9cf74a16d569146b026921e2534a6b4681d91bfdd648285878efa7c6e78cfcc4fb4', '+330101010101', '2025-10-09 15:10:48', '2025-10-10 11:18:46', 1, NULL, NULL, 1, 'https://kdrive.infomaniak.com/app/share/939320/6a73489c-41bf-411b-b138-8b8d3f8cf9db');

--
-- Index pour les tables déchargées
--

--
-- Index pour la table `alembic_version`
--
ALTER TABLE `alembic_version`
  ADD PRIMARY KEY (`version_num`);

--
-- Index pour la table `applications`
--
ALTER TABLE `applications`
  ADD PRIMARY KEY (`id`),
  ADD KEY `candidate_id` (`candidate_id`),
  ADD KEY `job_offer_id` (`job_offer_id`);

--
-- Index pour la table `categories`
--
ALTER TABLE `categories`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `companies`
--
ALTER TABLE `companies`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `expired_tokens`
--
ALTER TABLE `expired_tokens`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Index pour la table `job_offers`
--
ALTER TABLE `job_offers`
  ADD PRIMARY KEY (`id`),
  ADD KEY `category_id` (`category_id`),
  ADD KEY `company_id` (`company_id`);

--
-- Index pour la table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `phone` (`phone`),
  ADD UNIQUE KEY `email` (`email`),
  ADD UNIQUE KEY `id` (`id`),
  ADD KEY `company_id` (`company_id`);

--
-- AUTO_INCREMENT pour les tables déchargées
--

--
-- AUTO_INCREMENT pour la table `applications`
--
ALTER TABLE `applications`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT pour la table `categories`
--
ALTER TABLE `categories`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT pour la table `companies`
--
ALTER TABLE `companies`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT pour la table `expired_tokens`
--
ALTER TABLE `expired_tokens`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT pour la table `job_offers`
--
ALTER TABLE `job_offers`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- Contraintes pour les tables déchargées
--

--
-- Contraintes pour la table `applications`
--
ALTER TABLE `applications`
  ADD CONSTRAINT `applications_ibfk_1` FOREIGN KEY (`candidate_id`) REFERENCES `users` (`id`),
  ADD CONSTRAINT `applications_ibfk_2` FOREIGN KEY (`job_offer_id`) REFERENCES `job_offers` (`id`);

--
-- Contraintes pour la table `expired_tokens`
--
ALTER TABLE `expired_tokens`
  ADD CONSTRAINT `expired_tokens_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);

--
-- Contraintes pour la table `job_offers`
--
ALTER TABLE `job_offers`
  ADD CONSTRAINT `job_offers_ibfk_1` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`),
  ADD CONSTRAINT `job_offers_ibfk_2` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`);

--
-- Contraintes pour la table `users`
--
ALTER TABLE `users`
  ADD CONSTRAINT `users_ibfk_1` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
