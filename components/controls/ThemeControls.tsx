import React from 'react';
import { StyleConfig, ThemeType } from '../../types';
import { Palette } from 'lucide-react';

interface ThemeControlsProps {
    config: StyleConfig;
    setConfig: React.Dispatch<React.SetStateAction<StyleConfig>>;
}

export const GRADIENTS = [
    { id: 'sunset', name: 'Sunset', value: 'linear-gradient(to bottom right, #f97316, #db2777)' },
    { id: 'ocean', name: 'Ocean', value: 'linear-gradient(to bottom right, #06b6d4, #3b82f6)' },
    { id: 'berry', name: 'Berry', value: 'linear-gradient(to bottom right, #c026d3, #7c3aed)' },
    { id: 'midnight', name: 'Midnight', value: 'linear-gradient(to bottom, #1e1b4b, #312e81)' },
    { id: 'lime', name: 'Lime', value: 'linear-gradient(to bottom right, #84cc16, #10b981)' },
    { id: 'gold', name: 'Gold', value: 'linear-gradient(to bottom right, #eab308, #d97706)' },
    { id: 'cherry', name: 'Cherry', value: 'linear-gradient(to bottom, #991b1b, #ef4444)' },
    { id: 'steel', name: 'Steel', value: 'linear-gradient(to top, #374151, #9ca3af)' },
];

const THEME_PRESETS: Record<ThemeType, Partial<StyleConfig>> = {
    [ThemeType.MINIMAL_DARK]: {
        backgroundType: 'solid',
        backgroundColor: '#18181b',
        textColor: '#ffffff',
        accentColor: '#71717a',
        footerColor: '#71717a',
        footerBorderColor: '#3f3f46',
        handleColor: '#ffffff',
        fontFamily: 'Inter, sans-serif',
        fontWeight: '700',
    },
    [ThemeType.BOLD_BRAND]: {
        backgroundType: 'solid',
        backgroundColor: '#2563eb',
        textColor: '#ffffff',
        accentColor: '#93c5fd',
        footerColor: '#bfdbfe',
        footerBorderColor: '#60a5fa',
        handleColor: '#ffffff',
        fontFamily: 'Inter, sans-serif',
        fontWeight: '900',
    },
    [ThemeType.GRADIENT_POP]: {
        backgroundType: 'gradient',
        gradientId: 'berry',
        textColor: '#ffffff',
        accentColor: '#fdf4ff',
        footerColor: '#fdf4ff',
        footerBorderColor: 'rgba(255,255,255,0.3)',
        handleColor: '#ffffff',
        fontFamily: 'Roboto, sans-serif',
        fontWeight: '700',
    },
    [ThemeType.PAPER_TEXTURE]: {
        backgroundType: 'solid',
        backgroundColor: '#f4f1ea',
        textColor: '#1c1917',
        accentColor: '#78716c',
        footerColor: '#a8a29e',
        footerBorderColor: '#d6d3d1',
        handleColor: '#1c1917',
        fontFamily: '"Merriweather", serif',
        fontWeight: '400',
    },
    [ThemeType.ELEGANT_LIGHT]: {
        backgroundType: 'solid',
        backgroundColor: '#ffffff',
        textColor: '#000000',
        accentColor: '#000000',
        footerColor: '#52525b',
        footerBorderColor: '#e4e4e7',
        handleColor: '#000000',
        fontFamily: '"Merriweather", serif',
        fontWeight: '400',
    }
};

const ThemeControls: React.FC<ThemeControlsProps> = ({ config, setConfig }) => {

    const handleChange = <K extends keyof StyleConfig>(key: K, value: StyleConfig[K]) => {
        setConfig(prev => ({ ...prev, [key]: value }));
    };

    const handleThemeChange = (theme: ThemeType) => {
        const preset = THEME_PRESETS[theme];
        setConfig(prev => ({
            ...prev,
            theme,
            ...preset
        }));
    };

    return (
        <section className="space-y-4 pt-4">
            <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
                <Palette size={14} /> Theme & Background
            </h2>

            <div className="grid grid-cols-2 gap-2 mb-4">
                {(Object.values(ThemeType) as ThemeType[]).map((theme) => (
                    <button
                        key={theme}
                        onClick={() => handleThemeChange(theme)}
                        className={`p-2 rounded border text-[10px] font-medium text-left transition-all capitalize
              ${config.theme === theme
                                ? 'bg-zinc-800 border-indigo-500 text-white ring-1 ring-indigo-500/50'
                                : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:bg-zinc-900'
                            }`}
                    >
                        {theme.replace('_', ' ')}
                    </button>
                ))}
            </div>

            {/* Background Mode Switch */}
            <div className="bg-zinc-950 p-1 rounded-lg border border-zinc-800 flex mb-3">
                <button onClick={() => handleChange('backgroundType', 'solid')} className={`flex-1 py-1.5 text-[10px] font-bold uppercase rounded ${config.backgroundType === 'solid' ? 'bg-zinc-800 text-white shadow-sm' : 'text-zinc-500'}`}>Solid Color</button>
                <button onClick={() => handleChange('backgroundType', 'gradient')} className={`flex-1 py-1.5 text-[10px] font-bold uppercase rounded ${config.backgroundType === 'gradient' ? 'bg-gradient-to-r from-pink-500 to-violet-600 text-white shadow-sm' : 'text-zinc-500'}`}>Modern Gradient</button>
            </div>

            {config.backgroundType === 'gradient' ? (
                <div className="grid grid-cols-4 gap-2 bg-zinc-950/50 p-3 rounded-lg border border-zinc-800/50">
                    {GRADIENTS.map(g => (
                        <button
                            key={g.id}
                            onClick={() => handleChange('gradientId', g.id)}
                            className={`w-full aspect-square rounded-full border-2 transition-all ${config.gradientId === g.id ? 'border-white scale-110 shadow-lg' : 'border-transparent hover:border-zinc-500'}`}
                            style={{ background: g.value }}
                            title={g.name}
                        />
                    ))}
                </div>
            ) : (
                <div className="flex items-center justify-between bg-zinc-950/50 p-3 rounded-lg border border-zinc-800/50">
                    <label className="text-xs text-zinc-400">Solid Color</label>
                    <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-zinc-600 uppercase">{config.backgroundColor}</span>
                        <input
                            type="color"
                            value={config.backgroundColor}
                            onChange={(e) => handleChange('backgroundColor', e.target.value)}
                            className="w-8 h-8 rounded cursor-pointer border-none bg-transparent"
                        />
                    </div>
                </div>
            )}
        </section>
    );
};

export default ThemeControls;
