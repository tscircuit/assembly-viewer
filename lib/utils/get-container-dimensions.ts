export interface MeasurableContainer {
  clientWidth: number
  clientHeight: number
  getBoundingClientRect: () => { width: number; height: number }
}

export const getContainerDimensions = (
  containerElement: MeasurableContainer | null,
): { width: number; height: number } => {
  if (!containerElement) {
    return { width: 0, height: 0 }
  }

  if (containerElement.clientWidth > 0 || containerElement.clientHeight > 0) {
    return {
      width: containerElement.clientWidth,
      height: containerElement.clientHeight,
    }
  }

  const rect = containerElement.getBoundingClientRect()
  return {
    width: rect?.width || 0,
    height: rect?.height || 0,
  }
}
