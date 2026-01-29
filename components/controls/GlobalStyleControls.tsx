import React from 'react';
import { StyleConfig, AspectRatio } from '../../types';
import { Scan, Type, Wand2, User, CaseUpper, PanelBottom } from 'lucide-react';

interface GlobalStyleControlsProps {
    config: StyleConfig;
    setConfig: React.Dispatch<React.SetStateAction<StyleConfig>>;
    rawText: string;
    setRawText: (text: string) => void;
    onAiGenerate: () => void;
    isGenerating: boolean;
    section?: 'layout' | 'source' | 'typography' | 'footer'; // New prop for mobile modularity
}

const FONTS = [
    { name: 'Inter', value: 'Inter, sans-serif' },
    { name: 'Roboto', value: 'Roboto, sans-serif' },
    { name: 'Serif', value: '"Merriweather", serif' },
    { name: 'Mono', value: 'monospace' },
];

const GlobalStyleControls: React.FC<GlobalStyleControlsProps> = ({
    config,
    setConfig,
    rawText,
    setRawText,
    onAiGenerate, // Kept one
    isGenerating,
    section // Destructure new prop
}) => {

    const handleChange = <K extends keyof StyleConfig>(key: K, value: StyleConfig[K]) => {
        setConfig(prev => ({ ...prev, [key]: value }));
    };

    return (
        <div className="space-y-8">
            {/* ASPECT RATIO */}
            {(!section || section === 'layout') && (
                <section className="space-y-3">
                    <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
                        <Scan size={14} /> Aspect Ratio
                    </h2>
                    <div className="flex gap-2">
                        <button onClick={() => handleChange('aspectRatio', AspectRatio.PORTRAIT)} className={`flex-1 p-3 rounded-lg text-xs font-medium border flex items-center justify-center gap-2 ${config.aspectRatio === AspectRatio.PORTRAIT ? 'bg-indigo-600 text-white border-indigo-500' : 'bg-zinc-950 text-zinc-400 border-zinc-800'}`}>
                            <div className="w-3 h-4 border border-current rounded-sm" /> 4:5 Portrait
                        </button>
                        <button onClick={() => handleChange('aspectRatio', AspectRatio.SQUARE)} className={`flex-1 p-3 rounded-lg text-xs font-medium border flex items-center justify-center gap-2 ${config.aspectRatio === AspectRatio.SQUARE ? 'bg-indigo-600 text-white border-indigo-500' : 'bg-zinc-950 text-zinc-400 border-zinc-800'}`}>
                            <div className="w-4 h-4 border border-current rounded-sm" /> 1:1 Square
                        </button>
                    </div>
                </section>
            )}

            {/* Source Text Input */}
            {(!section || section === 'source') && (
                <section className="space-y-4 pt-4 border-t border-zinc-800">
                    <div className="flex justify-between items-center">
                        <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
                            <Type size={14} /> Generator Source
                        </h2>
                        <button
                            onClick={onAiGenerate}
                            disabled={isGenerating || !rawText.trim()}
                            className={`text-[10px] px-2 py-1 rounded-full flex items-center gap-1 font-semibold uppercase tracking-wide transition-all
              ${isGenerating
                                    ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                                    : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-900/20'
                                }`}
                        >
                            <Wand2 size={10} />
                            {isGenerating ? 'Optimizing...' : 'Regenerate'}
                        </button>
                    </div>
                    <textarea
                        value={rawText}
                        onChange={(e) => setRawText(e.target.value)}
                        className="w-full h-24 bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-sm focus:ring-1 focus:ring-indigo-500 outline-none resize-none placeholder-zinc-700 text-zinc-300"
                    />
                </section>
            )}

            {/* Typography & Branding */}
            {(!section || section === 'typography') && (
                <section className="space-y-4 pt-4 border-t border-zinc-800">
                    <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
                        <User size={14} /> Typography & Brand
                    </h2>

                    {/* Font Settings */}
                    <div className="space-y-3 bg-zinc-950/50 p-3 rounded-lg border border-zinc-800/50">
                        <div className="grid grid-cols-2 gap-2">
                            <select
                                value={config.fontFamily}
                                onChange={(e) => handleChange('fontFamily', e.target.value)}
                                className="bg-zinc-900 border border-zinc-800 text-xs text-white rounded p-2 outline-none"
                            >
                                {FONTS.map(f => <option key={f.name} value={f.value}>{f.name}</option>)}
                            </select>
                            <select
                                value={config.textAlign}
                                onChange={(e) => handleChange('textAlign', e.target.value as any)}
                                className="bg-zinc-900 border border-zinc-800 text-xs text-white rounded p-2 outline-none uppercase"
                            >
                                <option value="left">Left Align</option>
                                <option value="center">Center</option>
                                <option value="right">Right Align</option>
                            </select>
                        </div>

                        <div className="flex gap-2">
                            {/* Weight Selector */}
                            <div className="flex bg-zinc-900 rounded border border-zinc-800 p-0.5 flex-1">
                                <button onClick={() => handleChange('fontWeight', '400')} className={`flex-1 py-1 rounded text-[10px] ${config.fontWeight === '400' ? 'bg-zinc-700 text-white' : 'text-zinc-500'}`}>Reg</button>
                                <button onClick={() => handleChange('fontWeight', '700')} className={`flex-1 py-1 rounded text-[10px] font-bold ${config.fontWeight === '700' ? 'bg-zinc-700 text-white' : 'text-zinc-500'}`}>Bold</button>
                                <button onClick={() => handleChange('fontWeight', '900')} className={`flex-1 py-1 rounded text-[10px] font-black ${config.fontWeight === '900' ? 'bg-zinc-700 text-white' : 'text-zinc-500'}`}>Black</button>
                            </div>

                            {/* All Caps Toggle */}
                            <button
                                onClick={() => handleChange('textTransform', config.textTransform === 'uppercase' ? 'none' : 'uppercase')}
                                className={`px-3 border border-zinc-800 rounded flex items-center gap-1 text-[10px] font-bold transition-all ${config.textTransform === 'uppercase' ? 'bg-indigo-600 text-white border-indigo-500' : 'bg-zinc-900 text-zinc-400'}`}
                                title="All Caps"
                            >
                                <CaseUpper size={12} /> CAPS
                            </button>
                        </div>

                        <div className="pt-1">
                            <div className="flex justify-between text-[10px] text-zinc-500 mb-1">
                                <span>Font Size</span>
                                <span>{config.fontSize}px</span>
                            </div>
                            <input
                                type="range" min="40" max="140"
                                value={config.fontSize}
                                onChange={(e) => handleChange('fontSize', Number(e.target.value))}
                                className="w-full accent-indigo-500 h-1 bg-zinc-800 rounded appearance-none"
                            />
                        </div>
                    </div>

                    {/* Branding Handle */}
                    <div className="flex gap-2 items-center">
                        <input
                            type="text"
                            value={config.handle}
                            onChange={(e) => handleChange('handle', e.target.value)}
                            className="flex-1 h-9 bg-zinc-950 border border-zinc-800 rounded px-3 text-xs text-white outline-none focus:border-indigo-500"
                            placeholder="@yourhandle"
                        />
                        {/* Handle Color Picker */}
                        <div className="relative w-9 h-9 border border-zinc-800 rounded bg-zinc-950 flex items-center justify-center overflow-hidden">
                            <input
                                type="color"
                                value={config.handleColor}
                                onChange={(e) => handleChange('handleColor', e.target.value)}
                                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                            />
                            <div className="w-5 h-5 rounded-full border border-zinc-700" style={{ backgroundColor: config.handleColor }} />
                        </div>
                        <button onClick={() => handleChange('showHandle', !config.showHandle)} className={`px-3 h-9 rounded border text-xs font-medium ${config.showHandle ? 'bg-zinc-800 border-zinc-600' : 'bg-zinc-950 border-zinc-800'}`}>
                            {config.showHandle ? 'ON' : 'OFF'}
                        </button>
                    </div>

                    {/* General Colors */}
                    <div className="grid grid-cols-2 gap-2">
                        {[
                            { label: 'Text', key: 'textColor' },
                            { label: 'Accent', key: 'accentColor' },
                        ].map(({ label, key }) => (
                            <div key={key} className="flex flex-col gap-1 bg-zinc-950 border border-zinc-800 rounded p-2">
                                <span className="text-[10px] text-zinc-500">{label}</span>
                                <div className="flex items-center gap-2 relative">
                                    <div className="w-4 h-4 rounded-full border border-zinc-700" style={{ backgroundColor: (config as any)[key] }} />
                                    <input
                                        type="color"
                                        value={(config as any)[key]}
                                        onChange={(e) => handleChange(key as keyof StyleConfig, e.target.value)}
                                        className="w-full opacity-0 absolute cursor-pointer"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Footer */}
            {(!section || section === 'footer') && (
                <section className="space-y-2 pt-4 border-t border-zinc-800">
                    <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
                        <PanelBottom size={14} /> Footer
                    </h2>
                    <div className="flex items-center gap-2">
                        <button onClick={() => handleChange('showFooter', !config.showFooter)} className={`px-3 py-1.5 rounded border text-xs font-medium ${config.showFooter ? 'bg-zinc-800 border-zinc-600' : 'bg-zinc-950 border-zinc-800'}`}>
                            {config.showFooter ? 'Footer ON' : 'Footer OFF'}
                        </button>
                        {config.showFooter && (
                            <input
                                type="text"
                                value={config.swipeText}
                                onChange={(e) => handleChange('swipeText', e.target.value)}
                                className="flex-1 bg-zinc-950 border border-zinc-800 rounded px-2 py-1.5 text-xs text-white"
                                placeholder="Swipe Text"
                            />
                        )}
                    </div>

                    {/* Detailed Footer Colors */}
                    {config.showFooter && (
                        <div className="grid grid-cols-2 gap-2 mt-2">
                            {[
                                { label: 'Footer Text', key: 'footerColor' },
                                { label: 'Footer Lines', key: 'footerBorderColor' },
                            ].map(({ label, key }) => (
                                <div key={key} className="flex flex-col gap-1 bg-zinc-950 border border-zinc-800 rounded p-2">
                                    <span className="text-[10px] text-zinc-500">{label}</span>
                                    <div className="flex items-center gap-2 relative">
                                        <div className="w-4 h-4 rounded-full border border-zinc-700" style={{ backgroundColor: (config as any)[key] }} />
                                        <input
                                            type="color"
                                            value={(config as any)[key]}
                                            onChange={(e) => handleChange(key as keyof StyleConfig, e.target.value)}
                                            className="w-full opacity-0 absolute cursor-pointer"
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>
            )}
        </div>
    );
};

export default GlobalStyleControls;
