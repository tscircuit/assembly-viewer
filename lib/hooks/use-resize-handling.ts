import { useEffect, useState } from "react"
import { getContainerDimensions } from "../utils/get-container-dimensions"

export const useResizeHandling = (
  containerRef: React.RefObject<HTMLElement | null>,
) => {
  const [containerWidth, setContainerWidth] = useState(0)
  const [containerHeight, setContainerHeight] = useState(0)

  useEffect(() => {
    const element = containerRef.current
    if (!element) return

    const initial = getContainerDimensions(element)
    setContainerWidth(initial.width)
    setContainerHeight(initial.height)

    const listener: EventListenerObject = {
      handleEvent: () => {
        const next = getContainerDimensions(containerRef.current)
        setContainerWidth(next.width)
        setContainerHeight(next.height)
      },
    }

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            listener.handleEvent(new Event("resize"))
          })
        : null
    resizeObserver?.observe(element)

    if (typeof window !== "undefined") {
      window.addEventListener("resize", listener)
    }

    return () => {
      resizeObserver?.disconnect()
      if (typeof window !== "undefined") {
        window.removeEventListener("resize", listener)
      }
    }
  }, [containerRef])

  return { containerWidth, containerHeight }
}
