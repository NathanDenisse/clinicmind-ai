import { useQuery } from '@tanstack/react-query'
import { accountingService, appointmentService } from '../services/supabase'
import {
  UserGroupIcon,
  CalendarIcon,
  CurrencyEuroIcon,
  ExclamationTriangleIcon,
} from '@heroicons/react/24/outline'

const Dashboard = () => {
  // Récupération des statistiques
  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: accountingService.getDashboardStats,
  })

  // Récupération des rendez-vous d'aujourd'hui
  const { data: todayAppointments, isLoading: appointmentsLoading } = useQuery({
    queryKey: ['today-appointments'],
    queryFn: () => appointmentService.getAppointmentsByDate(new Date().toISOString().split('T')[0]),
  })

  const statsCards = [
    {
      name: 'Patients actifs',
      value: stats?.total_patients || 0,
      icon: UserGroupIcon,
      color: 'bg-blue-500',
      change: '+12%',
      changeType: 'positive',
    },
    {
      name: 'RDV aujourd\'hui',
      value: stats?.today_appointments || 0,
      icon: CalendarIcon,
      color: 'bg-green-500',
      change: '+5%',
      changeType: 'positive',
    },
    {
      name: 'Chiffre d\'affaires',
      value: `${(stats?.today_revenue || 0).toFixed(2)} €`,
      icon: CurrencyEuroIcon,
      color: 'bg-yellow-500',
      change: '+8%',
      changeType: 'positive',
    },
    {
      name: 'Alertes stock',
      value: '3',
      icon: ExclamationTriangleIcon,
      color: 'bg-red-500',
      change: '-2',
      changeType: 'negative',
    },
  ]

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Tableau de bord</h1>
        <p className="mt-1 text-sm text-gray-500">
          Vue d'ensemble de votre cabinet médical
        </p>
      </div>

      {/* Cartes de statistiques */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {statsCards.map((card) => (
          <div key={card.name} className="card-hover">
            <div className="flex items-center">
              <div className={`flex-shrink-0 p-3 rounded-lg ${card.color}`}>
                <card.icon className="h-6 w-6 text-white" aria-hidden="true" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    {card.name}
                  </dt>
                  <dd className="flex items-baseline">
                    <div className="text-2xl font-semibold text-gray-900">
                      {card.value}
                    </div>
                    <div className={`ml-2 flex items-baseline text-sm font-semibold ${card.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                      }`}>
                      {card.change}
                    </div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Contenu principal */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Rendez-vous d'aujourd'hui */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900">
              Rendez-vous d'aujourd'hui
            </h3>
            <span className="text-sm text-gray-500">
              {new Date().toLocaleDateString('fr-FR', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </span>
          </div>

          {appointmentsLoading ? (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
            </div>
          ) : todayAppointments?.data && todayAppointments.data.length > 0 ? (
            <div className="space-y-3">
              {todayAppointments.data.map((appointment) => (
                <div
                  key={appointment.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center space-x-3">
                    <div className="flex-shrink-0">
                      <div className="h-8 w-8 bg-primary-100 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-primary-700">
                          {appointment.patient?.first_name?.charAt(0)}
                        </span>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {appointment.patient?.first_name} {appointment.patient?.last_name}
                      </p>
                      <p className="text-sm text-gray-500">
                        {appointment.start_time} - {appointment.end_time}
                      </p>
                    </div>
                  </div>
                  <span className={`badge ${appointment.status === 'completed' ? 'badge-success' :
                      appointment.status === 'confirmed' ? 'badge-info' :
                        appointment.status === 'cancelled' ? 'badge-danger' :
                          'badge-warning'
                    }`}>
                    {appointment.status === 'completed' ? 'Terminé' :
                      appointment.status === 'confirmed' ? 'Confirmé' :
                        appointment.status === 'cancelled' ? 'Annulé' :
                          'Programmé'}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <CalendarIcon className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">Aucun rendez-vous</h3>
              <p className="mt-1 text-sm text-gray-500">
                Aucun rendez-vous programmé pour aujourd'hui.
              </p>
            </div>
          )}
        </div>

        {/* Activité récente */}
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Activité récente
          </h3>
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="flex-shrink-0">
                <div className="h-8 w-8 bg-green-100 rounded-full flex items-center justify-center">
                  <CurrencyEuroIcon className="h-4 w-4 text-green-600" />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900">
                  Facture payée
                </p>
                <p className="text-sm text-gray-500">
                  Patient Dupont - 23,00 €
                </p>
              </div>
              <div className="text-sm text-gray-500">
                Il y a 2h
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="flex-shrink-0">
                <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <UserGroupIcon className="h-4 w-4 text-blue-600" />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900">
                  Nouveau patient
                </p>
                <p className="text-sm text-gray-500">
                  Marie Durand ajoutée
                </p>
              </div>
              <div className="text-sm text-gray-500">
                Il y a 4h
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="flex-shrink-0">
                <div className="h-8 w-8 bg-yellow-100 rounded-full flex items-center justify-center">
                  <ExclamationTriangleIcon className="h-4 w-4 text-yellow-600" />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900">
                  Stock faible
                </p>
                <p className="text-sm text-gray-500">
                  Gants latex - 15 paires restantes
                </p>
              </div>
              <div className="text-sm text-gray-500">
                Il y a 6h
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Graphiques et métriques avancées */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Performance du mois */}
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Performance du mois
          </h3>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Consultations</span>
                <span className="font-medium">85%</span>
              </div>
              <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                <div className="bg-primary-600 h-2 rounded-full" style={{ width: '85%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Facturation</span>
                <span className="font-medium">92%</span>
              </div>
              <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                <div className="bg-medical-600 h-2 rounded-full" style={{ width: '92%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Satisfaction</span>
                <span className="font-medium">98%</span>
              </div>
              <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: '98%' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Prochains rendez-vous */}
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Prochains rendez-vous
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
              <div>
                <p className="text-sm font-medium">Demain 09:00</p>
                <p className="text-xs text-gray-500">Jean Dupont - Consultation</p>
              </div>
              <span className="badge badge-info">Confirmé</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
              <div>
                <p className="text-sm font-medium">Demain 14:30</p>
                <p className="text-xs text-gray-500">Marie Durand - Chirurgie</p>
              </div>
              <span className="badge badge-warning">Programmé</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
              <div>
                <p className="text-sm font-medium">Jeudi 11:00</p>
                <p className="text-xs text-gray-500">Pierre Moreau - Contrôle</p>
              </div>
              <span className="badge badge-info">Confirmé</span>
            </div>
          </div>
        </div>

        {/* Alertes */}
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Alertes
          </h3>
          <div className="space-y-3">
            <div className="flex items-center space-x-3 p-3 bg-red-50 border border-red-200 rounded-lg">
              <ExclamationTriangleIcon className="h-5 w-5 text-red-400" />
              <div>
                <p className="text-sm font-medium text-red-800">Stock faible</p>
                <p className="text-xs text-red-600">Gants latex - Commander</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <ExclamationTriangleIcon className="h-5 w-5 text-yellow-400" />
              <div>
                <p className="text-sm font-medium text-yellow-800">Facture en retard</p>
                <p className="text-xs text-yellow-600">Patient Simon - 15 jours</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <CalendarIcon className="h-5 w-5 text-blue-400" />
              <div>
                <p className="text-sm font-medium text-blue-800">RDV annulé</p>
                <p className="text-xs text-blue-600">Isabelle Roux - Demain</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard 