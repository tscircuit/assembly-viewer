import { expect, test } from "bun:test"
import React from "react"
import { renderToString } from "react-dom/server"
import { useResizeHandling } from "../lib/hooks/use-resize-handling"
import {
  getContainerDimensions,
  type MeasurableContainer,
} from "../lib/utils/get-container-dimensions"

test("getContainerDimensions prefers untransformed clientWidth/clientHeight over scaled or bordered getBoundingClientRect", () => {
  const scaledAndBorderedElement: MeasurableContainer = {
    clientWidth: 800,
    clientHeight: 400,
    getBoundingClientRect: () => ({
      width: 404,
      height: 204,
    }),
  }

  expect(getContainerDimensions(scaledAndBorderedElement)).toEqual({
    width: 800,
    height: 400,
  })

  const layoutlessElement: MeasurableContainer = {
    clientWidth: 0,
    clientHeight: 0,
    getBoundingClientRect: () => ({
      width: 640,
      height: 320,
    }),
  }

  expect(getContainerDimensions(layoutlessElement)).toEqual({
    width: 640,
    height: 320,
  })
  expect(getContainerDimensions(null)).toEqual({ width: 0, height: 0 })
})

test("useResizeHandling renders safely when ResizeObserver is unavailable", () => {
  const previousResizeObserver = globalThis.ResizeObserver
  Reflect.deleteProperty(globalThis, "ResizeObserver")

  try {
    const Probe = () => {
      const ref = React.useRef<HTMLElement>(null)
      const { containerWidth, containerHeight } = useResizeHandling(ref)
      return React.createElement(
        "div",
        { "data-size": `${containerWidth}x${containerHeight}` },
        "ok",
      )
    }

    const html = renderToString(React.createElement(Probe))
    expect(html).toContain('data-size="0x0"')
  } finally {
    if (previousResizeObserver) {
      globalThis.ResizeObserver = previousResizeObserver
    }
  }
})
