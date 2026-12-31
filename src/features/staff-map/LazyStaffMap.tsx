import { lazy, Suspense } from 'react';

const StaffMap = lazy(async () => {
  const module = await import('@/features/staff-map/StaffMap');
  return { default: module.StaffMap };
});

/** El mapa pesa: se descarga aparte, sin frenar el resto de la página. */
export function LazyStaffMap() {
  return (
    <Suspense fallback={<div className="staff-map staff-map--loading" />}>
      <StaffMap />
    </Suspense>
  );
}
