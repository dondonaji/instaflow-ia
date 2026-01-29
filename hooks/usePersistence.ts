import { useEffect } from 'react';
import { Slide, StyleConfig, ThemeType, AspectRatio } from '../types';

const STORAGE_KEY_TEXT = 'instaflow_text';
const STORAGE_KEY_SLIDES = 'instaflow_slides';
const STORAGE_KEY_CONFIG = 'instaflow_config';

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
    fontWeight: '700',
    handle: '@instaflow',
    showHandle: true,
    showFooter: true,
    swipeText: 'Swipe →',
    showSwipeText: true,
};

const INITIAL_TEXT = "Stop chasing followers. Start building a community.\n\nThe algorithm loves engagement, not just views. \n\nAsk questions in your captions. Reply to every comment in the first hour. \n\nDM your new followers to say hi (without selling).\n\nCommunity = Currency.";

export function loadInitialState() {
    const savedText = localStorage.getItem(STORAGE_KEY_TEXT);
    const savedSlides = localStorage.getItem(STORAGE_KEY_SLIDES);
    const savedConfig = localStorage.getItem(STORAGE_KEY_CONFIG);

    return {
        rawText: savedText || INITIAL_TEXT,
        slides: savedSlides ? JSON.parse(savedSlides) : [],
        config: savedConfig ? { ...DEFAULT_CONFIG, ...JSON.parse(savedConfig) } : DEFAULT_CONFIG
    };
}

export function useAutoSave(
    rawText: string,
    slides: Slide[],
    config: StyleConfig
) {
    useEffect(() => {
        localStorage.setItem(STORAGE_KEY_TEXT, rawText);
    }, [rawText]);

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY_SLIDES, JSON.stringify(slides));
    }, [slides]);

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY_CONFIG, JSON.stringify(config));
    }, [config]);
}
