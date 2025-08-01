import { Routes, Route } from 'react-router-dom'

const AISummary = () => (
  <div className="space-y-6">
    <div>
      <h1 className="text-2xl font-bold text-gray-900">Résumé IA</h1>
      <p className="mt-1 text-sm text-gray-500">
        Résumé automatique des dossiers patients
      </p>
    </div>

    <div className="card">
      <h3 className="text-lg font-medium text-gray-900 mb-4">
        🧠 Intelligence Artificielle
      </h3>
      <p className="text-sm text-gray-600 mb-4">
        Cette fonctionnalité utilise l'IA pour analyser et résumer automatiquement les dossiers patients.
      </p>
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="font-medium text-blue-900 mb-2">Fonctionnalités à venir :</h4>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Résumé automatique des antécédents médicaux</li>
          <li>• Détection de patterns dans les traitements</li>
          <li>• Recommandations de soins personnalisées</li>
          <li>• Analyse prédictive des rendez-vous</li>
        </ul>
      </div>
    </div>
  </div>
)

const AIGenerate = () => (
  <div className="space-y-6">
    <div>
      <h1 className="text-2xl font-bold text-gray-900">Génération IA</h1>
      <p className="mt-1 text-sm text-gray-500">
        Génération d'ordonnances et documents
      </p>
    </div>

    <div className="card">
      <h3 className="text-lg font-medium text-gray-900 mb-4">
        ✨ Génération Intelligente
      </h3>
      <p className="text-sm text-gray-600">
        Interface de génération d'ordonnances IA à implémenter.
      </p>
    </div>
  </div>
)

const AI = () => {
  return (
    <Routes>
      <Route path="/" element={<AISummary />} />
      <Route path="/summary" element={<AISummary />} />
      <Route path="/generate" element={<AIGenerate />} />
    </Routes>
  )
}

export default AI 