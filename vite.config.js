import { defineConfig } from 'vite';

export default defineConfig({
  base: '/portfolio/',
  build: {
    rollupOptions: {
      input: ['index.html', 'about/index.html', 'resume/index.html', 'project/index.html'],
    },
  },
});
