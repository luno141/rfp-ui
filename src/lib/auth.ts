export type User = {
  id: string
  name: string
  email: string
}

export type AuthSession = {
  user: User
  createdAt: string
}

const USERS_KEY = "rfp_users_v1"
const SESSION_KEY = "rfp_session_v1"

// Default demo user
export const DEMO_EMAIL = "demo@rfp.studio"
export const DEMO_PASSWORD = "demo1234"

type StoredUser = User & { password: string }

function safeParse<T>(raw: string | null): T | null {
  if (!raw) return null
  try {
    return JSON.parse(raw) as T
  } catch {
    return null
  }
}

function seedDemoUser() {
  if (typeof window === "undefined") return
  const existing = safeParse<StoredUser[]>(localStorage.getItem(USERS_KEY)) ?? []
  const hasDemo = existing.some((u) => u.email.toLowerCase() === DEMO_EMAIL)
  if (hasDemo) return

  const demo: StoredUser = {
    id: "user-demo",
    name: "Demo User",
    email: DEMO_EMAIL,
    password: DEMO_PASSWORD,
  }
  localStorage.setItem(USERS_KEY, JSON.stringify([demo, ...existing]))
}

export function getSession(): AuthSession | null {
  if (typeof window === "undefined") return null
  seedDemoUser()
  return safeParse<AuthSession>(localStorage.getItem(SESSION_KEY))
}

export function signOut() {
  localStorage.removeItem(SESSION_KEY)
}

export function signIn(email: string, password: string): AuthSession {
  seedDemoUser()
  const users = safeParse<StoredUser[]>(localStorage.getItem(USERS_KEY)) ?? []
  const found = users.find((u) => u.email.toLowerCase() === email.toLowerCase())
  if (!found || found.password !== password) throw new Error("Invalid email or password")

  const session: AuthSession = {
    user: { id: found.id, name: found.name, email: found.email },
    createdAt: new Date().toISOString(),
  }
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))
  return session
}

export function signUp(name: string, email: string, password: string): AuthSession {
  seedDemoUser()
  const users = safeParse<StoredUser[]>(localStorage.getItem(USERS_KEY)) ?? []

  const exists = users.some((u) => u.email.toLowerCase() === email.toLowerCase())
  if (exists) throw new Error("Account already exists with this email")

  const created: StoredUser = {
    id: crypto.randomUUID(),
    name,
    email,
    password,
  }

  localStorage.setItem(USERS_KEY, JSON.stringify([created, ...users]))

  const session: AuthSession = {
    user: { id: created.id, name: created.name, email: created.email },
    createdAt: new Date().toISOString(),
  }
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))
  return session
}
