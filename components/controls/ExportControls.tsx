import React from 'react';
import { Download, Trash2 } from 'lucide-react';

interface ExportControlsProps {
    onDownloadAll: () => void;
}

const ExportControls: React.FC<ExportControlsProps> = ({ onDownloadAll }) => {
    const handleReset = () => {
        if (confirm('¿Estás seguro/a? Se borrarán todos los slides y el texto actual.')) {
            localStorage.clear();
            window.location.reload();
        }
    };

    return (
        <div className="p-6 border-t border-zinc-800 bg-zinc-900 sticky bottom-0 z-20 flex gap-2">
            <button
                onClick={handleReset}
                className="p-3.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/20 transition-all active:scale-95"
                title="Reset / Borrar Todo"
            >
                <Trash2 size={18} />
            </button>
            <button
                onClick={onDownloadAll}
                className="flex-1 py-3.5 bg-white hover:bg-zinc-200 text-black font-bold rounded-lg flex items-center justify-center gap-2 transition-all shadow-xl active:scale-95"
            >
                <Download size={18} />
                Download Carousel
            </button>
        </div>
    );
};

export default ExportControls;
