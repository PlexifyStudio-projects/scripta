import type { RouteObject } from 'react-router';
import { SiteLayout } from '@/components/layout/SiteLayout/SiteLayout';
import { pages } from '@/config/pages';
import { BillingPage } from '@/pages/BillingPage';
import { ContactPage } from '@/pages/ContactPage';
import { DictationPage } from '@/pages/DictationPage';
import { HomePage } from '@/pages/HomePage';
import { IncludedPage } from '@/pages/IncludedPage';
import { NotesPage } from '@/pages/NotesPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { SchedulingPage } from '@/pages/SchedulingPage';
import { SecurityPage } from '@/pages/SecurityPage';
import { TeamsPage } from '@/pages/TeamsPage';
import { PatientsPage } from '@/pages/PatientsPage';
import { OrdersPage } from '@/pages/OrdersPage';
import { OperationsPage } from '@/pages/OperationsPage';
import { CoverageMapPage } from '@/pages/CoverageMapPage';
import { StaffingPage } from '@/pages/StaffingPage';
import { RestaffingPage } from '@/pages/RestaffingPage';
import { MessagesPage } from '@/pages/MessagesPage';
import { ReportsPage } from '@/pages/ReportsPage';

export const routes: RouteObject[] = [
  {
    element: <SiteLayout />,
    children: [
      { path: pages.home.path, element: <HomePage /> },
      { path: pages.notes.path, element: <NotesPage /> },
      { path: pages.dictation.path, element: <DictationPage /> },
      { path: pages.scheduling.path, element: <SchedulingPage /> },
      { path: pages.billing.path, element: <BillingPage /> },
      { path: pages.security.path, element: <SecurityPage /> },
      { path: pages.teams.path, element: <TeamsPage /> },
      { path: pages.included.path, element: <IncludedPage /> },
      { path: pages.contact.path, element: <ContactPage /> },
      { path: pages.patients.path, element: <PatientsPage /> },
      { path: pages.orders.path, element: <OrdersPage /> },
      { path: pages.operations.path, element: <OperationsPage /> },
      { path: pages.opsMap.path, element: <CoverageMapPage /> },
      { path: pages.opsStaffing.path, element: <StaffingPage /> },
      { path: pages.opsRestaff.path, element: <RestaffingPage /> },
      { path: pages.opsMessages.path, element: <MessagesPage /> },
      { path: pages.opsReports.path, element: <ReportsPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];
