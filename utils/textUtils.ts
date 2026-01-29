import React from 'react';

// Simple parser for **bold** and *italic*
// Returns an array of strings and React Elements (span, strong, em)
export const parseMarkdown = (text: string): React.ReactNode[] => {
  if (!text) return [];

  // Split by bold (**...**) first
  const boldParts = text.split(/(\*\*.*?\*\*)/g);

  return boldParts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      // It's bold, remove markers and check for nested italic? 
      // For simplicity, we just handle the content as bold string for now, 
      // but let's try to support *italic* inside or outside.
      const content = part.slice(2, -2);
      return React.createElement('strong', { key: index, className: "font-extrabold" }, content);
    } else {
      // It's not bold, check for italic (*...*)
      const italicParts = part.split(/(\*.*?\*)/g);
      return React.createElement(
        React.Fragment,
        { key: index },
        italicParts.map((subPart, subIndex) => {
          if (subPart.startsWith('*') && subPart.endsWith('*')) {
            const content = subPart.slice(1, -1);
            return React.createElement('em', { key: subIndex, className: "italic" }, content);
          }
          return subPart;
        })
      );
    }
  });
};