import { defineConfig, runnerImport } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    tailwindcss(),
    {
      name: 'portfolio-html',
      transformIndexHtml: {
        order: 'pre',
        async handler(html) {
          const { module } = await runnerImport('./src/page.js', { configFile: false })
          return module.render(html)
        },
      },
    },
    {
      // Vite fingerprints link assets but leaves download anchors unchanged.
      name: 'resume-download',
      apply: 'build',
      transformIndexHtml(html) {
        const pdf = html.match(/<link [^>]*type="application\/pdf"[^>]*href="([^"]+)"/)
        if (!pdf) throw new Error('Missing resume link')
        return html.replace('href="/src/assets/files/Bikram-Bagdi-Resume.pdf"', `href="${pdf[1]}"`)
      },
    },
  ],
})
