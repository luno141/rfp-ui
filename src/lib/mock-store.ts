import type { Proposal, Requirements, Rfp } from "./types"
import { mockProposals, mockRequirements, mockRfps } from "./mock-db"

type DB = {
  rfps: Rfp[]
  requirements: Record<string, Requirements>
  proposals: Record<string, Proposal>
}

const KEY = "rfp_studio_db_v1"

function clone<T>(x: T): T {
  return JSON.parse(JSON.stringify(x))
}

function seed(): DB {
  return {
    rfps: clone(mockRfps),
    requirements: clone(mockRequirements),
    proposals: clone(mockProposals),
  }
}

export function loadDB(): DB {
  if (typeof window === "undefined") return seed()
  const raw = localStorage.getItem(KEY)
  if (!raw) {
    const s = seed()
    localStorage.setItem(KEY, JSON.stringify(s))
    return s
  }
  try {
    return JSON.parse(raw) as DB
  } catch {
    const s = seed()
    localStorage.setItem(KEY, JSON.stringify(s))
    return s
  }
}

export function saveDB(db: DB) {
  if (typeof window === "undefined") return
  localStorage.setItem(KEY, JSON.stringify(db))
}

export function withDB<T>(fn: (db: DB) => T): T {
  const db = loadDB()
  const res = fn(db)
  saveDB(db)
  return res
}
