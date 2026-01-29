import React, { useState, useEffect, useCallback } from 'react';
import { EditorState, Slide, StyleConfig, AspectRatio, ThemeType } from './types';
import Controls from './components/Controls';
import SlideCanvas from './components/SlideCanvas';
import MobileStudioToolbar, { StudioModule } from './components/MobileStudioToolbar';
import { Sparkles, ChevronDown } from 'lucide-react';
import { generateOptimizedSlides } from './services/geminiService';
import { downloadSlide } from './utils/exportUtils';
import { v4 as uuidv4 } from 'uuid';
import { loadInitialState, useAutoSave } from './hooks/usePersistence';

const INITIAL_TEXT = "Stop chasing followers. Start building a community.\n\nThe algorithm loves engagement, not just views. \n\nAsk questions in your captions. Reply to every comment in the first hour. \n\nDM your new followers to say hi (without selling).\n\nCommunity = Currency.";

const DEFAULT_CONFIG: StyleConfig = {
  theme: ThemeType.MINIMAL_DARK,
  aspectRatio: AspectRatio.PORTRAIT,

  backgroundType: 'solid',
  backgroundColor: '#18181b',
  gradientId: 'sunset',

  textColor: '#ffffff',
  accentColor: '#52525b',
  footerColor: '#71717a',
  footerBorderColor: '#3f3f46',
  handleColor: '#ffffff',

  fontFamily: 'Inter, sans-serif',
  fontSize: 70,
  textAlign: 'left',
  textTransform: 'none',
  fontWeight: '700', // Default bold

  handle: '@instaflow',
  showHandle: true,
  showFooter: true,
  swipeText: 'Swipe →',
  showSwipeText: true,
};

