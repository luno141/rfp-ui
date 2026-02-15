import type { Proposal, Requirements, Rfp } from "./types"

const now = () => new Date().toISOString()

export const mockRfps: Rfp[] = [
  { id: "banking-001", name: "banking_rfp.pdf", status: "Parsed", uploadedAt: now(), updatedAt: now() },
  { id: "cloud-002", name: "cloud_rfp.pdf", status: "Proposal Ready", uploadedAt: now(), updatedAt: now() },
  { id: "gov-003", name: "govt_rfp.pdf", status: "Processing", uploadedAt: now(), updatedAt: now() },
]

export const mockRequirements: Record<string, Requirements> = {
  "banking-001": {
    Technical: [
      { id: "t1", text: "Support 10k concurrent users", risk: "Medium", checked: true },
      { id: "t2", text: "Cloud infrastructure must be scalable", risk: "Low", checked: true },
    ],
    Compliance: [
      { id: "c1", text: "GDPR compliance required", risk: "Medium", checked: true },
      { id: "c2", text: "ISO 27001 aligned processes", risk: "Medium", checked: true },
    ],
    Timeline: [{ id: "ti1", text: "Delivery within 6 months", risk: "High", checked: true }],
    Security: [{ id: "s1", text: "SOC2 (Type II) preferred", risk: "High", checked: true }],
    Other: [{ id: "o1", text: "Provide SLA and support plan", risk: "Low", checked: true }],
  },
}

export const mockProposals: Record<string, Proposal> = {
  "banking-001": {
    id: "prop-1",
    rfpId: "banking-001",
    strength: 82,
    risk: "Medium",
    missing: ["SOC2 Type II"],
    updatedAt: now(),
    sections: {
      executive: "This proposal outlines a scalable solution tailored for banking workloads...",
      technical: "We propose a modular microservices architecture with zero-downtime deployments...",
      timeline: "Phase 1 (Discovery): 2 weeks. Phase 2 (Build): 12 weeks. Phase 3 (Hardening): 8 weeks...",
      pricing: "Estimated cost: $120,000. Assumptions: 2 squads, 1 PM, 1 QA lead...",
    },
  },
}
