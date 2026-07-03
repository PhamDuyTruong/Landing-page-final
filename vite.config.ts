import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import fs from 'fs'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  esbuild: {
    tsconfigRaw: fs.readFileSync(path.resolve(__dirname, 'tsconfig.app.json'), 'utf-8')
  },
});
