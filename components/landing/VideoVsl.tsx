"use client";

import { useEffect, useRef, useState } from "react";

/**
 * VSL da mentoria: começa sozinha muda quando a página abre (navegadores
 * só permitem autoplay sem som), com as legendas que já estão no vídeo.
 * O botão "Ativar som" liga o áudio no primeiro clique.
 */
export function VideoVsl() {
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
    <div className="mn-video-frame">
      <video
        ref={videoRef}
        className="mn-video"
        autoPlay
        muted
        controls
        playsInline
        preload="auto"
        poster="/mentoria/vsl-poster.jpg"
        onVolumeChange={(event) => setSomLigado(!event.currentTarget.muted)}
      >
        <source src="/mentoria/vsl.mp4" type="video/mp4" />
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
