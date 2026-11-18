import {type MouseEvent, useCallback, useEffect, useRef, useState} from "react";
import {projects} from "../lib/projects.ts";

const projectFromHash = (): string | null => {
  const id = decodeURIComponent(window.location.hash.slice(1));
  return projects.some((project) => project.id === id) ? id : null;
};

/**
 * Keeps the open project modal in sync with the URL hash (`/#<project id>`), so a project can be
 * linked directly and the browser back button closes the modal.
 */
export default function useProjectHash() {
  // Starts closed so the client's first render matches the prerendered HTML; the hash is read after mount.
  const [projectId, setProjectId] = useState<string | null>(null);
  // Whether the open project's history entry was pushed by this page (card click) and can be popped.
  const pushedEntry = useRef(false);

  useEffect(() => {
    const sync = () => setProjectId(projectFromHash());
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  // Card links set the hash themselves (`href="#id"`); this only records that the entry is ours.
  const markOpened = useCallback((e: MouseEvent) => {
    // Modified clicks open the link in a new tab/window and leave this page's history alone.
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    pushedEntry.current = true;
  }, []);

  const close = useCallback(() => {
    setProjectId(null);
    if (pushedEntry.current) {
      pushedEntry.current = false;
      window.history.back();
    } else {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }, []);

  return {projectId, markOpened, close};
}
