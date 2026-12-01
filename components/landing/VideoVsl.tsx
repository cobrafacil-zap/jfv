"use client";

import { useEffect, useRef, useState } from "react";

/**
 * VSL com autoplay mudo quando a página abre (navegadores só permitem
 * autoplay sem som), com controles nativos (pausa, volume) e um botão
 * "Ativar som". As legendas já estão queimadas no vídeo.
 */
export function VideoVsl({
  src,
  poster,
  frameClassName = "mn-video-frame",
}: {
  src: string;
  poster: string;
  frameClassName?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [somLigado, setSomLigado] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.play().catch(() => {
      // navegador bloqueou o autoplay: a pessoa dá o play manualmente
    });
  }, []);

  function ativarSom() {
    const video = videoRef.current;
    if (!video) return;
    video.muted = false;
    video.play().catch(() => {});
    setSomLigado(true);
  }

  return (
    <div className={frameClassName}>
      <video
        ref={videoRef}
        className="mn-video"
        autoPlay
        muted
        controls
        playsInline
        preload="auto"
        poster={poster}
        onVolumeChange={(event) => setSomLigado(!event.currentTarget.muted)}
      >
        <source src={src} type="video/mp4" />
        Seu navegador não suporta vídeo embutido.
      </video>
      {!somLigado && (
        <button type="button" className="mn-video-som" onClick={ativarSom}>
          Ativar som
        </button>
      )}
    </div>
  );
}
