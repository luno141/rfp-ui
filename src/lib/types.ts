export type RfpStatus = "Uploaded" | "Processing" | "Parsed" | "Requirements Ready" | "Proposal Ready"

export type Rfp = {
  id: string
  name: string
  uploadedAt: string
  updatedAt: string
  status: RfpStatus
}

export type RequirementGroupKey = "Technical" | "Compliance" | "Timeline" | "Security" | "Other"

export type RequirementItem = {
  id: string
  text: string
  risk: "Low" | "Medium" | "High"
  checked: boolean
}

export type Requirements = Record<RequirementGroupKey, RequirementItem[]>

export type ProposalSectionKey = "executive" | "technical" | "timeline" | "pricing"

export type Proposal = {
  id: string
  rfpId: string
  strength: number
  risk: "Low" | "Medium" | "High"
  missing: string[]
  sections: Record<ProposalSectionKey, string>
  updatedAt: string
}
