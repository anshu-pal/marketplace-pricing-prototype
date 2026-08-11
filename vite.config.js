export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { allowedHosts: true },
  preview: { allowedHosts: true },
})
