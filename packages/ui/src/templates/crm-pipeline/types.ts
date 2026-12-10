export type CrmView = "pipeline" | "contacts" | "activities" | "forecast"

export type DealStage =
  | "lead"
  | "qualified"
  | "proposal"
  | "negotiation"
  | "closed-won"

export interface DealItem {
  id: string
  title: string
  company: string
  owner: string
  ownerInitials: string
  valueArr: number
  stage: DealStage
  probability: number
  closeDate: string
  priority: "High" | "Medium" | "Low"
  notes: string
}

export interface CrmContact {
  id: string
  name: string
  role: string
  company: string
  email: string
  tier: "Enterprise" | "Mid-Market" | "Startup"
  status: "Active" | "Champion" | "Evaluating"
  arrPotential: number
}

export interface CrmActivity {
  id: string
  title: string
  dealCompany: string
  type: "Call" | "Demo" | "Contract" | "Email"
  dueLabel: string
  completed: boolean
}

export interface CrmPipelineTemplateProps {
  workspaceName?: string
  className?: string
}
