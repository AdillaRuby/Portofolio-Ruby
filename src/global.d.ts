import type { ThreeElements } from '@react-three/fiber'

declare global {
  namespace JSX {
    interface IntrinsicElements extends ThreeElements {
      [elemName: string]: unknown
    }
  }
  namespace React {
    namespace JSX {
      interface IntrinsicElements extends ThreeElements {
        [elemName: string]: unknown
      }
    }
  }
}

declare module '*.png' {
  const value: import('next/image').StaticImageData
  export default value
}

declare module '*.svg' {
  const value: string
  export default value
}

declare module '*.jpg' {
  const value: import('next/image').StaticImageData
  export default value
}

declare module '*.webp' {
  const value: import('next/image').StaticImageData
  export default value
}

declare module 'lenis' {
  interface LenisOptions {
    lerp?: number
    duration?: number
    smoothWheel?: boolean
    syncTouch?: boolean
  }
  export default class Lenis {
    constructor(options?: LenisOptions)
    raf(time: number): void
    destroy(): void
    scrollTo(target: string | number | HTMLElement, options?: Record<string, unknown>): void
  }
}
