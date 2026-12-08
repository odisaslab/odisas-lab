'use client';

import { useEffect, useRef, useState } from 'react';
import { FileText, ImagePlus, Loader2, X } from 'lucide-react';
import { FILE_RULES, validateFiles } from '@/lib/lead';
import { compressImage } from '@/lib/submit';

const kb = (n: number) => (n > 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);

/** Adjuntar fotos o documentos: arrastrar, elegir o hacer foto desde el móvil. */
export function FileDrop({
  id,
  files,
  onChange,
  error,
  onError,
}: {
  id: string;
  files: File[];
  onChange: (f: File[]) => void;
  error?: string;
  onError: (msg?: string) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  const [busy, setBusy] = useState(false);
  const [previews, setPreviews] = useState<string[]>([]);

  useEffect(() => {
    const urls = files.map((f) => (f.type.startsWith('image/') && !/hei[cf]/i.test(f.type) ? URL.createObjectURL(f) : ''));
    setPreviews(urls);
    return () => urls.forEach((u) => u && URL.revokeObjectURL(u));
  }, [files]);

  const add = async (list: FileList | null) => {
    if (!list?.length) return;
    setBusy(true);
    const incoming = await Promise.all(Array.from(list).map((f) => compressImage(f)));
    const next = [...files, ...incoming].slice(0, FILE_RULES.maxFiles + 1);
    const err = validateFiles(next);
    setBusy(false);
    if (err) {
      onError(err);
      return;
    }
    onError(undefined);
    onChange(next);
    if (input.current) input.current.value = '';
  };

  const total = files.reduce((a, f) => a + f.size, 0);

  return (
    <div>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setOver(false);
          add(e.dataTransfer.files);
        }}
        className={`flex flex-col items-center justify-center gap-3 border-2 border-dashed px-6 py-8 text-center transition-colors ${
          over ? 'border-minio bg-[#fcf0ef]' : error ? 'border-minio' : 'border-[#b9bdb9] bg-white'
        }`}
      >
        {busy ? <Loader2 aria-hidden className="size-7 animate-spin text-minio" /> : <ImagePlus aria-hidden className="size-7 text-minio" strokeWidth={1.75} />}
        <p className="font-semibold">Añade fotos del espacio o planos</p>
        <p className="text-sm text-steel">Hasta {FILE_RULES.maxFiles} archivos · JPG, PNG, HEIC o PDF · las fotos se reducen automáticamente</p>
        <button type="button" onClick={() => input.current?.click()} className="btn btn-outline btn-sm mt-1" aria-describedby={error ? `${id}-error` : undefined}>
          Elegir archivos
        </button>
        <input
          ref={input}
          id={id}
          type="file"
          multiple
          accept={FILE_RULES.acceptAttr}
          className="sr-only"
          tabIndex={-1}
          aria-label="Adjuntar fotos o planos"
          onChange={(e) => add(e.target.files)}
        />
      </div>
      {error && <p id={`${id}-error`} className="field-error" role="alert">{error}</p>}
      {files.length > 0 && (
        <ul className="mt-4 grid gap-2 sm:grid-cols-2" aria-label="Archivos adjuntos">
          {files.map((f, i) => (
            <li key={f.name + i} className="flex items-center gap-3 border border-line bg-white p-2 pr-3">
              {previews[i] ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={previews[i]} alt="" className="size-12 shrink-0 object-cover" />
              ) : (
                <span className="grid size-12 shrink-0 place-items-center bg-paper">
                  <FileText aria-hidden className="size-5 text-steel" />
                </span>
              )}
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold">{f.name}</span>
                <span className="block text-xs text-steel">{kb(f.size)}</span>
              </span>
              <button
                type="button"
                aria-label={`Quitar ${f.name}`}
                onClick={() => {
                  onError(undefined);
                  onChange(files.filter((_, j) => j !== i));
                }}
                className="grid size-9 place-items-center hover:text-minio"
              >
                <X aria-hidden className="size-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
      {files.length > 0 && <p className="field-help">Total: {kb(total)} de 4 MB</p>}
    </div>
  );
}
