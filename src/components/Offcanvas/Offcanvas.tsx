import styles from './Offcanvas.module.scss';

interface OffcanvasProps {
  isOpen: boolean;
  width?: string;
  children: React.ReactNode;
}

const Offcanvas = ({ isOpen, width, children }: OffcanvasProps) => {
  return (
    <div
      className={`${styles.offcanvas} ${isOpen ? styles.open : ''}`}
      style={width ? { width } : undefined}
      inert={!isOpen}
    >
      {children}
    </div>
  );
};

export default Offcanvas;
