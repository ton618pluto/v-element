import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import vueDevTools from 'vite-plugin-vue-devtools'
import { resolve } from 'path'
import dts from 'vite-plugin-dts'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueJsx(),
    vueDevTools(),
    dts({
      // include: ["env.d.ts", "src/**/*", "src/**/*.vue"],
      tsconfigPath: 'tsconfig.app.json',
      outDir:'dist/types'
    })
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  build:{
    outDir:'dist/es',
    lib:{
      entry:resolve(__dirname,'./src/index.ts'),
      name:'VElement',
      fileName:'v-element',
      formats:['es']
    },
    rollupOptions:{
      external:['vue','@fortawesome/fontawesome-svg-core', '@fortawesome/free-solid-svg-icons', '@fortawesome/vue-fontawesome',  'async-validator', '@popperjs/core', 'axios'],  // 排除掉不想打包的库
      // external:['vue','async-validator', '@popperjs/core', 'axios'],  // 排除掉不想打包的库
      output:{
        assetFileNames:(chunkInfo)=>{
          // console.log('@',chunkInfo.names,chunkInfo.name);
          
          if(chunkInfo.names[0]==='v-element.css'){
            return 'index.css'
          }

          return chunkInfo.names[0] as string
        }
      },
    }
  }
})
