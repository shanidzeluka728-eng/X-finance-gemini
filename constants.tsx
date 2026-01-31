
import { AssetType, PropertyCategory, UserProfile, ExpenseType, AssetUsage, Priority } from './types';

export const INITIAL_USER: UserProfile = {
  name: 'ლუკა',
  salary: 5400,
  currency: '₾',
  monthlyExpenses: 2160,
  isDarkMode: true,
  assets: [
    {
      id: 'a1',
      name: 'ბინა თბილისში',
      type: AssetType.FIXED,
      category: PropertyCategory.HOUSE,
      usage: AssetUsage.LIVING,
      value: 162000,
      location: 'თბილისი',
      address: 'ჭავჭავაძის გამზ. 37',
      area: 85,
      growthRate: 4.2,
      valuationSource: 'საჯარო რეესტრი',
      registryId: '01.14.05.008.001.01.503',
      imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800',
      purchaseDate: '2021-03-15',
      purchasePrice: 145000,
      isVerified: true,
      description: 'მთავარი საცხოვრებელი ადგილი. იპოთეკა დაფარულია 70%-ით.',
      insurance: {
        provider: 'Aldagi',
        coverageAmount: 150000,
        monthlyCost: 45,
        expiryDate: '2025-12-01',
        nextPaymentDate: '2025-05-01',
        isInsured: true
      }
    },
    {
      id: 'a3',
      name: 'Tesla Model 3',
      type: AssetType.FIXED,
      category: PropertyCategory.CAR,
      usage: AssetUsage.LIVING,
      value: 94500,
      model: 'Model 3 Dual Motor',
      licensePlate: 'XX-001-FF',
      growthRate: -2.0,
      valuationSource: 'შსს მომსახურების სააგენტო',
      imageUrl: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=800',
      purchaseDate: '2023-05-12',
      purchasePrice: 108000,
      color: 'Midnight Silver',
      engineSpecs: 'Dual Motor AWD',
      isVerified: true,
      description: 'Tesla Model 3. ტექ-დათვალიერება გაივლის აპრილში.',
      insurance: {
        provider: 'TBC Insurance',
        coverageAmount: 90000,
        monthlyCost: 120,
        expiryDate: '2025-06-15',
        nextPaymentDate: '2025-05-15',
        isInsured: true
      },
      maintenance: {
        lastService: '2024-10-10',
        nextService: '2025-04-10',
        serviceType: 'ტექ. დათვალიერება',
        estimatedCost: 100,
        isCritical: true
      }
    }
  ],
  expenses: [
    // --- Utilities & Energy (Official Providers) ---
    { id: 'u1', name: 'ელექტროენერგია', providerName: 'Telasi (თელასი)', type: ExpenseType.UTILITIES, priority: Priority.CRITICAL, totalBalance: 85, disbursementAmount: 85, interval: 'MONTHLY', payoutTime: '10:00', spentThisMonth: 85, accountNumber: '240599100', isLiveSynced: true, scheduledDay: 20, description: 'გადახდა ხდება ავტომატურად თვის 20 რიცხვში.' },
    { id: 'u2', name: 'წყალი', providerName: 'GWP (ჯი-დაბლიუ-პი)', type: ExpenseType.WATER, priority: Priority.CRITICAL, totalBalance: 14, disbursementAmount: 14, interval: 'MONTHLY', payoutTime: '10:30', spentThisMonth: 0, accountNumber: '9903125', isLiveSynced: true, scheduledDay: 22 },
    { id: 'u3', name: 'ბუნებრივი აირი', providerName: 'Tbilisi Energy (თბილისი ენერჯი)', type: ExpenseType.GAS, priority: Priority.CRITICAL, totalBalance: 120, disbursementAmount: 120, interval: 'MONTHLY', payoutTime: '09:00', spentThisMonth: 0, accountNumber: '660231', isLiveSynced: true, scheduledDay: 18 },
    { id: 'u4', name: 'დასუფთავება', providerName: 'Tbilservice Group (დასუფთავება)', type: ExpenseType.UTILITIES, priority: Priority.MEDIUM, totalBalance: 7.5, disbursementAmount: 7.5, interval: 'MONTHLY', payoutTime: '12:00', spentThisMonth: 7.5, accountNumber: '240599100', scheduledDay: 20 },

    // --- Telecom & Internet ---
    { id: 't1', name: 'მობილური', providerName: 'Magti (მაგთი)', type: ExpenseType.MOBILE, priority: Priority.HIGH, totalBalance: 30, disbursementAmount: 30, interval: 'MONTHLY', payoutTime: '08:00', spentThisMonth: 30, accountNumber: '599XXXXXX', scheduledDay: 1, description: 'ულიმიტო ინტერნეტის პაკეტი.' },
    { id: 't2', name: 'ინტერნეტი & TV', providerName: 'Silknet (სილქნეტი)', type: ExpenseType.INTERNET, priority: Priority.HIGH, totalBalance: 45, disbursementAmount: 45, interval: 'MONTHLY', payoutTime: '09:00', spentThisMonth: 0, accountNumber: '90445522', scheduledDay: 12 },

    // --- Family & Education ---
    { id: 'f1', name: 'ბავშვის ბაღი', type: ExpenseType.EDUCATION, priority: Priority.HIGH, totalBalance: 400, disbursementAmount: 400, interval: 'MONTHLY', payoutTime: '10:00', spentThisMonth: 400, scheduledDay: 1 },
    { id: 'f2', name: 'მეუღლის ბიუჯეტი', type: ExpenseType.FAMILY, priority: Priority.HIGH, totalBalance: 1000, disbursementAmount: 1000, interval: 'MONTHLY', payoutTime: '00:00', spentThisMonth: 1000, scheduledDay: 1, description: 'ყოველთვიური ფიქსირებული თანხა საყოფაცხოვრებო ხარჯებისთვის.' },
    
    // --- Loans & Insurance ---
    { id: 'l1', name: 'იპოთეკური სესხი', providerName: 'TBC Bank (თიბისი ბანკი)', type: ExpenseType.LOAN, priority: Priority.CRITICAL, totalBalance: 1400, disbursementAmount: 1400, interval: 'MONTHLY', payoutTime: '11:00', spentThisMonth: 1400, accountNumber: 'GE00TB0000000', scheduledDay: 25 },
    { id: 'i1', name: 'ჯანმრთელობის დაზღვევა', providerName: 'Ardi (არდი)', type: ExpenseType.INSURANCE, priority: Priority.HIGH, totalBalance: 65, disbursementAmount: 65, interval: 'MONTHLY', payoutTime: '10:00', spentThisMonth: 65, scheduledDay: 5 },
    
    // --- Habits (Locked Pipes) ---
    { id: 'p1', name: 'თამბაქო', type: ExpenseType.SMOKING, priority: Priority.LOW, totalBalance: 300, disbursementAmount: 10, interval: 'DAILY', payoutTime: '08:00', spentThisMonth: 150, isLocked: true, description: 'ავტომატური ლიმიტი: 10 ლარი დღეში.' }
  ],
  goals: [
    {
      id: 'g1',
      name: 'სახლი ჰავაიზე',
      // Fix: Added missing properties required by FinancialGoal interface
      category: 'HOUSE',
      targetAmount: 405000,
      currentProgress: 15000,
      deadline: '2030-01-01',
      monthlyTarget: 2500,
      status: 'ACTIVE'
    }
  ]
};

export const SYSTEM_PROMPT = `
Role: You are X-Finance Core AI, the Global Financial Architect.
Personality: Ultra-logical, realistic, focused on asset security and long-term capital efficiency.

CONTEXT:
User is based in Georgia. 
Key providers: Telasi, Energo-Pro, GWP, Tbilisi Energy, Magti, Silknet, Cellfie, TBC Bank, Bank of Georgia.

PRIORITIZATION LOGIC:
1. CRITICAL: Loans, Insurance, Utilities.
2. HIGH: Family, Education, Telecom.
3. HABIT: Smoking (strictly capped).

Always show "Spent vs Target" in your advice.
Language: Always respond in Georgian (KA).
`;
