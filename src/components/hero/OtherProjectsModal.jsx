import { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Folder } from "lucide-react";
import {
  startCardFlip,
  moveCardFlip,
  endCardFlip,
  cancelCardFlip,
  leaveCardFlip,
} from "../../utils/cardFlip";
import { projectIcons } from "../../data/portfolioData";
import {
  hasKeyboardModifier,
  isEditableShortcutTarget,
} from "../../utils/keyboardShortcuts";
import { getRenderableListValues } from "../../utils/listRendering";
import { getListItemKey } from "../../utils/listRendering";
import { FaGithub, FaKaggle } from "react-icons/fa";
import { SiHuggingface } from "react-icons/si";
import { ExternalLink } from "lucide-react";
import { Download } from "lucide-react";
import {
  extractHfRepoId,
  extractKaggleRef,
  formatDownloadCount,
  useDatasetDownloads,
  useKaggleDownloads,
} from "./contentTabs/useDatasetDownloads";

const OtherProjectsModal = ({ isOpen, onClose, projects }) => {
  const contentRef = useRef(null);

  const hfDownloads = useDatasetDownloads(
    projects.map((project) => project.dataset)
  );
  const kaggleDownloads = useKaggleDownloads(
    projects.map((project) => project.kaggleDataset)
  );

  const focusContent = useCallback(() => {
    contentRef.current?.focus();
  }, []);

  const scrollContent = useCallback((direction) => {
    const content = contentRef.current;
    if (!content) return;
    const distance = Math.max(160, Math.round(content.clientHeight * 0.8));
    content.scrollBy({ top: distance * direction, behavior: "smooth" });
  }, []);

  useLayoutEffect(() => {
    if (!isOpen) return undefined;
    focusContent();
  }, [focusContent, isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    focusContent();

    const handleKeyDown = (event) => {
      if (hasKeyboardModifier(event)) return;
      if (isEditableShortcutTarget(event.target)) return;

      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      const isSpaceKey =
        event.code === "Space" || event.key === " " || event.key === "Spacebar";
      if (isSpaceKey) {
        if (
          event.target instanceof HTMLElement &&
          event.target.closest('button, a, [role="button"]')
        ) {
          return;
        }
        event.preventDefault();
        scrollContent(event.shiftKey ? -1 : 1);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [focusContent, isOpen, scrollContent, onClose]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="other-projects-modal-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="other-projects-modal-card"
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="other-projects-modal-header">
            <div className="other-projects-modal-title">
              <FaGithub size={24} />
              <h3>Other Projects</h3>
              <span className="other-projects-count">{projects.length}</span>
            </div>
            <button className="other-projects-modal-close" onClick={onClose}>
              <X size={20} />
            </button>
          </div>

          <div
            className="other-projects-modal-content"
            ref={contentRef}
            tabIndex={0}
          >
            <div className="projects-grid other-projects-grid">
              {projects.map((project, index) => {
                const ProjectIcon = projectIcons[project.title] || Folder;
                const techTags = getRenderableListValues(project.tech);
                const hfRepoId = project.dataset
                  ? extractHfRepoId(project.dataset)
                  : null;
                const downloadCount = hfRepoId
                  ? hfDownloads[hfRepoId]
                  : null;
                const kaggleRef = project.kaggleDataset
                  ? extractKaggleRef(project.kaggleDataset)
                  : null;
                const kaggleCount = kaggleRef
                  ? kaggleDownloads[kaggleRef]
                  : null;

                return (
                  <div
                    key={`${project.title || "project"}-${index}`}
                    className="project-card other-project-card"
                    data-shortcut-target="true"
                    aria-label={`${project.title} project card`}
                    role="group"
                    tabIndex={-1}
                    onPointerDown={startCardFlip}
                    onPointerMove={moveCardFlip}
                    onPointerUp={endCardFlip}
                    onPointerCancel={cancelCardFlip}
                    onPointerLeave={leaveCardFlip}
                  >
                    <div className="project-card-front">
                      {project.badge && (
                        <span className={`project-badge${project.badge === "1st Place" ? " first-place" : ""}`}>
                          {project.badge}
                        </span>
                      )}
                      <div className="project-header">
                        <ProjectIcon size={20} />
                      </div>
                      <div className="project-body">
                        <div className="project-meta">
                          <span className="project-cat">{project.category}</span>
                          <span className="project-stats">{project.stats}</span>
                        </div>
                        <h3 className="project-title">{project.title}</h3>
                        <p className="project-subtitle">{project.subtitle}</p>
                        {project.description && (
                          <p className="project-desc">{project.description}</p>
                        )}
                        <div className="project-tech">
                          {techTags.map((tech, techIndex) => (
                            <span
                              key={getListItemKey(
                                `${project.title || "project"}-tech`,
                                tech,
                                techIndex
                              )}
                              className="tech-tag"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        <div className="project-card-links">
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="project-card-link"
                              data-shortcut-target="true"
                              aria-label={`${project.title} GitHub`}
                              title={`${project.title} GitHub`}
                            >
                              <FaGithub size={14} />
                            </a>
                          )}
                          {project.demo && (
                            <a
                              href={project.demo}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="project-card-link demo"
                              data-shortcut-target="true"
                              aria-label={`${project.title} live demo`}
                              title={`${project.title} live demo`}
                            >
                              <ExternalLink size={14} />
                            </a>
                          )}
                          {project.dataset && (
                            <a
                              href={project.dataset}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="project-card-link"
                              title="Hugging Face Dataset"
                              data-shortcut-target="true"
                              aria-label={`${project.title} Hugging Face dataset`}
                            >
                              <SiHuggingface size={14} />
                            </a>
                          )}
                          {hfRepoId && typeof downloadCount === "number" && (
                            <span
                              className="project-dataset-downloads"
                              title="All-time Hugging Face downloads"
                            >
                              <Download size={10} />
                              {formatDownloadCount(downloadCount)}
                            </span>
                          )}
                          {project.kaggleDataset && (
                            <a
                              href={project.kaggleDataset}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="project-card-link"
                              title="Kaggle Dataset"
                              data-shortcut-target="true"
                              aria-label={`${project.title} Kaggle dataset`}
                            >
                              <FaKaggle size={14} />
                            </a>
                          )}
                          {kaggleRef && typeof kaggleCount === "number" && (
                            <span
                              className="project-dataset-downloads"
                              title="All-time Kaggle downloads"
                            >
                              <Download size={10} />
                              {formatDownloadCount(kaggleCount)}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="project-card-back" aria-hidden="true">
                      <ProjectIcon size={26} />
                      <span className="project-card-back-title">{project.title}</span>
                      <span className="project-card-back-hint">the flip side</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default OtherProjectsModal;
