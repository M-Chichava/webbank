import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'webbank',
      remotes: {
        credit: 'http://localhost:4174/assets/remoteEntry.js',
        services: 'http://localhost:5170/assets/remoteEntry.js',
        branches: 'http://localhost:5180/assets/remoteEntry.js',
        call_center: 'http://localhost:5190/assets/remoteEntry.js'
      },
      shared: ['react', 'react-dom', 'react-router-dom']
    })
  ],
  server: {
    port: 5150
  }
});
