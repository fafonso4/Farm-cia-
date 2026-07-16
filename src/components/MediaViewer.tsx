"use client";

import { X } from "lucide-react";

type MediaType = "image" | "video" | "audio" | "unknown";

export type MediaSource = {
  url: string;
  title?: string;
};

const imageExtensions = ["jpg", "jpeg", "png", "webp", "gif", "svg", "avif"];
const videoExtensions = ["mp4", "webm", "mov", "m4v", "ogv", "ogg"];
const audioExtensions = ["mp3", "wav", "ogg", "m4a", "aac", "flac"];

export function getMediaType(url: string): MediaType {
  const normalized = url.split("?")[0].toLowerCase();
  const extension = normalized.split(".").pop() || "";
  if (imageExtensions.includes(extension)) return "image";
  if (videoExtensions.includes(extension)) return "video";
  if (audioExtensions.includes(extension)) return "audio";
  return "unknown";
}

export default function MediaViewer({
  open,
  media,
  onClose,
}: {
  open: boolean;
  media: MediaSource | null;
  onClose: () => void;
}) {
  if (!open || !media) return null;

  const type = getMediaType(media.url);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4">
      <div className="relative w-full max-w-4xl rounded-3xl overflow-hidden bg-[#0f0f13] shadow-2xl ring-1 ring-white/10">
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
          <div>
            <div className="text-sm font-semibold text-white">{media.title || "Visualizador de mídia"}</div>
            <div className="text-xs text-gray-400">{type === "unknown" ? "Arquivo" : type}</div>
          </div>
          <button onClick={onClose} className="rounded-full p-2 text-gray-300 hover:text-white hover:bg-white/10">
            <X size={18} />
          </button>
        </div>

        <div className="p-4 flex justify-center items-center min-h-[320px] max-h-[80vh] overflow-auto">
          {type === "image" ? (
            <img src={media.url} alt={media.title || "media"} className="max-h-[72vh] w-auto max-w-full rounded-3xl object-contain" />
          ) : type === "video" ? (
            <video controls className="max-h-[72vh] w-full rounded-3xl bg-black" src={media.url} />
          ) : type === "audio" ? (
            <div className="w-full rounded-3xl bg-[#111117] p-6 text-center">
              <p className="text-sm text-gray-400 mb-4">Reprodutor de áudio</p>
              <audio controls className="w-full" src={media.url} />
            </div>
          ) : (
            <div className="w-full rounded-3xl bg-[#111117] p-6 text-center">
              <p className="text-sm text-gray-400 mb-4">Mídia não suportada</p>
              <a href={media.url} target="_blank" rel="noreferrer" className="text-blue-400 underline">
                Abrir em nova aba
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
