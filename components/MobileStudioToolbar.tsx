import React from 'react';
import { Type, Paintbrush, Layout, Mic2, Download, Image as ImageIcon, PanelBottom } from 'lucide-react';

export type StudioModule = 'source' | 'type' | 'design' | 'layout' | 'footer' | 'export';

interface MobileStudioToolbarProps {
    activeModule: StudioModule | null;
    onSelectModule: (module: StudioModule | null) => void;
}

const MobileStudioToolbar: React.FC<MobileStudioToolbarProps> = ({
    activeModule,
    onSelectModule
}) => {

    const modules: { id: StudioModule; label: string; icon: React.ReactNode }[] = [
        { id: 'source', label: 'Input', icon: <Mic2 size={20} /> },
        { id: 'type', label: 'Type', icon: <Type size={20} /> },
        { id: 'design', label: 'Style', icon: <Paintbrush size={20} /> },
        { id: 'layout', label: 'Layout', icon: <Layout size={20} /> },
        { id: 'footer', label: 'Footer', icon: <PanelBottom size={20} /> },
        { id: 'export', label: 'Save', icon: <Download size={20} /> },
    ];

    return (
        <div className="md:hidden fixed bottom-6 left-4 right-4 bg-zinc-900/90 backdrop-blur-xl border border-zinc-800 rounded-2xl shadow-2xl z-50 overflow-hidden">
            <div className="flex justify-between items-center px-2 py-2 overflow-x-auto no-scrollbar">
                {modules.map((mod) => (
                    <button
                        key={mod.id}
                        onClick={() => onSelectModule(activeModule === mod.id ? null : mod.id)}
                        className={`flex flex-col items-center gap-1 min-w-[60px] p-2 rounded-xl transition-all active:scale-95
               ${activeModule === mod.id
                                ? 'bg-zinc-800 text-white shadow-inner'
                                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
                            }`}
                    >
                        {mod.icon}
                        <span className="text-[9px] font-medium tracking-wide uppercase">{mod.label}</span>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default MobileStudioToolbar;
