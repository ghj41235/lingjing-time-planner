/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 新配色：白色为主，绿色为辅
        olive: {
          bg: '#f5f7f4',        // 极淡绿白背景
          dark: '#4a6741',      // 深橄榄绿（导航/强调）
          light: '#6b8f5e',     // 中橄榄绿
          muted: '#8faa84',     // 柔和橄榄绿
          border: '#c5d4be',    // 绿色边框
        },
        cream: {
          white: '#ffffff',     // 纯白
          off: '#fafcfa',       // 微绿白
          muted: '#e8efe6',     // 淡绿灰
          gray: '#9aaa94',      // 绿灰
        },
        // 时间段柔和色
        period: {
          morning: '#e8a598',   // 柔和珊瑚红
          noon: '#f0d78c',      // 柔和暖黄
          afternoon: '#9ec5e8', // 柔和天蓝
          evening: '#a8d5a2',   // 柔和薄荷绿
        },
      },
    },
  },
  plugins: [],
}
