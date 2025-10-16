#!/bin/bash

# Arrêt immédiat en cas d'erreur
set -e

# Vérifie qu'on est bien dans un dépôt Git
if ! git rev-parse --is-inside-work-tree > /dev/null 2>&1; then
  echo "❌ Ce répertoire n'est pas un dépôt Git."
  exit 1
fi

# Nom de la branche à recréer
BRANCH="$1"

if [ -z "$BRANCH" ]; then
  echo "❌ Utilisation : ./reset_branch_from_dev.sh <nom_branche>"
  exit 1
fi

echo "🔄 Mise à jour de la branche dev..."
git fetch origin dev
git checkout dev
git pull origin dev

# Vérifie si la branche existe localement
if git show-ref --verify --quiet "refs/heads/$BRANCH"; then
  echo "🧹 Suppression de la branche locale $BRANCH..."
  git branch -D "$BRANCH"
fi

# Vérifie si la branche existe sur le dépôt distant
if git ls-remote --exit-code --heads origin "$BRANCH" > /dev/null 2>&1; then
  echo "🌍 Suppression de la branche distante $BRANCH..."
  git push origin --delete "$BRANCH"
fi

echo "🌱 Création d'une nouvelle branche $BRANCH à partir de dev..."
git checkout -b "$BRANCH"
git push -u origin "$BRANCH"

echo "✅ Branche $BRANCH recréée avec succès à partir de dev."
