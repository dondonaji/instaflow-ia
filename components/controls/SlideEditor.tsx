import React, { useRef } from 'react';
import { Slide, ImageLayer } from '../../types';
import { Bold, Italic, ImageIcon, Trash2, Move, LayoutTemplate } from 'lucide-react';

interface SlideEditorProps {
    slides: Slide[];
    selectedSlideId: string | null;
    onUpdateSlide: (id: string, updates: Partial<Slide>) => void;
}

const SlideEditor: React.FC<SlideEditorProps> = ({ slides, selectedSlideId, onUpdateSlide }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const selectedSlide = slides.find(s => s.id === selectedSlideId);

    const insertFormat = (marker: string) => {
        if (!selectedSlide) return;
        const textarea = document.getElementById('slide-editor-textarea') as HTMLTextAreaElement;
        if (textarea) {
            const start = textarea.selectionStart;
            const end = textarea.selectionEnd;
            const text = selectedSlide.content;
            const before = text.substring(0, start);
            const sel = text.substring(start, end);
            const after = text.substring(end);

            const newText = `${before}${marker}${sel || 'text'}${marker}${after}`;
            onUpdateSlide(selectedSlide.id, { content: newText });
        }
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0] && selectedSlideId) {
            const url = URL.createObjectURL(e.target.files[0]);
            const newImage: ImageLayer = {
                url,
                x: 0,
                y: 0,
                scale: 1,
                opacity: 0.5,
                overlayOpacity: 0.2 // Default mild overlay
            };
            onUpdateSlide(selectedSlideId, { image: newImage });
        }
    };

    const updateImage = (updates: Partial<ImageLayer>) => {
        if (selectedSlideId && selectedSlide?.image) {
            onUpdateSlide(selectedSlideId, {
                image: { ...selectedSlide.image, ...updates }
            });
        }
    };

    if (!selectedSlide) {
        return (
            <div className="text-center py-10 text-zinc-500">
                <LayoutTemplate className="mx-auto mb-2 opacity-50" size={32} />
                <p>Select a slide in the preview area to edit its specific content and image.</p>
            </div>
        );
    }

    return (
        <>
            <div className="p-3 bg-indigo-900/20 border border-indigo-500/30 rounded-lg text-xs text-indigo-200 mb-4">
                Editing Slide {slides.findIndex(s => s.id === selectedSlideId) + 1}
            </div>

            {/* Text Editor */}
            <section className="space-y-3">
                <div className="flex justify-between items-center">
                    <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500">Content</h2>
                    <div className="flex gap-1">
                        <button onClick={() => insertFormat('**')} className="p-1 hover:bg-zinc-800 rounded" title="Bold"><Bold size={14} /></button>
                        <button onClick={() => insertFormat('*')} className="p-1 hover:bg-zinc-800 rounded" title="Italic"><Italic size={14} /></button>
                    </div>
                </div>
                <textarea
                    id="slide-editor-textarea"
                    value={selectedSlide.content}
                    onChange={(e) => onUpdateSlide(selectedSlide.id, { content: e.target.value })}
                    className="w-full h-40 bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-sm focus:ring-1 focus:ring-indigo-500 outline-none resize-none text-white font-mono"
                />
                <p className="text-[10px] text-zinc-500">Use <strong>**bold**</strong> for emphasis even with global font weights.</p>
            </section>

            <hr className="border-zinc-800" />

            {/* Image Editor */}
            <section className="space-y-4">
                <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
                    <ImageIcon size={14} /> Slide Image
                </h2>

                {!selectedSlide.image ? (
                    <div
                        onClick={() => fileInputRef.current?.click()}
                        className="border-2 border-dashed border-zinc-800 rounded-lg p-6 text-center cursor-pointer hover:border-indigo-500 hover:bg-zinc-800/50 transition-all"
                    >
                        <div className="text-zinc-500 text-xs">Click to upload image</div>
                    </div>
                ) : (
                    <div className="space-y-4">
                        <div className="relative aspect-video bg-zinc-950 rounded border border-zinc-800 overflow-hidden group">
                            <img src={selectedSlide.image.url} className="w-full h-full object-cover opacity-50" alt="preview" />
                            <button
                                onClick={() => onUpdateSlide(selectedSlide.id, { image: undefined })}
                                className="absolute top-2 right-2 p-1.5 bg-red-500/80 text-white rounded hover:bg-red-600 transition-colors"
                            >
                                <Trash2 size={12} />
                            </button>
                        </div>

                        {/* Sliders */}
                        <div className="space-y-3">
                            <div className="space-y-1">
                                <div className="flex justify-between text-[10px] text-zinc-500">
                                    <span>Scale</span>
                                    <span>{selectedSlide.image.scale.toFixed(1)}x</span>
                                </div>
                                <input
                                    type="range" min="0.5" max="3" step="0.1"
                                    value={selectedSlide.image.scale}
                                    onChange={(e) => updateImage({ scale: Number(e.target.value) })}
                                    className="w-full accent-indigo-500 h-1 bg-zinc-800 rounded appearance-none"
                                />
                            </div>
                            <div className="space-y-1">
                                <div className="flex justify-between text-[10px] text-zinc-500">
                                    <span className="flex gap-1 items-center"><Move size={10} /> Horizontal (X)</span>
                                    <span>{selectedSlide.image.x}px</span>
                                </div>
                                <input
                                    type="range" min="-500" max="500"
                                    value={selectedSlide.image.x}
                                    onChange={(e) => updateImage({ x: Number(e.target.value) })}
                                    className="w-full accent-indigo-500 h-1 bg-zinc-800 rounded appearance-none"
                                />
                            </div>
                            <div className="space-y-1">
                                <div className="flex justify-between text-[10px] text-zinc-500">
                                    <span className="flex gap-1 items-center"><Move size={10} className="rotate-90" /> Vertical (Y)</span>
                                    <span>{selectedSlide.image.y}px</span>
                                </div>
                                <input
                                    type="range" min="-500" max="500"
                                    value={selectedSlide.image.y}
                                    onChange={(e) => updateImage({ y: Number(e.target.value) })}
                                    className="w-full accent-indigo-500 h-1 bg-zinc-800 rounded appearance-none"
                                />
                            </div>
                            <div className="space-y-1">
                                <div className="flex justify-between text-[10px] text-zinc-500">
                                    <span>Opacity</span>
                                    <span>{(selectedSlide.image.opacity * 100).toFixed(0)}%</span>
                                </div>
                                <input
                                    type="range" min="0" max="1" step="0.1"
                                    value={selectedSlide.image.opacity}
                                    onChange={(e) => updateImage({ opacity: Number(e.target.value) })}
                                    className="w-full accent-indigo-500 h-1 bg-zinc-800 rounded appearance-none"
                                />
                            </div>

                            <div className="space-y-1 pt-2 border-t border-zinc-800">
                                <div className="flex justify-between text-[10px] text-zinc-500">
                                    <span className="text-indigo-400 font-bold">Overlay Darkness</span>
                                    <span className="text-indigo-400">{(selectedSlide.image.overlayOpacity !== undefined ? selectedSlide.image.overlayOpacity * 100 : 20).toFixed(0)}%</span>
                                </div>
                                <input
                                    type="range" min="0" max="0.9" step="0.1"
                                    value={selectedSlide.image.overlayOpacity ?? 0.2}
                                    onChange={(e) => updateImage({ overlayOpacity: Number(e.target.value) })}
                                    className="w-full accent-indigo-500 h-1 bg-zinc-800 rounded appearance-none"
                                />
                                <p className="text-[9px] text-zinc-600">Darken image to make text pop without shadows.</p>
                            </div>
                        </div>
                    </div>
                )}
                <input
                    type="file"
                    ref={fileInputRef}
                    className="hidden"
                    accept="image/*"
                    onChange={handleImageUpload}
                />
            </section>
        </>
    );
};

export default SlideEditor;
