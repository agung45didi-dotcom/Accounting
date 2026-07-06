import { ChartOfAccount, Institution, JournalEntry, Tenant } from './types';

export const INITIAL_TENANTS: Tenant[] = [
  { id: 't1', name: 'Yayasan Pendidikan Al-Ikhlas' },
  { id: 't2', name: 'Yayasan Kasih Bunda' },
];

export const INITIAL_INSTITUTIONS: Institution[] = [
  { id: 'i1', tenantId: 't1', name: 'SD Al-Ikhlas' },
  { id: 'i2', tenantId: 't1', name: 'SMP Al-Ikhlas' },
  { id: 'i3', tenantId: 't2', name: 'Panti Asuhan Kasih Bunda' },
];

export const INITIAL_COA: ChartOfAccount[] = [
  // Assets
  { id: 'a1', tenantId: 't1', code: '1110', name: 'Kas di Tangan', type: 'Asset' },
  { id: 'a2', tenantId: 't1', code: '1120', name: 'Kas di Bank', type: 'Asset' },
  { id: 'a3', tenantId: 't1', code: '1210', name: 'Piutang SPP', type: 'Asset' },
  { id: 'a4', tenantId: 't1', code: '1310', name: 'Perlengkapan Kantor', type: 'Asset' },
  
  // Liabilities
  { id: 'l1', tenantId: 't1', code: '2110', name: 'Hutang Usaha', type: 'Liability' },
  { id: 'l2', tenantId: 't1', code: '2120', name: 'Pendapatan Diterima Dimuka', type: 'Liability' },

  // Net Assets
  { id: 'na1', tenantId: 't1', code: '3110', name: 'Aset Netto Tidak Terikat', type: 'Net Asset' },
  { id: 'na2', tenantId: 't1', code: '3120', name: 'Aset Netto Terikat Sementara', type: 'Net Asset' },

  // Revenues
  { id: 'r1', tenantId: 't1', code: '4110', name: 'Pendapatan SPP', type: 'Revenue' },
  { id: 'r2', tenantId: 't1', code: '4120', name: 'Pendapatan Sumbangan (Infaq)', type: 'Revenue' },
  { id: 'r3', tenantId: 't1', code: '4130', name: 'Pendapatan Bantuan Pemerintah', type: 'Revenue' },

  // Expenses
  { id: 'e1', tenantId: 't1', code: '5110', name: 'Beban Gaji Pegawai', type: 'Expense' },
  { id: 'e2', tenantId: 't1', code: '5120', name: 'Beban Operasional Kantor', type: 'Expense' },
  { id: 'e3', tenantId: 't1', code: '5130', name: 'Beban Pemeliharaan Gedung', type: 'Expense' },
];

export const INITIAL_JOURNALS: JournalEntry[] = [
  {
    id: 'j1',
    institutionId: 'i1',
    date: '2023-10-01',
    description: 'Penerimaan SPP Bulan Oktober',
    lines: [
      { id: 'jl1', accountId: 'a2', debit: 15000000, credit: 0 },
      { id: 'jl2', accountId: 'r1', debit: 0, credit: 15000000 },
    ]
  },
  {
    id: 'j2',
    institutionId: 'i1',
    date: '2023-10-05',
    description: 'Pembayaran Gaji Guru',
    lines: [
      { id: 'jl3', accountId: 'e1', debit: 12000000, credit: 0 },
      { id: 'jl4', accountId: 'a2', debit: 0, credit: 12000000 },
    ]
  },
  {
    id: 'j3',
    institutionId: 'i1',
    date: '2023-10-10',
    description: 'Sumbangan Donatur',
    lines: [
      { id: 'jl5', accountId: 'a2', debit: 5000000, credit: 0 },
      { id: 'jl6', accountId: 'r2', debit: 0, credit: 5000000 },
    ]
  },
  {
    id: 'j4',
    institutionId: 'i1',
    date: '2023-10-15',
    description: 'Pembelian Perlengkapan Kantor',
    lines: [
      { id: 'jl7', accountId: 'a4', debit: 1500000, credit: 0 },
      { id: 'jl8', accountId: 'a1', debit: 0, credit: 1500000 },
    ]
  }
];

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(amount);
};
