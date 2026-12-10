import { useEffect, useRef } from "react"

export const LightBox = ({ imageUrl, onClose }) => {
  const overlayRef = useRef(null)

  useEffect(() => {
    if (!imageUrl) return

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose()
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [imageUrl, onClose])

  useEffect(() => {
    if (!imageUrl || !overlayRef.current) return

    const animation = overlayRef.current.animate(
      [
        { opacity: 0, transform: "scale(0.99)" },
        { opacity: 1, transform: "scale(1)" },
      ],
      { duration: 160, easing: "ease-out" },
    )

    return () => animation.cancel()
  }, [imageUrl])

  if (!imageUrl) return null

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      role="presentation"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Fechar visualização da imagem"
        className="absolute right-4 top-4 rounded-full bg-black/60 px-3 py-1 text-2xl leading-none text-white hover:bg-black"
      >
        X
      </button>
      <img
        src={imageUrl}
        alt="Imagem ampliada"
        className="vh-[90%] vw-[90%] object-contain"
      />
    </div>
  )
}