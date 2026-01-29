import { toPng } from 'html-to-image';

export const downloadSlide = async (elementId: string, filename: string) => {
  const node = document.getElementById(elementId);
  if (!node) {
    console.error(`Element not found: ${elementId}`);
    return;
  }

  try {
    // We increase pixel ratio for better quality on export
    const dataUrl = await toPng(node, { cacheBust: true, pixelRatio: 3 });
    const link = document.createElement('a');
    link.download = `${filename}.png`;
    link.href = dataUrl;
    link.click();
  } catch (err) {
    console.error('Failed to export image', err);
  }
};
