export default function Logo({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none">
      {/* 外圆 */}
      <circle cx="100" cy="100" r="96" fill="#7db89a" />
      
      {/* 上半部分 - 天空/建筑剪影 */}
      <path
        d="M4 100 C 4 60, 30 20, 100 20 C 170 20, 196 60, 196 100 L 196 110 C 170 100, 140 120, 100 105 C 60 90, 30 110, 4 100 Z"
        fill="#a8d4b8"
        opacity="0.6"
      />
      
      {/* 建筑剪影 - 中间塔 */}
      <path
        d="M85 105 L 85 75 C 85 70, 90 65, 100 58 C 110 65, 115 70, 115 75 L 115 105 L 125 105 L 125 115 L 75 115 L 75 105 Z"
        fill="#f5f7f4"
      />
      
      {/* 左侧建筑 */}
      <path
        d="M55 105 L 55 85 L 65 78 L 75 85 L 75 105 Z"
        fill="#f5f7f4"
        opacity="0.9"
      />
      
      {/* 右侧建筑 */}
      <path
        d="M125 105 L 125 88 L 135 82 L 145 88 L 145 105 Z"
        fill="#f5f7f4"
        opacity="0.9"
      />
      
      {/* 波浪/山水 - 下半 */}
      <path
        d="M4 100 C 30 110, 60 90, 100 105 C 140 120, 170 100, 196 110 L 196 140 C 170 125, 140 145, 100 130 C 60 115, 30 135, 4 120 Z"
        fill="#5a9a7a"
      />
      
      {/* 底部水面 */}
      <path
        d="M4 120 C 30 135, 60 115, 100 130 C 140 145, 170 125, 196 140 L 196 196 C 130 196, 70 196, 4 196 Z"
        fill="#4a8a6a"
      />
      
      {/* 小装饰圆 */}
      <circle cx="50" cy="55" r="6" fill="#f5f7f4" opacity="0.4" />
      <circle cx="155" cy="45" r="4" fill="#f5f7f4" opacity="0.3" />
      <circle cx="170" cy="65" r="3" fill="#f5f7f4" opacity="0.2" />
    </svg>
  );
}
