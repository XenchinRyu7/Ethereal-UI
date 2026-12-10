import * as React from "react"
import { Mail, Search } from "lucide-react"
import { cn } from "../../utils/cn"
import type { CrmContact } from "./types"

export interface ContactsViewProps {
  contacts: CrmContact[]
  search: string
  tierFilter: string
  onSearchChange: (val: string) => void
  onTierFilterChange: (tier: string) => void
}

export const ContactsView: React.FC<ContactsViewProps> = ({
  contacts,
  search,
  tierFilter,
  onSearchChange,
  onTierFilterChange,
}) => {
  const filtered = contacts.filter((c) => {
    const matchTier = tierFilter === "All" || c.tier === tierFilter
    const q = search.trim().toLowerCase()
    const matchQ =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.company.toLowerCase().includes(q) ||
      c.role.toLowerCase().includes(q)
    return matchTier && matchQ
  })

  return (
    <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          {["All", "Enterprise", "Mid-Market", "Startup"].map((tier) => (
            <button
              key={tier}
              type="button"
              onClick={() => onTierFilterChange(tier)}
              className={cn(
                "rounded-xl px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                tierFilter === tier
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-card text-muted-foreground hover:text-foreground"
              )}
            >
              {tier}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search contacts or companies..."
            className="h-9 w-full rounded-xl border border-border bg-card pl-8 pr-3 text-xs focus:border-ring focus:outline-none"
          />
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-border bg-muted/40 text-[10px] uppercase text-muted-foreground">
            <tr>
              <th className="px-4 py-3 font-medium">Contact</th>
              <th className="px-3 py-3 font-medium">Company</th>
              <th className="px-3 py-3 font-medium">Tier</th>
              <th className="px-3 py-3 font-medium">Status</th>
              <th className="px-4 py-3 text-right font-medium">ARR Potential</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.map((contact) => (
              <tr key={contact.id} className="hover:bg-accent/40">
                <td className="px-4 py-3">
                  <div className="font-semibold text-foreground">{contact.name}</div>
                  <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
                    <Mail className="h-3 w-3" />
                    {contact.email}
                  </div>
                </td>
                <td className="px-3 py-3">
                  <div className="font-medium">{contact.company}</div>
                  <div className="text-[11px] text-muted-foreground">{contact.role}</div>
                </td>
                <td className="px-3 py-3">
                  <span className="rounded-md bg-muted px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
                    {contact.tier}
                  </span>
                </td>
                <td className="px-3 py-3">
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[10px] font-semibold",
                      contact.status === "Active"
                        ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                        : contact.status === "Champion"
                        ? "bg-blue-500/15 text-blue-600 dark:text-blue-400"
                        : "bg-amber-500/15 text-amber-600 dark:text-amber-400"
                    )}
                  >
                    {contact.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-right font-mono font-semibold">
                  ${contact.arrPotential.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
