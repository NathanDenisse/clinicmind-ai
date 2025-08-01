import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { authService } from '../services/supabase'
import toast from 'react-hot-toast'

interface RegisterForm {
  email: string
  password: string
  confirmPassword: string
  first_name: string
  last_name: string
  specialty: string
  phone: string
  license_number: string
}

const Register = () => {
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<RegisterForm>()

  const password = watch('password')

  const onSubmit = async (data: RegisterForm) => {
    if (data.password !== data.confirmPassword) {
      toast.error('Les mots de passe ne correspondent pas')
      return
    }

    setLoading(true)
    try {
      const { data: authData, error } = await authService.signUp(
        data.email,
        data.password,
        {
          first_name: data.first_name,
          last_name: data.last_name,
          specialty: data.specialty,
          phone: data.phone,
          license_number: data.license_number,
        }
      )

      if (error) throw error

      toast.success('Compte créé avec succès ! Vérifiez votre email.')
      navigate('/login')
    } catch (error: any) {
      console.error('Erreur d\'inscription:', error)
      toast.error(error.message || 'Erreur lors de l\'inscription')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-medical-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Logo et titre */}
        <div className="text-center">
          <div className="mx-auto h-16 w-16 bg-gradient-medical rounded-2xl flex items-center justify-center shadow-lg">
            <span className="text-white font-bold text-2xl">CM</span>
          </div>
          <h2 className="mt-6 text-3xl font-bold text-gray-900">
            Créer un compte
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Rejoignez ClinicMind IA
          </p>
        </div>

        {/* Formulaire */}
        <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="first_name" className="form-label">
                  Prénom
                </label>
                <input
                  id="first_name"
                  type="text"
                  {...register('first_name', { required: 'Le prénom est requis' })}
                  className="form-input"
                  placeholder="Jean"
                />
                {errors.first_name && (
                  <p className="form-error">{errors.first_name.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="last_name" className="form-label">
                  Nom
                </label>
                <input
                  id="last_name"
                  type="text"
                  {...register('last_name', { required: 'Le nom est requis' })}
                  className="form-input"
                  placeholder="Dupont"
                />
                {errors.last_name && (
                  <p className="form-error">{errors.last_name.message}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="email" className="form-label">
                Adresse email
              </label>
              <input
                id="email"
                type="email"
                {...register('email', {
                  required: 'L\'email est requis',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Adresse email invalide'
                  }
                })}
                className="form-input"
                placeholder="votre@email.com"
              />
              {errors.email && (
                <p className="form-error">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="specialty" className="form-label">
                Spécialité
              </label>
              <select
                id="specialty"
                {...register('specialty', { required: 'La spécialité est requise' })}
                className="form-input"
              >
                <option value="">Sélectionner une spécialité</option>
                <option value="Orthodontie">Orthodontie</option>
                <option value="Chirurgie orale">Chirurgie orale</option>
                <option value="Parodontologie">Parodontologie</option>
                <option value="Endodontie">Endodontie</option>
                <option value="Prothèse">Prothèse</option>
                <option value="Pédodontie">Pédodontie</option>
                <option value="Médecine générale">Médecine générale</option>
              </select>
              {errors.specialty && (
                <p className="form-error">{errors.specialty.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="phone" className="form-label">
                Téléphone
              </label>
              <input
                id="phone"
                type="tel"
                {...register('phone', { required: 'Le téléphone est requis' })}
                className="form-input"
                placeholder="01.23.45.67.89"
              />
              {errors.phone && (
                <p className="form-error">{errors.phone.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="license_number" className="form-label">
                Numéro de licence
              </label>
              <input
                id="license_number"
                type="text"
                {...register('license_number', { required: 'Le numéro de licence est requis' })}
                className="form-input"
                placeholder="ORD-123456"
              />
              {errors.license_number && (
                <p className="form-error">{errors.license_number.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="password" className="form-label">
                Mot de passe
              </label>
              <input
                id="password"
                type="password"
                {...register('password', {
                  required: 'Le mot de passe est requis',
                  minLength: {
                    value: 8,
                    message: 'Le mot de passe doit contenir au moins 8 caractères'
                  }
                })}
                className="form-input"
                placeholder="••••••••"
              />
              {errors.password && (
                <p className="form-error">{errors.password.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="confirmPassword" className="form-label">
                Confirmer le mot de passe
              </label>
              <input
                id="confirmPassword"
                type="password"
                {...register('confirmPassword', {
                  required: 'La confirmation du mot de passe est requise',
                  validate: value => value === password || 'Les mots de passe ne correspondent pas'
                })}
                className="form-input"
                placeholder="••••••••"
              />
              {errors.confirmPassword && (
                <p className="form-error">{errors.confirmPassword.message}</p>
              )}
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-gradient-medical hover:from-medical-600 hover:to-medical-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-medical-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              {loading ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Création en cours...
                </div>
              ) : (
                'Créer mon compte'
              )}
            </button>
          </div>

          <div className="text-center">
            <p className="text-sm text-gray-600">
              Déjà un compte ?{' '}
              <Link
                to="/login"
                className="font-medium text-primary-600 hover:text-primary-500"
              >
                Se connecter
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Register 