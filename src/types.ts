export type AccountType = 'Asset' | 'Liability' | 'Net Asset' | 'Revenue' | 'Expense';

export interface Tenant {
  id: string;
  name: string;
}

export interface Institution {
  id: string;
  tenantId: string;
  name: string;
}

export interface ChartOfAccount {
  id: string;
  tenantId: string;
  code: string;
  name: string;
  type: AccountType;
}

export interface JournalLine {
  id: string;
  accountId: string;
  debit: number;
  credit: number;
}

export interface JournalEntry {
  id: string;
  institutionId: string;
  date: string;
  description: string;
  lines: JournalLine[];
}

export type ViewState = 
  | 'dashboard' 
  | 'coa' 
  | 'journal' 
  | 'general_ledger' 
  | 'trial_balance' 
  | 'reports'
  | 'settings'
  | 'profile'
  | 'preferences';
