import { useEffect, useRef, useState, type TouchEvent } from "react";
import { ChevronLeft, ChevronRight, Minus, Plus } from "lucide-react";
import type { PDFDocumentProxy, RenderTask } from "pdfjs-dist";
import { Button } from "@/components/ui/button";

type Props = { url: string; title: string; mr: boolean };

export function NewspaperReader(props: Props) {
  const [mobile, setMobile] = useState<boolean>();
  useEffect(() => {
    const query = matchMedia("(max-width: 1100px), (pointer: coarse)");
    const update = () => setMobile(query.matches || !navigator.pdfViewerEnabled);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  if (mobile === undefined) return <div className="h-[75vh]" />;
  return mobile ? (
    <PageReader {...props} />
  ) : (
    <iframe
      title={props.title}
      src={props.url + "#view=FitH"}
      className="w-full h-[75vh] rounded-lg border"
    />
  );
}

function PageReader({ url, title, mr }: Props) {
  const [doc, setDoc] = useState<PDFDocumentProxy>();
  const [page, setPage] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [busy, setBusy] = useState(true);
  const [failed, setFailed] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const touchStart = useRef<{ x: number; y: number }>();
  useEffect(() => {
    let disposed = false;
    let destroy: (() => void) | undefined;
    async function load() {
      const [pdf, worker] = await Promise.all([
        import("pdfjs-dist/legacy/build/pdf.mjs"),
        import("pdfjs-dist/legacy/build/pdf.worker.min.mjs?url"),
      ]);
      if (disposed) return;
      pdf.GlobalWorkerOptions.workerSrc = worker.default;
      const task = pdf.getDocument(url);
      destroy = () => void task.destroy();
      const document = await task.promise;
      if (!disposed) setDoc(document);
    }
    load().catch(() => {
      if (!disposed) setFailed(true);
    });
    return () => {
      disposed = true;
      destroy?.();
    };
  }, [url]);

  useEffect(() => {
    const container = frame.current;
    const target = canvas.current;
    if (!container || !target || !doc) return;
    let render: RenderTask | undefined;
    let disposed = false;
    let width = 0;
    let revision = 0;
    async function draw() {
      if (!container || !target || !doc || width === container.clientWidth) return;
      width = container.clientWidth;
      const current = ++revision;
      render?.cancel();
      setBusy(true);
      try {
        const sheet = await doc.getPage(page);
        if (disposed || revision !== current) return;
        const base = sheet.getViewport({ scale: 1 });
        // Limit memory on high-density phones while keeping newspaper type sharp.
        const pixels = Math.min(
          width * zoom * Math.max(2, devicePixelRatio),
          Math.sqrt((8000000 * base.width) / base.height),
        );
        const viewport = sheet.getViewport({ scale: pixels / base.width });
        target.width = Math.floor(viewport.width);
        target.height = Math.floor(viewport.height);
        render = sheet.render({ canvas: target, viewport });
        await render.promise;
        if (!disposed && revision === current) setBusy(false);
      } catch {
        if (!disposed && revision === current) setFailed(true);
      }
    }
    const observer = new ResizeObserver(() => void draw());
    observer.observe(container);
    void draw();
    return () => {
      disposed = true;
      observer.disconnect();
      render?.cancel();
    };
  }, [doc, page, zoom]);
  useEffect(() => {
    frame.current?.scrollTo(0, 0);
  }, [page]);
  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  };
  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStart.current;
    touchStart.current = undefined;
    if (!start || !doc) return;
    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;
    if (Math.abs(deltaX) < 55 || Math.abs(deltaX) < Math.abs(deltaY) * 1.2) return;
    if (deltaX < 0 && page < doc.numPages) setPage((current) => current + 1);
    if (deltaX > 0 && page > 1) setPage((current) => current - 1);
  };
  if (failed)
    return (
      <a
        className="block p-6 text-center underline"
        href={url}
        target="_blank"
        rel="noopener noreferrer"
      >
        {mr ? "पीडीएफ नवीन टॅबमध्ये उघडा" : "Preview unavailable. Open PDF in a new tab"}
      </a>
    );
  return (
    <div className="rounded-lg border bg-white">
      <div className="flex justify-between items-center p-1 bg-[#382c2a] text-white rounded-t-lg text-sm tabular-nums">
        <Button
          variant="ghost"
          className="size-11 p-0"
          aria-label={mr ? "मागील पान" : "Previous page"}
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          <ChevronLeft />
        </Button>
        <span aria-live="polite">
          {page} / {doc?.numPages ?? "…"}
        </span>
        <Button
          variant="ghost"
          className="size-11 p-0"
          aria-label={mr ? "पुढील पान" : "Next page"}
          disabled={!doc || page >= doc.numPages}
          onClick={() => setPage(page + 1)}
        >
          <ChevronRight />
        </Button>
        <Button
          variant="ghost"
          className="size-11 p-0"
          aria-label={mr ? "लहान करा" : "Zoom out"}
          disabled={zoom === 1}
          onClick={() => setZoom(zoom - 0.5)}
        >
          <Minus />
        </Button>
        <button
          className="min-h-11 px-1"
          aria-label={mr ? "मूळ आकार" : "Fit width"}
          onClick={() => setZoom(1)}
        >
          {zoom * 100}%
        </button>
        <Button
          variant="ghost"
          className="size-11 p-0"
          aria-label={mr ? "मोठे करा" : "Zoom in"}
          disabled={zoom === 5}
          onClick={() => setZoom(zoom + 0.5)}
        >
          <Plus />
        </Button>
      </div>
      <div
        ref={frame}
        className="relative overflow-auto max-h-[72dvh] min-h-40"
        aria-busy={busy}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {busy && (
          <div role="status" className="sticky top-4 left-0 text-center h-0">
            {mr ? "पान उघडत आहे…" : "Loading page…"}
          </div>
        )}
        <canvas
          ref={canvas}
          role="img"
          aria-label={title + " · " + page}
          style={{
            width: zoom * 100 + "%",
            maxWidth: "none",
            visibility: busy ? "hidden" : "visible",
          }}
        />
      </div>
    </div>
  );
}
