# 🏥 ClinicMind IA - Starter Kit

**Logiciel médical intelligent pour la gestion de cabinet médical**

## 🎯 Description

ClinicMind IA est une application complète de gestion de cabinet médical incluant :
- Gestion des dossiers patients
- Planning de rendez-vous
- Facturation NGAP
- Comptabilité et pilotage financier
- Gestion des stocks
- Module prothésiste
- Intégration IA (à venir)

## 🧱 Stack Technique

- **Frontend** : React 18 + TypeScript + Tailwind CSS
- **Backend** : FastAPI + Python
- **Base de données** : PostgreSQL (Supabase)
- **Authentification** : Supabase Auth
- **Déploiement** : Netlify (Frontend) + Vercel/Railway (Backend)

## 🚀 Installation Rapide

### Prérequis
- Node.js 18+ 
- Python 3.9+
- Compte Supabase

### 1. Cloner le projet
```bash
git clone <votre-repo>
cd clinicmind-ia
```

### 2. Configuration Supabase
1. Créer un projet sur [Supabase](https://supabase.com)
2. Copier les clés d'API dans `.env`
3. Exécuter le script de seed : `database/seed.sql`

### 3. Installation Frontend
```bash
cd frontend
npm install
cp .env.example .env
# Configurer les variables Supabase dans .env
npm run dev
```

### 4. Installation Backend
```bash
cd backend
pip install -r requirements.txt
cp .env.example .env
# Configurer les variables dans .env
uvicorn app.main:app --reload
```

## 📁 Structure du Projet

```
clinicmind-ia/
├── frontend/              # React + Tailwind
├── backend/               # FastAPI
├── database/              # Scripts SQL
├── .env.example           # Variables d'environnement
├── netlify.toml           # Configuration déploiement
└── README.md
```

## 🔐 Variables d'Environnement

Copier `.env.example` vers `.env` et configurer :

```env
# Supabase
VITE_SUPABASE_URL=votre_url_supabase
VITE_SUPABASE_ANON_KEY=votre_cle_anon
SUPABASE_SERVICE_ROLE_KEY=votre_cle_service

# Backend
DATABASE_URL=postgresql://...
JWT_SECRET=votre_secret_jwt
```

## 🧪 Données de Test

Le projet inclut des données fictives :
- 10 patients avec dossiers complets
- 20 rendez-vous sur 6 mois
- 15 factures NGAP
- 3 praticiens
- 6 commandes de stock

## 🚀 Déploiement

### Frontend (Netlify)
1. Connecter le repo GitHub à Netlify
2. Configurer les variables d'environnement
3. Build command : `npm run build`
4. Publish directory : `dist`

### Backend (Vercel/Railway)
1. Déployer le dossier `backend/`
2. Configurer les variables d'environnement
3. Point d'entrée : `app.main:app`

## 📱 Modules Disponibles

- **Dashboard** : Vue d'ensemble du cabinet
- **Patients** : Gestion des dossiers patients
- **Rendez-vous** : Planning et agenda
- **Facturation** : Actes NGAP et devis
- **Comptabilité** : Pilotage financier
- **Stocks** : Gestion des consommables
- **Prothésiste** : Suivi des prothèses
- **IA** : Modules IA (en développement)
- **Paramètres** : Configuration utilisateur

## 🤝 Contribution

1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 🆘 Support

Pour toute question ou problème :
- Ouvrir une issue sur GitHub
- Consulter la documentation Supabase
- Contacter l'équipe de développement

---

**Développé avec ❤️ pour la communauté médicale** 