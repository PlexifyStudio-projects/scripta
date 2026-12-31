import { AppFrame } from '@/features/app/AppFrame';
import { VisitBadge } from '@/features/app/VisitBadge';
import { sampleVisits } from '@/features/app/sampleChart';

export function PatientContent() {
  return (
    <div className="app-chart">
      <div className="app-panel">
        <h4>Personal information</h4>
        <dl className="app-chart__facts">
          <div className="app-chart__wide">
            <dt>Full name</dt>
            <dd>Alvarado, Rosalind</dd>
          </div>
          <div>
            <dt>Date of birth</dt>
            <dd>March 4, 1941</dd>
          </div>
          <div>
            <dt>Gender</dt>
            <dd>Female</dd>
          </div>
          <div className="app-chart__wide">
            <dt>Address</dt>
            <dd>Sample St, Pasadena, CA</dd>
          </div>
        </dl>
      </div>
      <div className="app-panel">
        <h4>Certification period</h4>
        <div className="app-chart__period">
          <span>
            <small>Start date</small>12/04/2026
          </span>
          <span>
            <small>End date</small>02/01/2027
          </span>
        </div>
        <div className="app-chart__frequency">
          <small>PT frequency</small>
          <p>
            <strong>1w1 2w4</strong> 12/06 to 01/09
          </p>
        </div>
        <dl className="app-chart__facts">
          <div className="app-chart__wide">
            <dt>Home health agency</dt>
            <dd>Sample Home Health</dd>
          </div>
        </dl>
      </div>
      <div className="app-panel">
        <h4>Visits</h4>
        <ul className="app-chart__visits">
          {sampleVisits.map(({ date, type, by, code, status }) => (
            <li key={date}>
              <span>{date}</span>
              <span>
                {type}
                <small>
                  {by}, {code}
                </small>
              </span>
              <VisitBadge status={status} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function PatientScreen() {
  return (
    <AppFrame
      tab="General info"
      label="A patient chart: personal information, the 60-day certification period with its PT frequency, and the list of visits with their status"
    >
      <PatientContent />
    </AppFrame>
  );
}
