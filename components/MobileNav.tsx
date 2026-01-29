import React from 'react';
import { Edit3, Palette, Download, X } from 'lucide-react';

interface MobileNavProps {
    onToggleEdit: () => void;
    onToggleTheme: () => void;
    onDownload: () => void;
    isOpen: boolean;
    activeTab: 'edit' | 'theme' | null;
}

const MobileNav: React.FC<MobileNavProps> = ({
    onToggleEdit,
    onToggleTheme,
    onDownload,
    isOpen,
    activeTab
}) => {
    // If drawer is open, show only a close/collapse logic or keep the nav accessible?
    // Native pattern: Nav stays at bottom, active state highlighted.

    return (
        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-zinc-950/90 backdrop-blur-xl border-t border-zinc-800 pb-safe z-50">
            <div className="flex justify-around items-center h-16">
                <button
                    onClick={onToggleEdit}
                    className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'edit' && isOpen ? 'text-indigo-400' : 'text-zinc-400'}`}
                >
                    <Edit3 size={20} />
                    <span className="text-[10px] font-medium">Text & Slides</span>
                </button>

                <button
                    onClick={onToggleTheme}
                    className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'theme' && isOpen ? 'text-indigo-400' : 'text-zinc-400'}`}
                >
                    <Palette size={20} />
                    <span className="text-[10px] font-medium">Style</span>
                </button>

                <button
                    onClick={onDownload}
                    className="flex flex-col items-center gap-1 text-zinc-400 hover:text-white transition-colors"
                >
                    <Download size={20} />
                    <span className="text-[10px] font-medium">Export</span>
                </button>
            </div>
        </div>
    );
};

export default MobileNav;
