import type { WardrobeHatId, WardrobeOutfitId } from '../../data/characterProfile';
import type { CameraFocusId } from '../../engine/cameraPresets';
import type { StudioLightingState } from '../../engine/lightingEngine';
import type { HoverHandler } from './types';

interface SkillWardrobeZoneProps {
  lighting: StudioLightingState;
  activeFocus: CameraFocusId;
  isOpen: boolean;
  onToggleOpen: () => void;
  onSelectFocus: (focus: CameraFocusId) => void;
  onTryOnOutfit: (outfitId: WardrobeOutfitId) => void;
  onTryOnHat: (hatId: WardrobeHatId) => void;
  onHover: HoverHandler;
}

/**
 * Layer 1 — Right Wall Mid-Century Walnut Skill Wardrobe:
 * - Click to swing doors smoothly open & reveal warm backlit closet interior:
 *   Top Hat Shelf (Education/Credentials), Brass Rail w/ 4 Skill Garments,
 *   Slatted Shoe Rack (Tools/Infra), and Wooden Drawers (Soft Skills & Practices).
 */
export function SkillWardrobeZone({
  lighting,
  activeFocus,
  isOpen,
  onToggleOpen,
  onSelectFocus,
  onTryOnOutfit,
  onTryOnHat,
  onHover,
}: SkillWardrobeZoneProps) {
  const showOpen = isOpen || activeFocus === 'wardrobe';

  const handleClick = () => {
    if (activeFocus !== 'wardrobe') {
      onSelectFocus('wardrobe');
    } else {
      onToggleOpen();
    }
  };

  return (
    <g
      id="studio-skill-wardrobe"
      role="button"
      tabIndex={0}
      aria-label={`Skill Wardrobe (${showOpen ? 'open' : 'closed'}): hanging core skills, tool shoe rack, soft-skill drawers, and credentials hat shelf. Click to ${showOpen ? 'inspect or toggle doors' : 'open wardrobe'}.`}
      aria-expanded={showOpen}
      className={`studio-interactive ${showOpen ? 'wardrobe-open' : ''}`}
      onClick={handleClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleClick();
        }
      }}
      onMouseMove={(e) =>
        onHover({
          title: 'Skill Wardrobe',
          subtitle: showOpen
            ? 'Core stack jackets, tool shoe rack, drawers & hat shelf'
            : 'Click to swing doors open and inspect skills & tools',
          badge: 'Zone 3',
          clientX: e.clientX,
          clientY: e.clientY,
        })
      }
      onMouseLeave={() => onHover(null)}
    >
      {/* Floor Contact Shadow */}
      <polygon
        points="1376,650 1538,735 1538,748 1368,660"
        fill="#2B2523"
        opacity={lighting.isNightMood ? 0.42 : 0.22}
      />

      {/* Tapered Mid-Century Legs */}
      <g stroke="#2B2523" strokeWidth="1.6">
        <polygon points="1394,638 1408,645 1404,672 1392,665" fill="#5D3722" />
        <polygon points="1510,700 1524,707 1522,734 1508,726" fill="#5D3722" />
      </g>

      {/* Outer 3D Satin Walnut Cabinet Shell */}
      <g filter="url(#soft-shadow-lg)">
        <polygon
          points="1384,154 1404,148 1404,644 1384,638"
          fill="url(#mat-walnut-side)"
          stroke="#4A2B18"
          strokeWidth="1.1"
          strokeOpacity="0.45"
        />
        <polygon
          points="1404,148 1538,118 1538,716 1404,644"
          fill="url(#mat-walnut-front)"
          stroke="#4A2B18"
          strokeWidth="1.2"
          strokeOpacity="0.45"
          strokeLinejoin="round"
        />
      </g>

      {/* ==================== BACKLIT CLOSET INTERIOR ==================== */}
      <g id="wardrobe-interior">
        {/* Warm lit interior cavity */}
        <polygon points="1412,158 1530,132 1530,698 1412,636" fill="#F2E4D1" stroke="#2B2523" strokeWidth="1.4" />
        {/* Warm interior closet top glow */}
        <polygon
          points="1412,158 1530,132 1530,285 1412,298"
          fill="#FFE2A8"
          opacity={showOpen ? (lighting.isNightMood ? 0.48 : 0.22) : 0}
        />

        {/* 1. Top Hat Shelf (Credentials & Education) */}
        <polygon points="1412,232 1530,214 1530,224 1412,242" fill="#A67251" stroke="#2B2523" strokeWidth="1.3" />
        {/* Graduation Mortarboard (M.S. CS — Click to Try On!) */}
        <g
          className="wardrobe-garment"
          style={{ cursor: showOpen ? 'pointer' : 'inherit' }}
          onClick={(e) => {
            if (!showOpen) return;
            e.stopPropagation();
            onTryOnHat('ms-cs-baylor');
          }}
        >
          <polygon points="1444,218 1474,210 1492,216 1462,224" fill="#2B2523" />
          <rect x="1456" y="220" width="16" height="8" rx="1" fill="#3B3330" />
          <path d="M1486 216 L1490 228" stroke="#F4B860" strokeWidth="2" strokeLinecap="round" />
        </g>
        {/* Hatbox */}
        <rect x="1498" y="190" width="24" height="24" rx="3" fill="#C86D51" stroke="#2B2523" strokeWidth="1.3" />
        <rect x="1496" y="188" width="28" height="6" rx="1.5" fill="#E29D86" stroke="#2B2523" strokeWidth="1.2" />

        {/* 2. Brushed Brass Hanging Rail + 4 Dimensional Shaded Skill Garments */}
        <line x1="1416" y1="268" x2="1526" y2="254" stroke="url(#mat-gold-metallic)" strokeWidth="4" strokeLinecap="round" />
        {/* Garment 1: Python/PySpark Teal Coat */}
        <g
          className="wardrobe-garment"
          style={{ cursor: showOpen ? 'pointer' : 'inherit' }}
          onClick={(e) => {
            if (!showOpen) return;
            e.stopPropagation();
            onTryOnOutfit('python-pyspark');
          }}
        >
          <path d="M1426 268 L1434 276 L1422 278 Z" fill="none" stroke="#8C5A3C" strokeWidth="1.4" />
          <polygon points="1421,278 1442,276 1444,394 1419,388" fill="url(#mat-teal-gloss)" stroke="#124A4A" strokeWidth="0.9" strokeOpacity="0.5" />
          <line x1="1427" y1="282" x2="1426" y2="384" stroke="#FFFFFF" strokeWidth="1.8" opacity="0.2" />
        </g>
        {/* Garment 2: SQL & Data Terracotta Jacket */}
        <g
          className="wardrobe-garment"
          style={{ cursor: showOpen ? 'pointer' : 'inherit' }}
          onClick={(e) => {
            if (!showOpen) return;
            e.stopPropagation();
            onTryOnOutfit('sql-data-qa');
          }}
        >
          <polygon points="1446,275 1469,272 1470,398 1445,392" fill="url(#mat-terracotta-cyl)" stroke="#6B2F1F" strokeWidth="0.9" strokeOpacity="0.5" />
          <rect x="1452" y="308" width="10" height="12" rx="1.5" fill="#8C3E2A" opacity="0.55" />
        </g>
        {/* Garment 3: TypeScript & React Sage Hoodie */}
        <g
          className="wardrobe-garment"
          style={{ cursor: showOpen ? 'pointer' : 'inherit' }}
          onClick={(e) => {
            if (!showOpen) return;
            e.stopPropagation();
            onTryOnOutfit('ts-react');
          }}
        >
          <polygon points="1473,272 1496,269 1497,402 1472,396" fill="url(#mat-leaf-3d)" stroke="#2E422C" strokeWidth="0.9" strokeOpacity="0.5" />
          <path d="M1480 274 V295 M1488 273 V294" stroke="#F6EFE6" strokeWidth="1.3" />
        </g>
        {/* Garment 4: Java & Spring Warm Walnut Overshirt */}
        <g
          className="wardrobe-garment"
          style={{ cursor: showOpen ? 'pointer' : 'inherit' }}
          onClick={(e) => {
            if (!showOpen) return;
            e.stopPropagation();
            onTryOnOutfit('java-spring');
          }}
        >
          <polygon points="1500,268 1522,265 1523,404 1499,398" fill="url(#mat-oak-frame)" stroke="#6A412A" strokeWidth="0.9" strokeOpacity="0.5" />
        </g>

        {/* 3. Lower Slatted Shoe Rack (Tools & Infra) */}
        <polygon points="1412,456 1530,478 1530,488 1412,466" fill="#A67251" stroke="#2B2523" strokeWidth="1.3" />
        {/* 3 Distinct Stylized Sneakers / Tooling Shoes */}
        <g stroke="#2B2523" strokeWidth="1.3">
          {/* Databricks / Airflow Sneaker */}
          <path d="M1422 458 L1446 462 L1446 452 Q1436 445 1424 449 Z" fill="#C86D51" />
          <line x1="1422" y1="458" x2="1446" y2="462" stroke="#FBF7F1" strokeWidth="2.4" />
          {/* Docker / Postgres Boot */}
          <path d="M1458 465 L1484 470 L1484 458 Q1472 451 1460 456 Z" fill="#1F7A7A" />
          <line x1="1458" y1="465" x2="1484" y2="470" stroke="#FBF7F1" strokeWidth="2.4" />
          {/* Firebase / AWS Trainer */}
          <path d="M1494 472 L1520 477 L1520 465 Q1508 458 1496 463 Z" fill="#F4B860" />
          <line x1="1494" y1="472" x2="1520" y2="477" stroke="#FBF7F1" strokeWidth="2.4" />
        </g>

        {/* 4. Bottom Pull-Out Wooden Drawers (Soft Skills & Compliance) */}
        <g stroke="#2B2523" strokeWidth="1.5">
          {/* Upper Drawer */}
          <polygon points="1414,518 1528,548 1528,608 1414,572" fill="#B57E59" />
          <circle cx="1471" cy="563" r="4.5" fill="#D4A359" />
          {/* Lower Drawer */}
          <polygon points="1414,580 1528,616 1528,690 1414,634" fill="#A67251" />
          <circle cx="1471" cy="635" r="4.5" fill="#D4A359" />
        </g>
      </g>

      {/* ==================== ANIMATED SWINGING 3D WARDROBE DOORS ==================== */}
      <g className="wardrobe-door-left">
        <polygon
          points="1410,154 1471,141 1471,670 1410,638"
          fill="url(#mat-walnut-top)"
          stroke="#4A2B18"
          strokeWidth="1.2"
          strokeOpacity="0.5"
        />
        <g stroke="#5F3923" strokeWidth="2" opacity="0.55">
          <line x1="1420" y1="192" x2="1461" y2="184" />
          <line x1="1420" y1="210" x2="1461" y2="202" />
          <line x1="1420" y1="228" x2="1461" y2="220" />
          <line x1="1420" y1="246" x2="1461" y2="238" />
          <line x1="1420" y1="264" x2="1461" y2="256" />
          <line x1="1420" y1="282" x2="1461" y2="274" />
        </g>
        <line x1="1463" y1="390" x2="1463" y2="432" stroke="url(#mat-gold-metallic)" strokeWidth="4.2" strokeLinecap="round" />
      </g>

      <g className="wardrobe-door-right">
        <polygon
          points="1471,141 1532,127 1532,704 1471,670"
          fill="url(#mat-walnut-front)"
          stroke="#4A2B18"
          strokeWidth="1.2"
          strokeOpacity="0.5"
        />
        <g stroke="#4E2D1B" strokeWidth="2" opacity="0.55">
          <line x1="1481" y1="180" x2="1522" y2="171" />
          <line x1="1481" y1="198" x2="1522" y2="189" />
          <line x1="1481" y1="216" x2="1522" y2="207" />
          <line x1="1481" y1="234" x2="1522" y2="225" />
          <line x1="1481" y1="252" x2="1522" y2="243" />
          <line x1="1481" y1="270" x2="1522" y2="261" />
        </g>
        <line x1="1479" y1="394" x2="1479" y2="436" stroke="url(#mat-gold-metallic)" strokeWidth="4.2" strokeLinecap="round" />
      </g>
    </g>
  );
}
