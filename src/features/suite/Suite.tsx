import type { SuiteScreen } from '@/features/suite/SuiteWindow';
import { SuiteWindow } from '@/features/suite/SuiteWindow';
import { AccountingView } from '@/features/suite/views/AccountingView';
import { CertificationsView } from '@/features/suite/views/CertificationsView';
import { CosignView } from '@/features/suite/views/CosignView';
import { PatientsView } from '@/features/suite/views/PatientsView';
import { PayrollPanel } from '@/features/suite/views/PayrollPanel';
import { ReferralsView } from '@/features/suite/views/ReferralsView';
import { StaffView } from '@/features/suite/views/StaffView';
import { VisitsView } from '@/features/suite/views/VisitsView';

export type SuiteView =
  | 'visits'
  | 'patients'
  | 'referrals'
  | 'certifications'
  | 'cosign'
  | 'staff'
  | 'accounting';

interface SuiteProps {
  initial?: SuiteView;
  /** La visita del teléfono ya está firmada */
  signed?: boolean;
}

/** Scripta en el escritorio de una agencia inventada. */
export function Suite({ initial = 'visits', signed = false }: SuiteProps) {
  const screens: Record<SuiteView, SuiteScreen> = {
    visits: {
      label: 'Visits',
      title: 'Thursday, December 10',
      icon: 'calendar',
      content: <VisitsView signed={signed} />,
    },
    patients: {
      label: 'Patients',
      title: 'Active patients',
      icon: 'chart',
      content: <PatientsView />,
    },
    referrals: {
      label: 'Referrals',
      title: 'New referral',
      icon: 'orders',
      content: <ReferralsView />,
    },
    certifications: {
      label: 'Certifications',
      title: 'Certification periods, urgent first',
      icon: 'shield',
      content: <CertificationsView />,
    },
    cosign: {
      label: 'Co-sign',
      title: 'Notes waiting for you',
      icon: 'note',
      content: <CosignView />,
    },
    staff: {
      label: 'Staff',
      title: 'Visits this month',
      icon: 'team',
      content: <StaffView />,
    },
    accounting: {
      label: 'Accounting',
      title: 'Invoices and payroll',
      icon: 'invoice',
      content: (
        <>
          <AccountingView />
          <PayrollPanel />
        </>
      ),
    },
  };
  return (
    <SuiteWindow
      label="Scripta with a sample agency"
      screens={screens}
      initial={initial}
    />
  );
}
