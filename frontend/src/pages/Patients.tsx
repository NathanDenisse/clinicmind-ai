import { useQuery } from '@tanstack/react-query'
import { patientService } from '../services/supabase'
import { UserGroupIcon, PlusIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline'

const Patients = () => {
  const { data: patients, isLoading } = useQuery({
    queryKey: ['patients'],
    queryFn: patientService.getPatients,
  })

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Patients</h1>
          <p className="mt-1 text-sm text-gray-500">
            Gestion des dossiers patients
          </p>
        </div>
        <button className="btn-primary">
          <PlusIcon className="h-5 w-5 mr-2" />
          Nouveau patient
        </button>
      </div>

      {/* Barre de recherche */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
          placeholder="Rechercher un patient..."
        />
      </div>

      {/* Liste des patients */}
      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        </div>
      ) : patients?.data && patients.data.length > 0 ? (
        <div className="table-container">
          <table className="table">
            <thead className="table-header">
              <tr>
                <th className="table-header-cell">Numéro dossier</th>
                <th className="table-header-cell">Nom</th>
                <th className="table-header-cell">Date de naissance</th>
                <th className="table-header-cell">Téléphone</th>
                <th className="table-header-cell">Email</th>
                <th className="table-header-cell">Actions</th>
              </tr>
            </thead>
            <tbody className="table-body">
              {patients.data.map((patient) => (
                <tr key={patient.id} className="table-row">
                  <td className="table-cell font-medium">{patient.file_number}</td>
                  <td className="table-cell">
                    {patient.first_name} {patient.last_name}
                  </td>
                  <td className="table-cell">
                    {new Date(patient.birth_date).toLocaleDateString('fr-FR')}
                  </td>
                  <td className="table-cell">{patient.phone || '-'}</td>
                  <td className="table-cell">{patient.email || '-'}</td>
                  <td className="table-cell">
                    <div className="flex space-x-2">
                      <button className="text-primary-600 hover:text-primary-900 text-sm font-medium">
                        Voir
                      </button>
                      <button className="text-gray-600 hover:text-gray-900 text-sm font-medium">
                        Modifier
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center py-12">
          <UserGroupIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">Aucun patient</h3>
          <p className="mt-1 text-sm text-gray-500">
            Commencez par ajouter votre premier patient.
          </p>
          <div className="mt-6">
            <button className="btn-primary">
              <PlusIcon className="h-5 w-5 mr-2" />
              Ajouter un patient
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Patients 