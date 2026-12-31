import { ButtonLink } from '@/components/ui/Button/ButtonLink';
import { FactList } from '@/components/ui/FactList/FactList';
import { comingSoon, included } from '@/config/inclusion';
import { pages } from '@/config/pages';
import { payroll } from '@/features/showcase/content/billing';
import { oasis } from '@/features/showcase/content/notes';
import { chartTabs } from '@/features/showcase/content/patients';
import { Peek } from '@/features/showcase/Peek';

/** Una pantalla por área, en el mismo orden que la lista */
const peeks = [chartTabs[3]?.peek, oasis[0]?.peek, payroll[0]?.peek];

export function Inclusion() {
  return (
    <div className="inclusion">
      {included.map(({ area, items }, index) => {
        const peek = peeks[index];
        return (
          <section key={area} className="inclusion__area">
            <div className="inclusion__stage">
              <h2>{area}</h2>
              {peek && <Peek peek={peek} />}
            </div>
            <FactList items={items} />
          </section>
        );
      })}
      <aside className="inclusion__soon">
        <p className="tag">Coming soon</p>
        {comingSoon.map(({ name, detail }) => (
          <div key={name}>
            <h2>{name}</h2>
            <p>{detail}</p>
          </div>
        ))}
        <ButtonLink variant="inverse" to={pages.operations.path}>
          See Operations
        </ButtonLink>
      </aside>
    </div>
  );
}
