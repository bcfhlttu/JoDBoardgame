// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import { resolve } from 'node:path'
import AutoImport from 'unplugin-auto-import/vite'

// ── 환경 변수
// 웹 배포 기본 경로 (웹용). 없으면 '/'
const WEB_BASE = process.env.BASE_PATH || '/'
// Capacitor 앱 빌드 여부(CAPACITOR=1 로 지정)
const IS_CAPACITOR = !!process.env.CAPACITOR
// 미리보기 플래그
const IS_PREVIEW = !!process.env.IS_PREVIEW

// Capacitor 앱에서는 반드시 './' 여야 파일 경로가 안 깨져요.
const BASE = IS_CAPACITOR ? './' : WEB_BASE

export default defineConfig({
  define: {
    __BASE_PATH__: JSON.stringify(BASE),
    __IS_PREVIEW__: JSON.stringify(IS_PREVIEW),
  },
  plugins: [
    react(),
    AutoImport({
      imports: [
        {
          react: [
            'React',
            'useState',
            'useEffect',
            'useContext',
            'useReducer',
            'useCallback',
            'useMemo',
            'useRef',
            'useImperativeHandle',
            'useLayoutEffect',
            'useDebugValue',
            'useDeferredValue',
            'useId',
            'useInsertionEffect',
            'useSyncExternalStore',
            'useTransition',
            'startTransition',
            'lazy',
            'memo',
            'forwardRef',
            'createContext',
            'createElement',
            'cloneElement',
            'isValidElement',
          ],
        },
        {
          'react-router-dom': [
            'useNavigate',
            'useLocation',
            'useParams',
            'useSearchParams',
            'Link',
            'NavLink',
            'Navigate',
            'Outlet',
          ],
        },
        {
          'react-i18next': ['useTranslation', 'Trans'],
        },
      ],
      dts: true,
    }),
  ],
  base: BASE,
  build: {
    sourcemap: true,
    // ▶ Capacitor 설정(capacitor.config.ts)의 webDir 과 동일해야 합니다.
    outDir: 'dist',
    // 모바일 WebView 호환성 굳이 낮출 필요 없으면 esnext 권장
    target: 'esnext',
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
    },
  },
  server: {
    host: '0.0.0.0',
    port: 3000,
  },
})
