import {
  additional,
  documents,
  exercises,
  medical,
  orders,
} from '@/features/chart/chartRecords';
import { Icon } from '@/components/ui/Icon/Icon';

export function MedicalContent() {
  return (
    <div className="app-chart">
      <div className="app-panel">
        <h4>Care contacts</h4>
        <dl className="app-chart__facts">
          {medical.contacts.map(([name, value]) => (
            <div key={name} className="app-chart__wide">
              <dt>{name}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="app-panel">
        <h4>Diagnoses</h4>
        <ul className="chart-list">
          {medical.diagnoses.map(([code, name]) => (
            <li key={code}>
              <span className="chart-list__code">{code}</span>
              <strong>{name}</strong>
            </li>
          ))}
        </ul>
      </div>
      <div className="app-panel">
        <h4>Medications</h4>
        <ul className="chart-list">
          {medical.medications.map(([name, use]) => (
            <li key={name}>
              <span>
                <strong>{name}</strong>
                <small>{use}</small>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function AdditionalContent() {
  return (
    <div className="app-chart">
      {additional.map(([name, value]) => (
        <div key={name} className="app-panel">
          <h4>{name}</h4>
          <p>{value}</p>
        </div>
      ))}
    </div>
  );
}

export function ExercisesContent() {
  return (
    <div className="app-panel">
      <h4>Home program</h4>
      <ul className="chart-list">
        {exercises.map(([name, dose, often]) => (
          <li key={name}>
            <strong>{name}</strong>
            <span>{dose}</span>
            <span>{often}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function DocumentsContent() {
  return (
    <div className="app-panel">
      <h4>Certification period 12/04/26 to 02/01/27</h4>
      <ul className="chart-list">
        {documents.map(([name, kind, date]) => (
          <li key={`${name}-${date}`}>
            <span className="chart-list__file">
              <Icon name="chart" />
              <strong>{name}</strong>
            </span>
            <span>{kind}</span>
            <span>{date}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function OrdersContent() {
  return (
    <div className="app-panel">
      <h4>Orders and communication</h4>
      <ul className="chart-list">
        {orders.map(([kind, about, author, date]) => (
          <li key={kind}>
            <span>
              <strong>{kind}</strong>
              <small>{about}</small>
            </span>
            <span>{author}</span>
            <span>{date}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
