import React, { useState } from 'react';
import { StyleConfig, Slide } from '../types';
import { Sparkles, Settings, LayoutTemplate } from 'lucide-react';
import GlobalStyleControls from './controls/GlobalStyleControls';
import ThemeControls from './controls/ThemeControls';
import SlideEditor from './controls/SlideEditor';
import ExportControls from './controls/ExportControls';

interface ControlsProps {
  rawText: string;
  setRawText: (text: string) => void;
  onAiGenerate: () => void;
  isGenerating: boolean;
  config: StyleConfig;
  setConfig: React.Dispatch<React.SetStateAction<StyleConfig>>;
  slides: Slide[];
  selectedSlideId: string | null;
  onUpdateSlide: (id: string, updates: Partial<Slide>) => void;
  onDownloadAll: () => void;
  // Mobile Props
  activeModule?: 'source' | 'type' | 'design' | 'layout' | 'footer' | 'export' | null;
  onCloseMobile?: () => void;
}

const Controls: React.FC<ControlsProps> = ({
  rawText,
  setRawText,
  onAiGenerate,
  isGenerating,
  config,
  setConfig,
  slides,
  selectedSlideId,
  onUpdateSlide,
  onDownloadAll,
  activeModule,
  onCloseMobile
}) => {
  const [activeTab, setActiveTab] = useState<'global' | 'slide'>('global');

  // Render Mobile Module Content
  const renderMobileContent = () => {
    switch (activeModule) {
      case 'source':
        return <GlobalStyleControls config={config} setConfig={setConfig} rawText={rawText} setRawText={setRawText} onAiGenerate={onAiGenerate} isGenerating={isGenerating} section="source" />;
      case 'type':
        return <GlobalStyleControls config={config} setConfig={setConfig} rawText={rawText} setRawText={setRawText} onAiGenerate={onAiGenerate} isGenerating={isGenerating} section="typography" />;
      case 'design':
        return <ThemeControls config={config} setConfig={setConfig} />;
      case 'layout':
        return <GlobalStyleControls config={config} setConfig={setConfig} rawText={rawText} setRawText={setRawText} onAiGenerate={onAiGenerate} isGenerating={isGenerating} section="layout" />;
      case 'footer':
        return <GlobalStyleControls config={config} setConfig={setConfig} rawText={rawText} setRawText={setRawText} onAiGenerate={onAiGenerate} isGenerating={isGenerating} section="footer" />;
      case 'export':
        return <div className="p-4"><ExportControls onDownloadAll={onDownloadAll} /></div>;
      default:
        return null;
    }
  };

  // If activeModule is active, we are in "Mobile Studio Mode"
  if (activeModule) {
    return (
      <div className="h-full bg-zinc-900 text-zinc-100 overflow-y-auto custom-scrollbar p-6 pb-24">
        {/* Mobile Header for context */}
        <div className="flex justify-between items-center mb-6 border-b border-zinc-800 pb-2">
          <h2 className="text-sm font-bold uppercase tracking-widest text-zinc-400">
            {activeModule}
          </h2>
          {onCloseMobile && (
            <button onClick={onCloseMobile} className="bg-zinc-800 p-1.5 rounded-full text-zinc-400">
              <LayoutTemplate size={14} className="rotate-180" />
            </button>
          )}
        </div>
        {renderMobileContent()}
      </div>
    );
  }

  // DESKTOP / DEFAULT VIEW BELOW ---------------------------------------

  // Auto-switch tab if user selects a slide
  React.useEffect(() => {
    if (selectedSlideId) {
      setActiveTab('slide');
    }
  }, [selectedSlideId]);

  return (
    <div className="h-full flex flex-col bg-zinc-900 border-r border-zinc-800 text-zinc-100 overflow-hidden w-full md:w-[450px] shrink-0">

      {/* Header */}
      <div className="p-6 border-b border-zinc-800">
        <h1 className="text-2xl font-bold flex items-center gap-2 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
          <Sparkles className="text-pink-500" />
          InstaFlow AI
        </h1>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-zinc-800">
        <button
          onClick={() => setActiveTab('global')}
          className={`flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 transition-colors
             ${activeTab === 'global' ? 'text-white border-b-2 border-indigo-500 bg-zinc-800/50' : 'text-zinc-500 hover:text-zinc-300'}`}
        >
          <Settings size={16} /> Global Styles
        </button>
        <button
          onClick={() => setActiveTab('slide')}
          className={`flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 transition-colors
             ${activeTab === 'slide' ? 'text-white border-b-2 border-indigo-500 bg-zinc-800/50' : 'text-zinc-500 hover:text-zinc-300'}`}
        >
          <LayoutTemplate size={16} /> Edit Slide
        </button>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-8">

        {/* GLOBAL TAB */}
        {activeTab === 'global' && (
          <>
            <GlobalStyleControls
              config={config}
              setConfig={setConfig}
              rawText={rawText}
              setRawText={setRawText}
              onAiGenerate={onAiGenerate}
              isGenerating={isGenerating}
            />

            <div className="border-t border-zinc-800 pt-4">
              <ThemeControls config={config} setConfig={setConfig} />
            </div>
          </>
        )}

        {/* SLIDE EDIT TAB */}
        {activeTab === 'slide' && (
          <SlideEditor
            slides={slides}
            selectedSlideId={selectedSlideId}
            onUpdateSlide={onUpdateSlide}
          />
        )}

      </div>

      {/* Footer Action */}
      <ExportControls onDownloadAll={onDownloadAll} />
    </div>
  );
};

export default Controls;
