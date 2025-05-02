import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import vueDevTools from 'vite-plugin-vue-devtools'
import eslint from 'vite-plugin-eslint'
import { resolve } from 'path'
import dts from 'vite-plugin-dts'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueJsx(),
    vueDevTools(),
    eslint(),
    dts({
      // include: ["env.d.ts", "src/**/*", "src/**/*.vue"],
      tsconfigPath: 'tsconfig.app.json',
    })
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  build:{
    lib:{
      entry:resolve(__dirname,'./src/index.ts'),
      name:'VElement',
      fileName:'v-element'
    },
    rollupOptions:{
      external:['vue'],  // 排除掉不想打包的库
      output:{
        exports:'named',
        globals:{
          vue:'Vue',
        },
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
