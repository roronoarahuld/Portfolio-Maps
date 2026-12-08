import styles from './DropDownCard.module.scss';
import codepenSrc   from '../../assets/codepen.svg';
import bookSrc      from '../../assets/book.svg';
import briefcaseSrc from '../../assets/briefcase.svg';

/** Where each row takes the visitor (handled in LandingPage). */
export type ProfileShortcut = 'overview' | 'current-work' | 'skills';

const items: { icon: string; label: string; sub: string | null; action: ProfileShortcut; hint: string }[] = [
  {
    icon: bookSrc,
    label: 'Front-End Developer',
    sub: null,
    action: 'overview',
    hint: 'Open About overview',
  },
  {
    icon: briefcaseSrc,
    label: 'Homeville Group Consulting',
    sub: 'Currently working from March 2022',
    action: 'current-work',
    hint: 'Open Homeville Group Consulting in Work',
  },
  {
    icon: bookSrc,
    label: 'Team Lead',
    sub: 'Role in the current company',
    action: 'current-work',
    hint: 'Open Homeville Group Consulting in Work',
  },
  {
    icon: codepenSrc,
    label: 'UI/UX , HTML, CSS, Javascript, React ....',
    sub: 'Skills',
    action: 'skills',
    hint: 'Open About skills',
  },
];

interface DropdownCardProps {
  visible: boolean;
  onSelect: (action: ProfileShortcut) => void;
}

const DropdownCard = ({ visible, onSelect }: DropdownCardProps) => {
  return (
    <div className={`${styles.card} ${visible ? styles.cardVisible : ''}`} inert={!visible}>
      {items.map(({ icon, label, sub, action, hint }, i) => (
        <button
          key={i}
          type="button"
          className={styles.row}
          onClick={() => onSelect(action)}
          title={hint}
        >
          <div className={styles.iconWrap}>
            <img src={icon} alt="" width={17} height={17} />
          </div>
          <div className={styles.text}>
            <span className={styles.label}>{label}</span>
            {sub && <span className={styles.sub}>{sub}</span>}
          </div>
        </button>
      ))}
    </div>
  );
};

export default DropdownCard;
