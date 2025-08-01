import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { patientService } from '../services/supabase'

const PatientDetail = () => {
  const { id } = useParams<{ id: string }>()

  const { data: patient, isLoading } = useQuery({
    queryKey: ['patient', id],
    queryFn: () => patientService.getPatient(id!),
    enabled: !!id,
  })

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!patient?.data) {
    return (
      <div className="text-center py-12">
        <h3 className="text-lg font-medium text-gray-900">Patient non trouvé</h3>
        <p className="mt-1 text-sm text-gray-500">
          Le patient que vous recherchez n'existe pas.
        </p>
      </div>
    )
  }

  const patientData = patient.data

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          {patientData.first_name} {patientData.last_name}
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Dossier n° {patientData.file_number}
        </p>
      </div>

      {/* Informations du patient */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Informations personnelles
          </h3>
          <dl className="space-y-3">
            <div>
              <dt className="text-sm font-medium text-gray-500">Date de naissance</dt>
              <dd className="text-sm text-gray-900">
                {new Date(patientData.birth_date).toLocaleDateString('fr-FR')}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Genre</dt>
              <dd className="text-sm text-gray-900">{patientData.gender || '-'}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Groupe sanguin</dt>
              <dd className="text-sm text-gray-900">{patientData.blood_type || '-'}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Téléphone</dt>
              <dd className="text-sm text-gray-900">{patientData.phone || '-'}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Mobile</dt>
              <dd className="text-sm text-gray-900">{patientData.mobile || '-'}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Email</dt>
              <dd className="text-sm text-gray-900">{patientData.email || '-'}</dd>
            </div>
          </dl>
        </div>

        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Adresse
          </h3>
          <dl className="space-y-3">
            <div>
              <dt className="text-sm font-medium text-gray-500">Adresse</dt>
              <dd className="text-sm text-gray-900">{patientData.address || '-'}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Ville</dt>
              <dd className="text-sm text-gray-900">{patientData.city || '-'}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Code postal</dt>
              <dd className="text-sm text-gray-900">{patientData.postal_code || '-'}</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Informations médicales */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Antécédents médicaux
          </h3>
          <div className="space-y-3">
            <div>
              <dt className="text-sm font-medium text-gray-500">Allergies</dt>
              <dd className="text-sm text-gray-900">{patientData.allergies || 'Aucune allergie connue'}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Antécédents</dt>
              <dd className="text-sm text-gray-900">{patientData.medical_history || 'Aucun antécédent'}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Traitements en cours</dt>
              <dd className="text-sm text-gray-900">{patientData.current_treatments || 'Aucun traitement'}</dd>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Contact d'urgence
          </h3>
          <dl className="space-y-3">
            <div>
              <dt className="text-sm font-medium text-gray-500">Nom</dt>
              <dd className="text-sm text-gray-900">{patientData.emergency_contact_name || '-'}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Téléphone</dt>
              <dd className="text-sm text-gray-900">{patientData.emergency_contact_phone || '-'}</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Notes */}
      {patientData.notes && (
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Notes
          </h3>
          <p className="text-sm text-gray-900">{patientData.notes}</p>
        </div>
      )}
    </div>
  )
}

export default PatientDetail 