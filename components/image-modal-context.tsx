import { createContext, useContext } from "react"

export type SetModalImageFn = (img: { src: string; alt: string }) => void

export const ImageModalContext = createContext<SetModalImageFn>(() => {})

export const useImageModal = () => useContext(ImageModalContext)
