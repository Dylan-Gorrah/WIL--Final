// Auth service — demo stubs that work without Supabase.
// Each function has a SUPABASE comment showing the real call to swap in later.

import { DEMO_USERS } from '../data/demo'

// In-memory list of newly registered users this session
const _registeredUsers = []

export async function signIn(email, password, role) {
  // SUPABASE:
  //   const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  //   if (error) throw error
  //   const { data: profile } = await supabase.from('profiles').select('*').eq('id', data.user.id).single()
  //   if (profile.role !== role) throw new Error('Wrong portal for this account.')
  //   return { ...data.user, ...profile }

  const allUsers = [...DEMO_USERS, ..._registeredUsers]
  const user = allUsers.find(u => u.email === email && u.password === password && u.role === role)
  if (!user) throw new Error('Invalid credentials.')
  return { ...user }
}

export async function register(data) {
  // SUPABASE:
  //   const { data: authData, error } = await supabase.auth.signUp({ email: data.email, password: data.password })
  //   if (error) throw error
  //   await supabase.from('profiles').insert({
  //     id: authData.user.id, name: data.name, email: data.email,
  //     student_number: data.studentNumber, role: 'applicant', programme: data.programme,
  //   })
  //   return { ...authData.user, ...data, role: 'applicant' }

  const newUser = {
    id: 'u_' + Date.now(),
    role: 'applicant',
    name: data.name,
    email: data.email,
    password: data.password,
    studentNumber: data.studentNumber,
    programme: 'Diploma in IT — Software Development',
  }
  _registeredUsers.push(newUser)
  return { ...newUser }
}

export async function signOut() {
  // SUPABASE: await supabase.auth.signOut()
}
