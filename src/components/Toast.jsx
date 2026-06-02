import { useApp } from '../context/AppContext';

export default function Toast() {
  const { state } = useApp();
  const { toast } = state;

  return (
    <div style={{
      position: 'fixed',
      bottom: 'calc(var(--nav-height) + 12px)',
      left: '50%',
      transform: 'translateX(-50%)',
      background: '#1e293b',
      color: '#fff',
      padding: '9px 18px',
      borderRadius: 'var(--r-pill)',
      fontSize: 'var(--fs-sm)',
      zIndex: 999,
      opacity: toast.visible ? 1 : 0,
      transition: `opacity var(--dur-normal)`,
      pointerEvents: 'none',
      whiteSpace: 'nowrap',
    }}>
      {toast.msg}
    </div>
  );
}
