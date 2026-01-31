
export enum AssetType {
  LIQUID = 'LIQUID',
  FIXED = 'FIXED',
}

export enum PropertyCategory {
  HOUSE = 'HOUSE',
  LAND = 'LAND',
  CAR = 'CAR',
  OTHER = 'OTHER'
}

export enum AssetUsage {
  LIVING = 'LIVING',
  RENTING = 'RENTING',
  VACANT = 'VACANT',
  RENOVATING = 'RENOVATING'
}

export enum Priority {
  CRITICAL = 'CRITICAL',
  HIGH = 'HIGH',
  MEDIUM = 'MEDIUM',
  LOW = 'LOW'
}

export type CurrencyCode = 'GEL' | 'USD' | 'EUR';

export interface InsuranceDetails {
  provider: string;
  coverageAmount: number;
  monthlyCost: number;
  expiryDate: string;
  nextPaymentDate: string;
  policyNumber?: string;
  isInsured: boolean;
}

export interface MaintenanceLog {
  lastService?: string;
  nextService?: string;
  serviceType?: string;
  estimatedCost?: number;
  isCritical?: boolean;
}

export enum ExpenseType {
  FAMILY = 'FAMILY',
  UTILITIES = 'UTILITIES', 
  WATER = 'WATER',
  GAS = 'GAS',
  MOBILE = 'MOBILE',
  INTERNET = 'INTERNET',
  LOAN = 'LOAN',
  PERSONAL = 'PERSONAL',
  LUNCH = 'LUNCH',
  INSURANCE = 'INSURANCE', 
  MAINTENANCE = 'MAINTENANCE',
  SMOKING = 'SMOKING',
  EDUCATION = 'EDUCATION',
  CLEANING = 'CLEANING',
  SAVINGS = 'SAVINGS',
  OTHER = 'OTHER'
}

export type PayoutInterval = 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'ONCE';

export interface ExpensePipe {
  id: string;
  name: string;
  providerName?: string;
  type: ExpenseType;
  customGroupName?: string;
  priority: Priority;
  totalBalance: number;
  disbursementAmount: number;
  interval: PayoutInterval;
  payoutTime: string;
  spentThisMonth: number;
  scheduledDay?: number;
  scheduledDate?: string;
  accountNumber?: string;
  isLiveSynced?: boolean;
  isLocked?: boolean; 
  description?: string;
}

export interface Asset {
  id: string;
  name: string;
  type: AssetType;
  category: PropertyCategory;
  usage: AssetUsage;
  value: number;
  location?: string;
  address?: string;
  area?: number;
  licensePlate?: string;
  model?: string;
  description?: string;
  growthRate?: number;
  valuationSource?: string;
  registryId?: string;
  imageUrl?: string;
  purchaseDate: string;
  purchasePrice?: number;
  color?: string;
  engineSpecs?: string;
  insurance?: InsuranceDetails;
  maintenance?: MaintenanceLog;
  isVerified: boolean;
}

export interface FinancialGoal {
  id: string;
  name: string;
  category: 'HOUSE' | 'TRAVEL' | 'CAR' | 'LUXURY' | 'OTHER';
  targetAmount: number;
  currentProgress: number;
  deadline: string;
  monthlyTarget: number;
  strategy?: string;
  status: 'ACTIVE' | 'DREAM' | 'REACHED';
}

export interface UserProfile {
  name: string;
  salary: number;
  currency: string;
  assets: Asset[];
  expenses: ExpensePipe[];
  monthlyExpenses: number;
  goals: FinancialGoal[];
  isDarkMode: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}
