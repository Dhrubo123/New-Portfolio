import { useEffect } from 'react';
import { X, Download, FileText } from 'lucide-react';
import './CVModal.css';

const CVModal = ({ isOpen, onClose }) => {
  const cvPath = '/Aparup Barua_Final Cv.pdf';

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <div className="cv-modal-overlay" onClick={onClose}>
      <div className="cv-modal" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="cv-modal-header">
          <div className="cv-modal-title">
            <FileText size={22} className="cv-modal-icon" />
            <span>Aparup Barua — CV Preview</span>
          </div>
          <div className="cv-modal-actions">
            <a
              href={cvPath}
              download="Aparup_Barua_CV.pdf"
              className="cv-download-btn"
              aria-label="Download CV"
            >
              <Download size={18} />
              <span>Download</span>
            </a>
            <button className="cv-close-btn" onClick={onClose} aria-label="Close">
              <X size={22} />
            </button>
          </div>
        </div>

        {/* PDF Viewer */}
        <div className="cv-modal-body">
          <iframe
            src={`${cvPath}#toolbar=0&navpanes=0&scrollbar=1`}
            title="Aparup Barua CV"
            className="cv-iframe"
          />
        </div>

        {/* Footer */}
        <div className="cv-modal-footer">
          <p className="cv-footer-hint">Press <kbd>Esc</kbd> to close &nbsp;·&nbsp; Click outside to dismiss</p>
          <a
            href={cvPath}
            download="Aparup_Barua_CV.pdf"
            className="cv-download-btn cv-download-btn--footer"
          >
            <Download size={16} />
            <span>Download CV</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default CVModal;
