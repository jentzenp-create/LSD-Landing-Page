import { Bricolage_Grotesque, Geist_Mono } from 'next/font/google';
import localFont from 'next/font/local';

// Display: expressive optical-size grotesk, shared with the proposal pages.
export const display = Bricolage_Grotesque({
  subsets: ['latin'],
  axes: ['opsz'],
  variable: '--font-display',
  display: 'swap',
});

// Text and UI: Switzer (Fontshare, self-hosted).
export const text = localFont({
  src: [
    { path: '../fonts/switzer-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/switzer-500-normal.woff2', weight: '500', style: 'normal' },
    { path: '../fonts/switzer-600-normal.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-text',
  display: 'swap',
});

// Data, labels and the local-time readout.
export const mono = Geist_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });
