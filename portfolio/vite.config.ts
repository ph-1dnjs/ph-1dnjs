import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// 상대 경로로 빌드해서 GitHub Pages 하위 경로와 개인 도메인 어디에 올려도 동작합니다.
export default defineConfig({ base: './', plugins: [react()] })
