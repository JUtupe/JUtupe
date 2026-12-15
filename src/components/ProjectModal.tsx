import {useCallback, useEffect, useRef, useState, type KeyboardEvent} from "react";
import {motion} from "motion/react";
import {ArrowUpRight, ChevronLeft, ChevronRight, Maximize2, X} from "lucide-react";
import {PhotoSlider} from "react-photo-view";
import {projects} from "../lib/projects";
import {useScrollBlock} from "../hooks/useScrollBlock";

interface ProjectModalProps {
  projectId: string;
  onDismiss: () => void;
}

const control = "grid size-10 shrink-0 cursor-pointer place-items-center border border-white/20 text-white transition-colors hover:border-amber-300 hover:text-amber-300 focus-visible:outline-amber-300";
const number = (value: number) => String(value).padStart(2, "0");

export default function ProjectModal({projectId, onDismiss}: ProjectModalProps) {
  const project = projects.find(item => item.id === projectId)!;
  const {images, title} = project;
  const [index, setIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [dialog, setDialog] = useState<HTMLDialogElement | null>(null);
  const strip = useRef<HTMLDivElement>(null);

  useScrollBlock();

  // Open before mounting the header so Motion can measure its destination.
  const openDialog = useCallback((element: HTMLDialogElement | null) => {
    if (!element) return;
    element.showModal();
    setDialog(element);
    return () => element.close();
  }, []);

  useEffect(() => {
    strip.current?.children[index]?.scrollIntoView({block: "nearest", inline: "nearest"});
  }, [index, dialog]);

  const step = (direction: number) => setIndex(current => (current + direction + images.length) % images.length);

  function handleKey(event: KeyboardEvent) {
    if (zoomed && event.key === "Escape") {
      // PhotoSlider handles Escape. Prevent the native dialog from closing as well.
      event.preventDefault();
      return;
    }
    if (zoomed || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      step(event.key === "ArrowLeft" ? -1 : 1);
    }
  }

  return (
    <dialog
      ref={openDialog}
      aria-labelledby="project-title"
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-transparent p-0 text-white backdrop:bg-gray-950/85 backdrop:backdrop-blur-sm"
      onKeyDown={handleKey}
      onCancel={event => {
        event.preventDefault();
        if (zoomed) setZoomed(false);
        else onDismiss();
      }}
    >
      {dialog && <motion.div
        layoutRoot
        className="grid h-full place-items-center p-3 sm:p-6"
        onClick={event => { if (event.target === event.currentTarget) onDismiss(); }}
        initial={{opacity: 0}}
        animate={{opacity: 1}}
        exit={{opacity: 0}}
        transition={{duration: 0.1}}
      >
        <div className="flex max-h-[90dvh] w-full max-w-6xl flex-col">
          <motion.header
            layoutId={`project-card-${project.id}`}
            transition={{duration: 0.1, ease: "linear"}}
            className="flex shrink-0 items-center gap-4 border border-rose-500 border-b-rose-500/40 bg-gray-900 px-4 py-3 sm:px-6 sm:py-4"
          >
              <h2 id="project-title" className="neon-text-rose text-xl text-rose-400 sm:text-3xl">{title}</h2>
              <div className="segmented h-3 flex-1 bg-rose-500/30"/>
              <button type="button" className={control} aria-label="Close project" onClick={onDismiss}>
                <X size={21}/>
              </button>
          </motion.header>

          <motion.div
            className="corner-cut-br-25 overflow-y-auto overscroll-contain border-x border-b border-rose-500 bg-gray-900"
            initial={{opacity: 0, height: 0}}
            animate={{opacity: 1, height: "auto"}}
            transition={{duration: 0.1, ease: "linear", delay: 0.2}}
          >
            <div className="grid gap-5 p-4 sm:gap-7 sm:p-6 lg:grid-cols-[minmax(0,1.9fr)_minmax(18rem,1fr)]">
              <div className="min-w-0">
                <button
                  type="button"
                  className="relative grid w-full cursor-zoom-in place-items-center overflow-hidden bg-gray-950 outline-amber-300 sm:aspect-video sm:max-h-[48dvh]"
                  aria-label={`Enlarge ${title} image ${index + 1}`}
                  onClick={() => setZoomed(true)}
                >
                  <img src={images[index]} alt="" className="absolute inset-0 size-full object-cover opacity-30 blur-xl"/>
                  <img src={images[index]} alt={`${title} screenshot ${index + 1}`} className="relative max-h-[40dvh] w-full object-contain sm:absolute sm:inset-0 sm:h-full sm:max-h-none"/>
                  <span className="absolute right-2 bottom-2 bg-gray-950/85 p-2 text-white group-hover:text-amber-300">
                    <Maximize2 size={17}/>
                  </span>
                </button>

                {images.length > 1 && (
                  <div className="mt-3 flex items-center gap-2 sm:gap-3">
                    <button className={control} aria-label="Previous image" onClick={() => step(-1)}><ChevronLeft/></button>
                    <div ref={strip} className="flex flex-1 gap-2 overflow-x-auto [scrollbar-width:none]">
                      {images.map((image, i) => (
                        <button
                          key={image}
                          aria-label={`Show image ${i + 1}`}
                          aria-pressed={i === index}
                          className="h-12 shrink-0 cursor-pointer border-2 border-transparent opacity-55 transition hover:opacity-100 focus-visible:outline-offset-[-4px] aria-pressed:border-amber-300 aria-pressed:opacity-100 sm:h-16"
                          onClick={() => setIndex(i)}
                        >
                          <img src={image} alt="" className="h-full w-auto"/>
                        </button>
                      ))}
                    </div>
                    <span aria-live="polite" className="font-mono text-sm text-amber-300">{number(index + 1)}/{number(images.length)}</span>
                    <button className={control} aria-label="Next image" onClick={() => step(1)}><ChevronRight/></button>
                  </div>
                )}
              </div>

              <div className="flex flex-col items-start gap-4">
                {project.description && <p className="text-base leading-snug text-white sm:text-lg">{project.description}</p>}
                {project.about && <p className="font-sans text-base leading-relaxed text-gray-300">{project.about}</p>}
                {project.technologies && (
                  <ul aria-label="Technologies" className="flex flex-wrap gap-2">
                    {project.technologies.map(tech => (
                      <li key={tech} className="border border-neon-cyan/35 bg-neon-cyan/5 px-2 py-1 font-mono text-sm text-neon-cyan">{tech}</li>
                    ))}
                  </ul>
                )}
                {project.link && (
                  <a
                    href={project.link} target="_blank" rel="noopener noreferrer"
                    className="corner-cut-br-15 mt-auto flex w-full items-center justify-between bg-amber-300 px-4 py-3 text-gray-950 transition-colors hover:bg-amber-200"
                  >
                    Visit project <ArrowUpRight size={22}/>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>}
      {dialog && (
        <PhotoSlider
          portalContainer={dialog}
          images={images.map(src => ({key: src, src}))}
          index={index}
          onIndexChange={setIndex}
          visible={zoomed}
          onClose={() => setZoomed(false)}
          speed={() => 200}
        />
      )}
    </dialog>
  );
}
