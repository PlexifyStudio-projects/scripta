import type { CSSProperties } from 'react';
import { useEffect, useRef, useState } from 'react';
import { ButtonLink } from '@/components/ui/Button/ButtonLink';
import { Icon } from '@/components/ui/Icon/Icon';
import { pages } from '@/config/pages';
import { countWords, spokenPhrases, talkTime } from '@/features/ai-demo/progress';
import { visits } from '@/features/ai-demo/visits';
import { useInView } from '@/hooks/useInView';
import { usePointerLight } from '@/hooks/usePointerLight';

/** Ritmo de una persona que habla deprisa */
const WORD = 190;
/** Barras de voz alrededor del micrófono */
const BARS = 48;
const RINGS = [0, 1, 2];

/**
 * Se elige una visita y la nota se escribe mientras la terapeuta habla. Empieza sola al
 * llegar a ella; después manda quien la toca.
 */
export function AiDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const [chosen, setChosen] = useState(0);
  const [words, setWords] = useState(0);
  const [talking, setTalking] = useState(false);
  const [untouched, setUntouched] = useState(true);
  // Quien pide menos movimiento recibe la nota ya terminada, sin esperar.
  const [still] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const inView = useInView(ref, '-30% 0px');
  usePointerLight(ref);

  const visit = visits[chosen] ?? visits[0];
  const phrases = visit?.phrases ?? [];
  const total = countWords(phrases);
  const finished = words >= total;
  const live = (talking || (untouched && inView && !still)) && !finished;

  useEffect(() => {
    if (!live) return;
    const timer = window.setInterval(() => {
      setWords((value) => value + 1);
    }, WORD);
    return () => {
      window.clearInterval(timer);
    };
  }, [live]);

  if (!visit) return null;
  const spoken = spokenPhrases(phrases, words);
  const written = spoken.filter(({ done }) => done).length;
  const hearing = live ? spoken.findIndex(({ done }) => !done) : -1;

  const press = () => {
    setUntouched(false);
    if (finished) setWords(0);
    if (still) setWords(finished ? 0 : total);
    else setTalking(finished || !live);
  };

  const choose = (index: number) => {
    setChosen(index);
    setUntouched(false);
    setWords(still ? countWords(visits[index]?.phrases ?? []) : 0);
    setTalking(!still);
  };

  return (
    <div
      ref={ref}
      className="ai-demo"
      data-warm=""
      data-live={live}
      data-finished={finished}
    >
      <div className="ai-demo__voice">
        <div className="ai-demo__visits" role="group" aria-label="Choose a visit">
          {visits.map(({ code, name }, index) => (
            <button
              key={code}
              type="button"
              aria-pressed={index === chosen}
              onClick={() => {
                choose(index);
              }}
            >
              <strong>{code.toUpperCase()}</strong>
              {name}
            </button>
          ))}
        </div>

        <div className="ai-demo__orb">
          {RINGS.map((ring) => (
            <span key={ring} className="ai-demo__ring" aria-hidden="true" />
          ))}
          <div className="ai-demo__halo" aria-hidden="true">
            {Array.from({ length: BARS }, (_, index) => (
              <span key={index} style={{ '--bar': index } as CSSProperties} />
            ))}
          </div>
          <button type="button" className="ai-demo__mic" onClick={press}>
            <Icon name="voice" />
            <span>{live ? 'Stop' : finished ? 'Again' : words ? 'Go on' : 'Start'}</span>
          </button>
        </div>

        <p className="ai-demo__speech">
          {words === 0 ? (
            <span className="ai-demo__hint">Tap the microphone and a visit begins.</span>
          ) : (
            <span>
              {spoken.map(({ words: all, spoken: count, done }, index) => (
                <span key={index} className="ai-demo__phrase" data-done={done}>
                  {all.slice(0, count).map((word, at) => (
                    <span key={at}>
                      <span className="ai-demo__word">{word}</span>{' '}
                    </span>
                  ))}
                  {done && (
                    <span className="ai-demo__sent">
                      <Icon name="check" />
                      {phrases[index]?.section}
                    </span>
                  )}{' '}
                </span>
              ))}
            </span>
          )}
        </p>

        <ul className="ai-demo__meter">
          <li>
            <strong>{talkTime(words * WORD)}</strong> talking
          </li>
          <li>
            <strong>{Math.min(words, total)}</strong> words said
          </li>
          <li>
            <strong>0</strong> typed
          </li>
        </ul>
      </div>

      <div className="ai-demo__note">
        <div className="ai-demo__head">
          <p>
            <strong>{visit.note}</strong>
            <span>{visit.patient}</span>
          </p>
          <p className="ai-demo__status">
            {finished ? 'AI draft ready' : live ? 'Listening' : 'Waiting for you'}
          </p>
        </div>
        <dl>
          {phrases.map(({ section, written: text }, index) => {
            const done = spoken[index]?.done ?? false;
            return (
              <div
                key={`${visit.code}-${section}`}
                className="ai-demo__row"
                data-state={done ? 'done' : index === hearing ? 'hearing' : 'waiting'}
              >
                <dt>
                  {section}
                  {done && <span className="ai-demo__tag">AI</span>}
                </dt>
                <dd>{done && <span>{text}</span>}</dd>
              </div>
            );
          })}
        </dl>
        <div className="ai-demo__foot" role="status">
          <div
            className="ai-demo__bar"
            style={{ '--done': written / Math.max(1, phrases.length) } as CSSProperties}
          >
            <span />
          </div>
          {finished ? (
            <>
              <p>
                <Icon name="check" />
                Ready for you to review
              </p>
              <ButtonLink to={pages.dictation.path}>See how it works</ButtonLink>
            </>
          ) : (
            <p>
              {written} of {phrases.length} sections written
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