function App() {
  // Load initial state from local storage or defaults
  const initialState = loadInitialState();

  const [rawText, setRawText] = useState(initialState.rawText);
  const [slides, setSlides] = useState<Slide[]>(initialState.slides);
  const [isGenerating, setIsGenerating] = useState(false);
  const [config, setConfig] = useState<StyleConfig>(initialState.config);
  const [selectedSlideId, setSelectedSlideId] = useState<string | null>(null);

  // Mobile State
  // Mobile State
  const [activeModule, setActiveModule] = useState<StudioModule | null>(null);

  // Enable Auto-Save
  useAutoSave(rawText, slides, config);

  // Scale for the preview area to fit the canvas
  const [previewScale, setPreviewScale] = useState(0.4);

  // Initialize slides from initial text
  useEffect(() => {
    // Simple initial split
    const split = rawText.split('\n\n').filter(Boolean);
    const initialSlides = split.map(content => ({
      id: uuidv4(),
      content
    }));
    // Only set if we don't have saved slides? Actually initialState handles this.
    if (slides.length === 0) setSlides(initialSlides);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run only once on mount

  // Update preview scale based on window size
  // Update preview scale based on window size AND drawer state
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      const isMobile = width < 768;

      if (isMobile) {
        // SPLIT STUDIO LOGIC:
        if (activeModule) {
          setPreviewScale(0.22);
        } else {
          setPreviewScale(0.32);
        }
      }
      else if (width < 1280) setPreviewScale(0.35);
      else setPreviewScale(0.5);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [activeModule]); // Re-run when module changes

  const handleAiGenerate = async () => {
    setIsGenerating(true);
    try {
      const optimizedContent = await generateOptimizedSlides(rawText);
      const newSlides = optimizedContent.map(content => ({
        id: uuidv4(),
        content
      }));
      setSlides(newSlides);
      setSelectedSlideId(null);
    } catch (error) {
      console.error("AI Generation failed", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSlideUpdate = (id: string, updates: Partial<Slide>) => {
    setSlides(prev => prev.map(slide =>
      slide.id === id ? { ...slide, ...updates } : slide
    ));
  };

  const handleDownloadAll = useCallback(async () => {
    const total = slides.length;
    for (let i = 0; i < total; i++) {
      // Delay to allow UI updates/rendering if needed
      await new Promise(resolve => setTimeout(resolve, 500));
      await downloadSlide(`slide-canvas-${slides[i].id}`, `instagram-slide-${i + 1}`);
    }
  }, [slides]);



  return (
    <div className="flex flex-col md:flex-row h-screen w-full bg-black overflow-hidden font-sans text-white">

      {/* Desktop Sidebar (Hidden on Mobile) */}
      <div className="hidden md:block h-full">
        <Controls
          rawText={rawText}
          setRawText={setRawText}
          onAiGenerate={handleAiGenerate}
          isGenerating={isGenerating}
          config={config}
          setConfig={setConfig}
          slides={slides}
          selectedSlideId={selectedSlideId}
          onUpdateSlide={handleSlideUpdate}
          onDownloadAll={handleDownloadAll}
        />
      </div>

      {/* MOBILE SPLIT STUDIO PANEL (Bottom 40%) */}
      {activeModule && (
        <div className="md:hidden fixed bottom-0 left-0 right-0 h-[45%] z-40 flex flex-col bg-zinc-900 border-t border-zinc-800 shadow-2xl transition-transform duration-300 slide-in-from-bottom-full pb-20">
          <Controls
            rawText={rawText}
            setRawText={setRawText}
            onAiGenerate={handleAiGenerate}
            isGenerating={isGenerating}
            config={config}
            setConfig={setConfig}
            slides={slides}
            selectedSlideId={selectedSlideId}
            onUpdateSlide={handleSlideUpdate}
            onDownloadAll={handleDownloadAll}
            activeModule={activeModule}
            onCloseMobile={() => setActiveModule(null)}
          />
        </div>
      )}


      {/* Main Preview Area */}
      {/* 
          SPLIT LOGIC:
          On mobile, if drawer is open, this area takes the top 55% of the screen.
          We use transition-all for smooth resizing.
      */}
      <main
        className={`flex-1 bg-zinc-950 relative overflow-hidden flex flex-col transition-all duration-300 ease-in-out
            ${activeModule ? 'h-[55%] md:h-full' : 'h-full'}
        `}
      >

        {/* Top Bar */}
        <div className="h-14 border-b border-zinc-900 flex items-center justify-between px-6 bg-zinc-950/50 backdrop-blur-sm z-10 shrink-0">
          {/* Mobile Logo Dropdown Trigger */}
          <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
            <Sparkles className="text-pink-500" size={18} />
            <span className="font-bold tracking-tight">InstaFlow</span>
            <ChevronDown size={14} className="text-zinc-500" />
          </div>
          <div className="flex gap-2 text-xs text-zinc-500">
            <span>{config.aspectRatio === AspectRatio.PORTRAIT ? '1080x1350' : '1080x1080'}</span>
            <span>•</span>
            <span>{slides.length} Slides</span>
          </div>
        </div>

        {/* Canvas Scroll Area */}
        <div
          className="flex-1 overflow-x-auto overflow-y-hidden p-8 flex items-center gap-8 snap-x snap-mandatory"
          onClick={() => setSelectedSlideId(null)}
        >
          {slides.length === 0 && (
            <div className="w-full text-center text-zinc-600">
              Add text to generate slides.
            </div>
          )}

          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className="snap-center shrink-0"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedSlideId(slide.id);
              }}
            >
              <div className={`mb-4 text-center text-xs font-mono transition-colors ${selectedSlideId === slide.id ? 'text-indigo-400 font-bold' : 'text-zinc-500'}`}>
                SLIDE {index + 1}
              </div>
              <SlideCanvas
                idPrefix="slide-canvas"
                slide={slide}
                index={index}
                total={slides.length}
                config={config}
                scale={previewScale}
                isSelected={selectedSlideId === slide.id}
                onSelect={() => setSelectedSlideId(slide.id)}
              />
              {/* Hidden Full Size Render for Export */}
              <div className="absolute top-[-9999px] left-[-9999px]">
                <SlideCanvas
                  idPrefix="slide-canvas-export"
                  slide={slide}
                  index={index}
                  total={slides.length}
                  config={config}
                  scale={1}
                />
              </div>
            </div>
          ))}

          {/* Add New Slide Placeholder */}
          <div
            className="shrink-0 flex items-center justify-center border-2 border-dashed border-zinc-800 rounded-xl text-zinc-700 hover:border-zinc-700 hover:text-zinc-500 transition-colors cursor-pointer"
            style={{
              width: `${1080 * previewScale}px`,
              height: `${(config.aspectRatio === AspectRatio.PORTRAIT ? 1350 : 1080) * previewScale}px`
            }}
            onClick={(e) => {
              e.stopPropagation();
              const newId = uuidv4();
              setSlides([...slides, { id: newId, content: "New Slide" }]);
              setSelectedSlideId(newId);
            }}
          >
            <span className="text-sm font-medium">+ Add Slide</span>
          </div>
        </div>
      </main>

      {/* Mobile Navigation (Only visible when drawer is CLOSED) */}
      {/* Floating Toolbar (Pixelmator Style) */}
      <MobileStudioToolbar
        activeModule={activeModule}
        onSelectModule={setActiveModule}
      />
    </div>
  );
}

export default App;
