import { Link } from 'react-router';
import { pages } from '@/config/pages';

const questions = [
  {
    ask: 'Is patient information protected?',
    answer:
      'Yes. It is encrypted in transit and at rest, every sign-in is confirmed with a code, and we work under a signed HIPAA business associate agreement.',
    page: pages.security,
  },
  {
    ask: 'What if there’s no signal in the patient’s home?',
    answer:
      'The day’s patients and schedule are saved on the device, encrypted. A signature taken offline is sent when the connection returns.',
    page: pages.security,
  },
  {
    ask: 'Can each agency keep its own note?',
    answer:
      'Yes. Templates change by agency, visit type and discipline, and you decide which sections are required.',
    page: pages.notes,
  },
  {
    ask: 'Can assistants write notes?',
    answer:
      'PTAs, COTAs and STAs document their follow ups, and each note goes to the supervising therapist to co-sign.',
    page: pages.teams,
  },
  {
    ask: 'Do therapists sign every note?',
    answer:
      'No. Each therapist saves a signature once, in their profile, and Scripta adds it to their notes. In the home, only the patient signs.',
    page: pages.notes,
  },
  {
    ask: 'Can we bill and pay from the same place?',
    answer:
      'Yes. Completed visits go to the agency’s invoice and to the therapist’s payslip.',
    page: pages.billing,
  },
] as const;

/** Lo que alguien necesita saber antes de decidirse. */
export function Questions() {
  return (
    <div className="questions" data-reveal="group">
      {questions.map(({ ask, answer, page }) => (
        <details key={ask} name="questions">
          <summary>{ask}</summary>
          <p>
            {answer}{' '}
            <Link to={page.path} viewTransition>
              {page.label}
            </Link>
          </p>
        </details>
      ))}
    </div>
  );
}
