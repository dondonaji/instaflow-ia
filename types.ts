export interface ImageLayer {
  url: string;
  x: number;
  y: number;
  scale: number;
  opacity: number;
  overlayOpacity: number; // New: Controls dark overlay strength (0.0 - 1.0)
}

export interface Slide {
  id: string;
  content: string;
  image?: ImageLayer;
}

export enum AspectRatio {
  PORTRAIT = '4:5', // 1080x1350
  SQUARE = '1:1',   // 1080x1080
}

export enum ThemeType {
  MINIMAL_DARK = 'minimal_dark',
  BOLD_BRAND = 'bold_brand',
  GRADIENT_POP = 'gradient_pop',
  PAPER_TEXTURE = 'paper_texture',
  ELEGANT_LIGHT = 'elegant_light'
}

export interface StyleConfig {
  // Appearance
  theme: ThemeType;
  aspectRatio: AspectRatio;

  // Background Mode
  backgroundType: 'solid' | 'gradient';
  backgroundColor: string; // Solid color hex
  gradientId: string; // ID of the preset gradient

  // Colors (Manual Overrides)
  textColor: string;
  accentColor: string;
  footerColor: string;
  handleColor: string; // New specific handle color
  footerBorderColor: string; // New: Color for footer lines/separators

  // Typography
  fontFamily: string;
  fontSize: number; // base size
  textAlign: 'left' | 'center' | 'right';
  textTransform: 'none' | 'uppercase'; // New uppercase toggle
  fontWeight: '400' | '700' | '900'; // Regular, Bold, Black

  // Branding & Layout
  handle: string;
  showHandle: boolean;
  showFooter: boolean;
  swipeText: string;
  showSwipeText: boolean;
}

export interface EditorState {
  rawText: string;
  slides: Slide[];
  style: StyleConfig;
  isGenerating: boolean;
  selectedSlideId: string | null;
}
