import type { Proposal, Requirements, Rfp, ProposalSectionKey } from "./types"
import { withDB, loadDB } from "./mock-store"

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms))
}

function occasionallyFail() {
  if (Math.random() < 0.05) throw new Error("Network hiccup. Please retry.")
}

function now() {
  return new Date().toISOString()
}

function uid(prefix = "rfp") {
  return `${prefix}-${Math.random().toString(16).slice(2)}`
}

export const api = {
  async listRfps(): Promise<Rfp[]> {
    await sleep(350)
    occasionallyFail()
    const db = loadDB()
    return [...db.rfps].sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1))
  },

  async getRfp(id: string): Promise<Rfp> {
    await sleep(250)
    occasionallyFail()
    const db = loadDB()
    const r = db.rfps.find((x) => x.id === id)
    if (!r) throw new Error("RFP not found")
    return { ...r }
  },

  async createRfp(fileName: string): Promise<Rfp> {
    await sleep(450)
    occasionallyFail()
    return withDB((db) => {
      const r: Rfp = {
        id: uid("rfp"),
        name: fileName || "uploaded_rfp.pdf",
        status: "Processing",
        uploadedAt: now(),
        updatedAt: now(),
      }
      db.rfps.unshift(r)
      return r
    })
  },

  async setRfpStatus(id: string, status: Rfp["status"]): Promise<Rfp> {
    await sleep(220)
    occasionallyFail()
    return withDB((db) => {
      const idx = db.rfps.findIndex((x) => x.id === id)
      if (idx === -1) throw new Error("RFP not found")
      db.rfps[idx] = { ...db.rfps[idx], status, updatedAt: now() }
      return db.rfps[idx]
    })
  },

  async getRequirements(rfpId: string): Promise<Requirements> {
    await sleep(450)
    occasionallyFail()
    const db = loadDB()
    return db.requirements[rfpId] ?? { Technical: [], Compliance: [], Timeline: [], Security: [], Other: [] }
  },

  async saveRequirements(rfpId: string, reqs: Requirements): Promise<Requirements> {
    await sleep(500)
    occasionallyFail()
    return withDB((db) => {
      db.requirements[rfpId] = reqs
      const idx = db.rfps.findIndex((x) => x.id === rfpId)
      if (idx !== -1) db.rfps[idx] = { ...db.rfps[idx], status: "Requirements Ready", updatedAt: now() }
      return reqs
    })
  },

  async suggestMissing(rfpId: string): Promise<string[]> {
    await sleep(450)
    occasionallyFail()
    // mock “smart” suggestions
    return ["SOC2 Type II", "Data retention policy", "Pen-test report (last 12 months)"]
  },

  async getProposal(rfpId: string): Promise<Proposal> {
    await sleep(600)
    occasionallyFail()
    const db = loadDB()
    const p = db.proposals[rfpId]
    if (!p) throw new Error("Proposal not generated yet")
    return { ...p }
  },

  async generateProposalFromDoc(rfpId: string, sections: Proposal["sections"]): Promise<Proposal> {
    await sleep(900)
    occasionallyFail()
    return withDB((db) => {
      const p: Proposal = {
        id: uid("prop"),
        rfpId,
        strength: 80,
        risk: "Medium",
        missing: ["SOC2 Type II"],
        updatedAt: now(),
        sections,
      }
      db.proposals[rfpId] = p
      const idx = db.rfps.findIndex((x) => x.id === rfpId)
      if (idx !== -1) db.rfps[idx] = { ...db.rfps[idx], status: "Proposal Ready", updatedAt: now() }
      return p
    })
  },

  async regenerateProposalSection(rfpId: string, key: ProposalSectionKey): Promise<Proposal> {
    await sleep(850)
    occasionallyFail()
    return withDB((db) => {
      const p = db.proposals[rfpId]
      if (!p) throw new Error("Proposal not generated yet")
      p.sections[key] =
        (p.sections[key] || "") +
        `\n\n(Regenerated) Improved clarity, formal tone, and added assumptions where needed.`
      p.updatedAt = now()
      p.strength = Math.min(95, p.strength + 2)
      db.proposals[rfpId] = p
      return { ...p }
    })
  },
}
