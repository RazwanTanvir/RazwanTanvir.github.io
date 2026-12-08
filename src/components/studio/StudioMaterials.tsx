/**
 * Shared Soft-3D Material Shaders & Depth Filters for "The Home Studio".
 * Mounted once inside StudioCanvas <defs> so every zone shares cohesive
 * metallic, satin wood, glazed ceramic, blown glass, plush fabric & shadow physics.
 */
export function StudioMaterials() {
  return (
    <defs id="studio-3d-materials">
      {/* ==================== SOFT 3D DEPTH SHADOW FILTERS ==================== */}
      <filter id="soft-shadow-sm" x="-25%" y="-25%" width="150%" height="160%">
        <feDropShadow dx="1.5" dy="3" stdDeviation="2.6" floodColor="#2B211C" floodOpacity="0.24" />
      </filter>

      <filter id="soft-shadow-md" x="-25%" y="-25%" width="150%" height="165%">
        <feDropShadow dx="2" dy="6" stdDeviation="5.5" floodColor="#2B211C" floodOpacity="0.26" />
      </filter>

      <filter id="soft-shadow-lg" x="-30%" y="-30%" width="160%" height="170%">
        <feDropShadow dx="0" dy="9" stdDeviation="9" floodColor="#221915" floodOpacity="0.3" />
      </filter>

      <filter id="glow-teal-soft" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="3.5" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>

      {/* ==================== BRUSHED GOLD, BRASS & METALS ==================== */}
      <linearGradient id="mat-gold-metallic" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFF5D6" />
        <stop offset="22%" stopColor="#E9BE6B" />
        <stop offset="50%" stopColor="#B88031" />
        <stop offset="76%" stopColor="#EAC170" />
        <stop offset="100%" stopColor="#8F5F1E" />
      </linearGradient>

      <linearGradient id="mat-gold-cylinder" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#9E6C24" />
        <stop offset="26%" stopColor="#F4CA74" />
        <stop offset="44%" stopColor="#FFF8DE" />
        <stop offset="68%" stopColor="#D69E45" />
        <stop offset="100%" stopColor="#7F5219" />
      </linearGradient>

      <linearGradient id="mat-brushed-metal" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#5C534E" />
        <stop offset="25%" stopColor="#3B3431" />
        <stop offset="75%" stopColor="#272220" />
        <stop offset="100%" stopColor="#1B1716" />
      </linearGradient>

      <linearGradient id="mat-server-graphite" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#46535E" />
        <stop offset="50%" stopColor="#2B343C" />
        <stop offset="100%" stopColor="#1A2026" />
      </linearGradient>

      {/* ==================== SATIN WALNUT & OAK WOOD ==================== */}
      <linearGradient id="mat-walnut-top" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#C18D66" />
        <stop offset="48%" stopColor="#A26E4B" />
        <stop offset="100%" stopColor="#885738" />
      </linearGradient>

      <linearGradient id="mat-walnut-front" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#946040" />
        <stop offset="55%" stopColor="#784A2F" />
        <stop offset="100%" stopColor="#5C3620" />
      </linearGradient>

      <linearGradient id="mat-walnut-side" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#5A341F" />
        <stop offset="100%" stopColor="#77492E" />
      </linearGradient>

      <linearGradient id="mat-oak-frame" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#E1B98C" />
        <stop offset="50%" stopColor="#BA8858" />
        <stop offset="100%" stopColor="#8D5F38" />
      </linearGradient>

      {/* ==================== GLAZED CERAMIC & ENAMEL ==================== */}
      <linearGradient id="mat-terracotta-cyl" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#9A4832" />
        <stop offset="28%" stopColor="#DC8165" />
        <stop offset="46%" stopColor="#EB9B82" />
        <stop offset="76%" stopColor="#C5684C" />
        <stop offset="100%" stopColor="#873D29" />
      </linearGradient>

      <linearGradient id="mat-teal-gloss" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#3CB3B3" />
        <stop offset="42%" stopColor="#1F7A7A" />
        <stop offset="100%" stopColor="#124D4D" />
      </linearGradient>

      {/* ==================== FROSTED CRYSTAL & BLOWN GLASS ==================== */}
      <linearGradient id="mat-crystal-award" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
        <stop offset="32%" stopColor="#CBEFF3" stopOpacity="0.82" />
        <stop offset="70%" stopColor="#66C2CC" stopOpacity="0.68" />
        <stop offset="100%" stopColor="#267F89" stopOpacity="0.82" />
      </linearGradient>

      <radialGradient id="mat-glass-dome" cx="35%" cy="28%" r="72%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
        <stop offset="38%" stopColor="#DCF4F7" stopOpacity="0.28" />
        <stop offset="85%" stopColor="#85BCC4" stopOpacity="0.16" />
        <stop offset="100%" stopColor="#467C85" stopOpacity="0.34" />
      </radialGradient>

      <radialGradient id="mat-globe-sphere" cx="34%" cy="30%" r="68%">
        <stop offset="0%" stopColor="#99E3E8" />
        <stop offset="45%" stopColor="#4BA3AD" />
        <stop offset="85%" stopColor="#226873" />
        <stop offset="100%" stopColor="#164952" />
      </radialGradient>

      <linearGradient id="mat-cube-top" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#B8F0F6" stopOpacity="0.78" />
        <stop offset="100%" stopColor="#4BB8C4" stopOpacity="0.58" />
      </linearGradient>
      <linearGradient id="mat-cube-left" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#2FA4A4" stopOpacity="0.72" />
        <stop offset="100%" stopColor="#14565B" stopOpacity="0.8" />
      </linearGradient>
      <linearGradient id="mat-cube-right" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#5CC8D7" stopOpacity="0.64" />
        <stop offset="100%" stopColor="#1D6F75" stopOpacity="0.76" />
      </linearGradient>

      {/* ==================== SOFT 3D CHARACTER, CLOTH & BOTANICALS ==================== */}
      <linearGradient id="mat-denim-cyl" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#2E4054" />
        <stop offset="35%" stopColor="#5D7B9B" />
        <stop offset="68%" stopColor="#455E7A" />
        <stop offset="100%" stopColor="#27374A" />
      </linearGradient>

      <radialGradient id="mat-skin-3d" cx="38%" cy="32%" r="68%">
        <stop offset="0%" stopColor="#E1B08D" />
        <stop offset="58%" stopColor="#C9936E" />
        <stop offset="100%" stopColor="#9E6846" />
      </radialGradient>

      <radialGradient id="mat-hair-3d" cx="35%" cy="25%" r="75%">
        <stop offset="0%" stopColor="#443B38" />
        <stop offset="52%" stopColor="#26201F" />
        <stop offset="100%" stopColor="#161211" />
      </radialGradient>

      <radialGradient id="mat-cushion-3d" cx="42%" cy="35%" r="68%">
        <stop offset="0%" stopColor="#FFFBF4" />
        <stop offset="62%" stopColor="#EFE4D4" />
        <stop offset="100%" stopColor="#CFC0AB" />
      </radialGradient>

      <radialGradient id="mat-cat-fur-3d" cx="38%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#F0BE96" />
        <stop offset="58%" stopColor="#D4956A" />
        <stop offset="100%" stopColor="#A66942" />
      </radialGradient>

      <linearGradient id="mat-leaf-3d" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#8FB08A" />
        <stop offset="55%" stopColor="#658462" />
        <stop offset="100%" stopColor="#446042" />
      </linearGradient>

      <linearGradient id="mat-cork-3d" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#D8AE82" />
        <stop offset="50%" stopColor="#C69565" />
        <stop offset="100%" stopColor="#AE7E50" />
      </linearGradient>

      <linearGradient id="mat-paper-sticky-yellow" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFF1BE" />
        <stop offset="75%" stopColor="#F6DA86" />
        <stop offset="100%" stopColor="#DFBE64" />
      </linearGradient>

      <linearGradient id="mat-paper-sticky-teal" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#E8F8F8" />
        <stop offset="75%" stopColor="#C5E6E6" />
        <stop offset="100%" stopColor="#A5D2D2" />
      </linearGradient>

      <linearGradient id="mat-paper-sticky-blush" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FCE4DC" />
        <stop offset="75%" stopColor="#F0C2B3" />
        <stop offset="100%" stopColor="#DC9F8C" />
      </linearGradient>

      <linearGradient id="mat-paper-sticky-sage" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#ECF5E7" />
        <stop offset="75%" stopColor="#CFE2C6" />
        <stop offset="100%" stopColor="#B1CAA5" />
      </linearGradient>
    </defs>
  );
}
