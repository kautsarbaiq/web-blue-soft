export interface DotnetProject {
  badge: string
  name: string
  caption: string
}

export interface DotnetProjectGroup {
  label: string
  projects: DotnetProject[]
}

const CAPTION = '.NET platform'

export const dotnetProjectGroups: DotnetProjectGroup[] = [
  {
    label: 'Travel & Tourism',
    projects: [
      { badge: 'T', name: 'TravelAi', caption: CAPTION },
      { badge: 'CP', name: 'Cyprus Paradise', caption: CAPTION },
      { badge: 'CP', name: 'Cyprus Premier', caption: CAPTION },
      { badge: 'TP', name: 'Turkey Paradise', caption: CAPTION },
      { badge: 'TP', name: 'Turkey Premier', caption: CAPTION },
      { badge: 'MP', name: 'Malta Paradise', caption: CAPTION },
      { badge: 'PW', name: 'Premier World Choice', caption: CAPTION },
    ],
  },
  {
    label: 'Banking & Finance',
    projects: [
      { badge: 'UB', name: 'United Bank Limited', caption: CAPTION },
      { badge: 'DB', name: 'DBS Bank (Singapore)', caption: CAPTION },
      { badge: 'FM', name: 'Fondit Malaysia', caption: CAPTION },
      { badge: 'PA', name: 'PAF (Provident Allocation Fund)', caption: CAPTION },
      { badge: 'AB', name: 'POS for Allied Bank Limited', caption: CAPTION },
    ],
  },
  {
    label: 'CRM, HR & Government',
    projects: [
      { badge: 'TC', name: 'Telenor CRM', caption: CAPTION },
      { badge: 'SC', name: 'SOHO CRM', caption: CAPTION },
      { badge: 'MA', name: 'Marhaba (UAE Immigration)', caption: CAPTION },
      { badge: 'HR', name: 'HRMS for Dubai Clients', caption: CAPTION },
    ],
  },
  {
    label: 'Platforms, ERP & Real Estate',
    projects: [
      { badge: 'LH', name: 'Logistics Hub', caption: CAPTION },
      { badge: 'KL', name: 'KL Gateway', caption: CAPTION },
      { badge: 'MM', name: 'Monster Malaysia', caption: CAPTION },
      { badge: 'eL', name: 'eLaw.my', caption: CAPTION },
      { badge: 'KC', name: 'ERP for Kidney Center Hospital', caption: CAPTION },
      { badge: 'LR', name: 'Loho Realty', caption: CAPTION },
    ],
  },
]
