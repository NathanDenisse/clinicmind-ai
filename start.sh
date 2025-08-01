#!/bin/bash

# ========================================
# CLINICMIND IA - SCRIPT DE DÉMARRAGE
# ========================================

echo "🏥 Démarrage de ClinicMind IA..."
echo ""

# Vérifier si Node.js est installé
if ! command -v node &> /dev/null; then
    echo "❌ Node.js n'est pas installé. Veuillez l'installer depuis https://nodejs.org/"
    exit 1
fi

# Vérifier si Python est installé
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 n'est pas installé. Veuillez l'installer."
    exit 1
fi

echo "✅ Vérifications des prérequis terminées"
echo ""

# Installer les dépendances frontend
echo "📦 Installation des dépendances frontend..."
cd frontend
npm install
cd ..

# Installer les dépendances backend
echo "📦 Installation des dépendances backend..."
cd backend
pip install -r requirements.txt
cd ..

echo ""
echo "🚀 Installation terminée !"
echo ""
echo "📋 Prochaines étapes :"
echo "1. Configurer Supabase :"
echo "   - Créer un projet sur https://supabase.com"
echo "   - Copier les clés d'API dans env.example → .env"
echo ""
echo "2. Initialiser la base de données :"
echo "   - Exécuter database/schema.sql dans Supabase"
echo "   - Exécuter database/seed.sql pour les données de test"
echo ""
echo "3. Démarrer l'application :"
echo "   Frontend : cd frontend && npm run dev"
echo "   Backend  : cd backend && uvicorn app.main:app --reload"
echo ""
echo "4. Accéder à l'application :"
echo "   Frontend : http://localhost:5173"
echo "   Backend  : http://localhost:8000"
echo "   API Docs : http://localhost:8000/docs"
echo ""
echo "🧪 Identifiants de test :"
echo "   Email : dr.martin@clinicmind.fr"
echo "   Mot de passe : password123"
echo ""
echo "🎉 Bon développement !" 