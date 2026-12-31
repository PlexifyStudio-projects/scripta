import { Icon } from '@/components/ui/Icon/Icon';

interface CreatedToastProps {
  /** Nombre y número de ficha */
  patient: string;
  onClose: () => void;
}

/**
 * El aviso de la aplicación al crear un paciente: entra por la derecha y su barra cuenta lo que
 * le queda. Con el ratón encima, espera.
 */
export function CreatedToast({ patient, onClose }: CreatedToastProps) {
  return (
    <div
      className="created-toast"
      role="status"
      onAnimationEnd={(event) => {
        if (event.animationName === 'created-out') onClose();
      }}
    >
      <span className="created-toast__icon">
        <Icon name="check" />
      </span>
      <p>
        <strong>Done</strong>
        Patient created: <span translate="no">{patient}</span>
      </p>
      <button type="button" aria-label="Dismiss" onClick={onClose}>
        <Icon name="close" />
      </button>
      <i className="created-toast__time" />
    </div>
  );
}
