import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Disable source maps in production so original code cannot be reconstructed
    sourcemap: false,
    // Minify bundle to prevent readable source inspection
    minify: 'esbuild',
    rollupOptions: {
      output: {
        // Embed official proprietary copyright notice in all compiled bundles
        banner: `/*! 
 * NEXTGEM-TECHNOLOGY (TM)
 * Copyright (c) 2026 NEXTGEM-TECHNOLOGY. All Rights Reserved.
 * PROPRIETARY AND CONFIDENTIAL.
 * Unauthorized copying, decompilation, redistribution, or modification is strictly prohibited.
 * Inquiries: nextgemtechno@gmail.com
 */`,
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          icons: ['lucide-react']
        }
      }
    }
  },
  esbuild: {
    // Strip debug statements in production build
    drop: process.env.NODE_ENV === 'production' ? ['console', 'debugger'] : []
  }
});
