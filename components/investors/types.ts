export interface FinancialHighlight {
  year: number;
  income: number;
  aum: number;
  debentures: number;
}

export interface Milestone {
  year: number;
  month: string;
  day: string;
  milestone: string;
  description?: string;
  status: "completed" | "upcoming";
}

export interface InvestorResource {
  title: string;
  description: string;
  type: string;
}
