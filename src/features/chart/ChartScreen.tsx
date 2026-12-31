import { AppFrame } from '@/features/app/AppFrame';
import { ExercisesContent, OrdersContent } from '@/features/chart/ChartTabs';

export function OrdersScreen() {
  return (
    <AppFrame
      tab="Orders"
      label="The orders of a patient: a therapy order, a communication report and a case conference, each with its author and date"
    >
      <OrdersContent />
    </AppFrame>
  );
}

export function ExercisesScreen() {
  return (
    <AppFrame
      tab="Exercises"
      label="A home program with four exercises, their repetitions and how often to do them"
    >
      <ExercisesContent />
    </AppFrame>
  );
}
