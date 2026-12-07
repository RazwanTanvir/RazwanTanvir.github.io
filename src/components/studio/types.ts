export interface StudioHoverInfo {
  title: string;
  subtitle?: string;
  badge?: string;
  /** Viewport client coordinates for crisp floating nameplate positioning */
  clientX: number;
  clientY: number;
}

export type HoverHandler = (info: StudioHoverInfo | null) => void;
