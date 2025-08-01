import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Variables d\'environnement Supabase manquantes')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  }
})

// Types pour les données
export interface User {
  id: string
  email: string
  first_name: string
  last_name: string
  role: string
  specialty?: string
  phone?: string
  address?: string
  city?: string
  postal_code?: string
  license_number?: string
  created_at: string
  updated_at: string
  is_active: boolean
}

export interface Patient {
  id: string
  file_number: string
  first_name: string
  last_name: string
  birth_date: string
  gender: 'M' | 'F' | 'Other'
  email?: string
  phone?: string
  mobile?: string
  address?: string
  city?: string
  postal_code?: string
  emergency_contact_name?: string
  emergency_contact_phone?: string
  blood_type?: string
  allergies?: string
  medical_history?: string
  current_treatments?: string
  notes?: string
  created_by: string
  created_at: string
  updated_at: string
  is_active: boolean
}

export interface Appointment {
  id: string
  patient_id: string
  practitioner_id: string
  appointment_date: string
  start_time: string
  end_time: string
  duration_minutes: number
  type: string
  status: 'scheduled' | 'confirmed' | 'completed' | 'cancelled' | 'no_show'
  notes?: string
  created_at: string
  updated_at: string
  patient?: Patient
  practitioner?: User
}

export interface NgapAct {
  id: string
  code: string
  description: string
  base_price: number
  category: string
  is_active: boolean
  created_at: string
}

export interface Invoice {
  id: string
  invoice_number: string
  patient_id: string
  practitioner_id: string
  appointment_id?: string
  invoice_date: string
  due_date: string
  total_amount: number
  tax_amount: number
  status: 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled'
  payment_method?: string
  payment_date?: string
  notes?: string
  created_at: string
  updated_at: string
  patient?: Patient
  practitioner?: User
}

export interface StockItem {
  id: string
  name: string
  description?: string
  category_id: string
  sku: string
  unit: string
  current_stock: number
  min_stock: number
  max_stock?: number
  unit_price?: number
  supplier?: string
  supplier_contact?: string
  created_at: string
  updated_at: string
}

export interface Expense {
  id: string
  expense_date: string
  category: string
  description: string
  amount: number
  payment_method?: string
  supplier?: string
  invoice_number?: string
  created_by: string
  created_at: string
  updated_at: string
}

export interface Revenue {
  id: string
  revenue_date: string
  category: string
  description: string
  amount: number
  payment_method?: string
  invoice_id?: string
  created_by: string
  created_at: string
  updated_at: string
}

// Services pour les opérations CRUD
export const authService = {
  async signIn(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    })
    return { data, error }
  },

  async signUp(email: string, password: string, userData: Partial<User>) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: userData
      }
    })
    return { data, error }
  },

  async signOut() {
    const { error } = await supabase.auth.signOut()
    return { error }
  },

  async getCurrentUser() {
    const { data: { user }, error } = await supabase.auth.getUser()
    return { user, error }
  }
}

export const userService = {
  async getCurrentUserProfile() {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return { data: null, error: null }

    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', user.id)
      .single()

    return { data, error }
  },

  async updateProfile(userId: string, updates: Partial<User>) {
    const { data, error } = await supabase
      .from('users')
      .update(updates)
      .eq('id', userId)
      .select()
      .single()

    return { data, error }
  }
}

export const patientService = {
  async getPatients() {
    const { data, error } = await supabase
      .from('patients')
      .select('*')
      .eq('is_active', true)
      .order('last_name', { ascending: true })

    return { data, error }
  },

  async getPatient(id: string) {
    const { data, error } = await supabase
      .from('patients')
      .select('*')
      .eq('id', id)
      .single()

    return { data, error }
  },

  async createPatient(patient: Omit<Patient, 'id' | 'created_at' | 'updated_at'>) {
    const { data, error } = await supabase
      .from('patients')
      .insert(patient)
      .select()
      .single()

    return { data, error }
  },

  async updatePatient(id: string, updates: Partial<Patient>) {
    const { data, error } = await supabase
      .from('patients')
      .update(updates)
      .eq('id', id)
      .select()
      .single()

    return { data, error }
  },

  async deletePatient(id: string) {
    const { error } = await supabase
      .from('patients')
      .update({ is_active: false })
      .eq('id', id)

    return { error }
  }
}

export const appointmentService = {
  async getAppointments() {
    const { data, error } = await supabase
      .from('appointments')
      .select(`
        *,
        patient:patients(*),
        practitioner:users(*)
      `)
      .order('appointment_date', { ascending: true })

    return { data, error }
  },

  async getAppointmentsByDate(date: string) {
    const { data, error } = await supabase
      .from('appointments')
      .select(`
        *,
        patient:patients(*),
        practitioner:users(*)
      `)
      .eq('appointment_date', date)
      .order('start_time', { ascending: true })

    return { data, error }
  },

  async createAppointment(appointment: Omit<Appointment, 'id' | 'created_at' | 'updated_at'>) {
    const { data, error } = await supabase
      .from('appointments')
      .insert(appointment)
      .select()
      .single()

    return { data, error }
  },

  async updateAppointment(id: string, updates: Partial<Appointment>) {
    const { data, error } = await supabase
      .from('appointments')
      .update(updates)
      .eq('id', id)
      .select()
      .single()

    return { data, error }
  },

  async deleteAppointment(id: string) {
    const { error } = await supabase
      .from('appointments')
      .delete()
      .eq('id', id)

    return { error }
  }
}

export const billingService = {
  async getNgapActs() {
    const { data, error } = await supabase
      .from('ngap_acts')
      .select('*')
      .eq('is_active', true)
      .order('code', { ascending: true })

    return { data, error }
  },

  async getInvoices() {
    const { data, error } = await supabase
      .from('invoices')
      .select(`
        *,
        patient:patients(*),
        practitioner:users(*)
      `)
      .order('invoice_date', { ascending: false })

    return { data, error }
  },

  async createInvoice(invoice: Omit<Invoice, 'id' | 'created_at' | 'updated_at'>) {
    const { data, error } = await supabase
      .from('invoices')
      .insert(invoice)
      .select()
      .single()

    return { data, error }
  }
}

export const stockService = {
  async getStockItems() {
    const { data, error } = await supabase
      .from('stock_items')
      .select('*')
      .order('name', { ascending: true })

    return { data, error }
  },

  async updateStock(id: string, quantity: number) {
    const { data, error } = await supabase
      .from('stock_items')
      .update({ current_stock: quantity })
      .eq('id', id)
      .select()
      .single()

    return { data, error }
  }
}

export const accountingService = {
  async getExpenses() {
    const { data, error } = await supabase
      .from('expenses')
      .select('*')
      .order('expense_date', { ascending: false })

    return { data, error }
  },

  async getRevenues() {
    const { data, error } = await supabase
      .from('revenues')
      .select('*')
      .order('revenue_date', { ascending: false })

    return { data, error }
  },

  async getDashboardStats() {
    const { data, error } = await supabase
      .from('dashboard_stats')
      .select('*')
      .single()

    return { data, error }
  }
} 