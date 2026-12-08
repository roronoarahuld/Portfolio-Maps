import { Component, type ErrorInfo, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import styles from './ProjectDetail.module.scss';

interface Props {
  onBack: () => void;
  children: ReactNode;
}

interface State {
  failed: boolean;
}

/**
 * If a project's detail page throws while rendering, show a message with a
 * way back instead of letting React unmount the whole app (a blank page).
 */
class DetailErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Project detail failed to render:', error, info.componentStack);
  }

  render() {
    if (!this.state.failed) return this.props.children;

    return createPortal(
      <div className={styles.layer} role="alertdialog" aria-labelledby="detail-error-title">
        <div className={styles.errorBox}>
          <h1 id="detail-error-title" className={styles.errorTitle}>
            This project couldn’t be shown
          </h1>
          <p className={styles.errorText}>
            Something went wrong while loading it. Try reloading the page.
          </p>
          <button type="button" className={styles.endBtn} onClick={this.props.onBack} autoFocus>
            Back to projects
          </button>
        </div>
      </div>,
      document.body,
    );
  }
}

export default DetailErrorBoundary;
