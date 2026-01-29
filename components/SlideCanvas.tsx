import React from 'react';
import { Slide, StyleConfig, AspectRatio, ThemeType } from '../types';
import { parseMarkdown } from '../utils/textUtils';
import { GRADIENTS } from './controls/ThemeControls';

interface SlideCanvasProps {
  slide: Slide;
  index: number;
  total: number;
  config: StyleConfig;
  idPrefix: string;
  scale?: number;
  isSelected?: boolean;
  onSelect?: () => void;
}

const SlideCanvas: React.FC<SlideCanvasProps> = ({
  slide,
  index,
  total,
  config,
  idPrefix,
  scale = 1,
  isSelected = false,
  onSelect
}) => {

  // Dimensions based on Aspect Ratio
  const baseWidth = 1080;
  const baseHeight = config.aspectRatio === AspectRatio.PORTRAIT ? 1350 : 1080;

  const isTextureTheme = config.theme === ThemeType.PAPER_TEXTURE;

  // Background Logic
  let backgroundStyle: React.CSSProperties = {
    backgroundColor: config.backgroundColor
  };

  if (config.backgroundType === 'gradient') {
    const gradient = GRADIENTS.find(g => g.id === config.gradientId);
    if (gradient) {
      backgroundStyle = { background: gradient.value };
    }
  }

  return (
    <div
      className={`relative overflow-hidden shadow-2xl origin-top-left transition-all duration-200 ${isSelected ? 'ring-4 ring-indigo-500 shadow-indigo-500/50' : ''}`}
      style={{
        width: `${baseWidth}px`,
        height: `${baseHeight}px`,
        transform: `scale(${scale})`,
        transformOrigin: 'top left',
        marginBottom: `-${baseHeight * (1 - scale)}px`,
        marginRight: `-${baseWidth * (1 - scale)}px`,
        fontFamily: config.fontFamily,
        cursor: onSelect ? 'pointer' : 'default'
      }}
      onClick={onSelect}
    >
      {/* Capture Target ID */}
      <div
        id={`${idPrefix}-${slide.id}`}
        className="w-full h-full flex flex-col justify-between p-16 relative overflow-hidden"
        style={{
          ...backgroundStyle,
          color: config.textColor
        }}
      >
        {/* 0. User Uploaded Image Layer (Behind text, above bg) */}
        {slide.image && (
          <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
            <img
              src={slide.image.url}
              alt="slide-bg"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: `scale(${slide.image.scale}) translate(${slide.image.x}px, ${slide.image.y}px)`,
                opacity: slide.image.opacity,
                transformOrigin: 'center center'
              }}
            />
            {/* The Premium Overlay Layer */}
            <div
              className="absolute inset-0 bg-black pointer-events-none transition-opacity duration-200"
              style={{ opacity: slide.image.overlayOpacity ?? 0.2 }}
            />
          </div>
        )}

        {/* 1. Special Theme Background Layers */}
        {isTextureTheme && (
          <div className="absolute inset-0 opacity-10 pointer-events-none z-0 mix-blend-multiply"
            style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/cream-paper.png")' }}>
          </div>
        )}

        {/* Header / Brand Area */}
        <div className="z-10 flex justify-between items-center h-12">
          {config.showHandle && (
            <div
              className="text-2xl font-bold uppercase tracking-widest opacity-90 mix-blend-normal"
              style={{
                color: config.handleColor,
                // Removed cheap shadow: textShadow: slide.image ? '0 2px 10px rgba(0,0,0,0.5)' : 'none'
              }}
            >
              {config.handle}
            </div>
          )}
        </div>

        {/* Main Content */}
        <div className="z-10 flex-1 flex items-center justify-center">
          <div
            className="whitespace-pre-wrap leading-tight drop-shadow-sm"
            style={{
              fontSize: `${config.fontSize}px`,
              textAlign: config.textAlign,
              textTransform: config.textTransform,
              fontWeight: config.fontWeight,
              color: config.textColor,
              // Removed cheap shadow for cleaner look
            }}
          >
            {parseMarkdown(slide.content)}
          </div>
        </div>

        {/* Footer / Pagination */}
        <div className="z-10 h-16 flex justify-between items-end">
          {config.showFooter && (
            <>
              <div className="flex-1 border-t pt-6 opacity-80" style={{ borderColor: config.footerBorderColor }}>
                <span className="text-3xl font-medium" style={{ color: config.footerColor }}>
                  {index + 1} / {total}
                </span>
              </div>

              {config.showSwipeText && (
                <div className="border-t pt-6 opacity-80 pl-4" style={{ borderColor: config.footerBorderColor }}>
                  <span className="text-2xl" style={{ color: config.footerColor }}>
                    {config.swipeText}
                  </span>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default SlideCanvas;
