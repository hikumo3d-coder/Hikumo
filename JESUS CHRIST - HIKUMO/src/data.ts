import { Project } from './types';
// @ts-ignore
import sculptureChrome from './assets/images/sculpture_chrome_1779959480339.png';
// @ts-ignore
import architectureConcrete from './assets/images/architecture_concrete_1779959501300.png';
// @ts-ignore
import crystalIridescent from './assets/images/crystal_iridescent_1779959519367.png';
// @ts-ignore
import mechanismMetallic from './assets/images/mechanism_metallic_1779959540071.png';

export const PROJECTS: Project[] = [
  {
    id: 'orbital-fluidity',
    title: 'ORBITAL FLUIDITY',
    category: 'cgi',
    year: '2026',
    client: 'Natura Labs / Berlin',
    role: 'Lead 3D Material Artist',
    software: ['Blender', 'Cycles', 'Substance 3D', 'After Effects'],
    thumbnail: sculptureChrome,
    highRes: sculptureChrome,
    videoUrl: 'https://player.vimeo.com/video/507212000',
    videoLoopUrl: 'https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c054273b167c36f026b96e7ef1511a28&profile_id=139&oauth2_token_id=57447761',
    description: 'An exploration of fluid tension and volumetric glass refraction. The project visualizes biological compounds in a stylized physical state, merging cold chromium with warm procedural light dispersion fields.',
    details: [
      'Procedural liquid metal simulation under magnetic force fields.',
      'Complex glass refraction index (1.65) with spectral absorption maps.',
      'Fully dynamic studio lighting rig styled after classic Swiss industrial photography.',
      '4K high-density texture baking with dual-layer roughness maps.'
    ]
  },
  {
    id: 'brutalist-spatiality',
    title: 'BRUTALIST SPATIALITY',
    category: 'spatial',
    year: '2025',
    client: 'Arch-Form Collective',
    role: 'Virtual Architect & Technical Director',
    software: ['Blender', 'Cycles', 'After Effects', 'DaVinci Resolve'],
    thumbnail: architectureConcrete,
    highRes: architectureConcrete,
    videoUrl: 'https://player.vimeo.com/video/343241517',
    videoLoopUrl: 'https://player.vimeo.com/external/403423714.sd.mp4?s=694d50e82c5ba2b1aa5444e21a8cd3dfa8eff85c&profile_id=139&oauth2_token_id=57447761',
    description: 'A mathematical study of shadows and raw structural forms. Rendered with precision, this cinematic experience maps light beams entering a micro-slit in a raw aggregate concrete structure, creating a sanctuary of silent composition.',
    details: [
      'Raw concrete aggregate shaders with multi-layered height displacement.',
      'Volumetric Rayleigh scattering simulation for air-density realism.',
      'Bespoke cinematic camera sequences with physical lens models (50mm anamorphic).',
      'Advanced path-traced visual calculation for physical shadow decay.'
    ]
  },
  {
    id: 'prismatic-nucleus',
    title: 'PRISMATIC NUCLEUS',
    category: 'cgi',
    year: '2026',
    client: 'Ethereal Atelier / Tokyo',
    role: 'CGI Simulation Artist',
    software: ['Blender', 'Cycles', 'After Effects', 'Octane'],
    thumbnail: crystalIridescent,
    highRes: crystalIridescent,
    videoUrl: 'https://player.vimeo.com/video/612260195',
    videoLoopUrl: 'https://player.vimeo.com/external/459389137.sd.mp4?s=91ae2fdf10cd3accccd5be8eeff863e46ef09a91&profile_id=139&oauth2_token_id=57447761',
    description: 'Procedural mineral synthesis studying the crystalline growth of basalt elements and iridescent quartz. The core focuses on look-development mapping for thin-film interference, generating vibrant reflections across black stone.',
    details: [
      'Procedural crystal seed growth algorithms built with vector displacement.',
      'Thin-film interference shader styling on microscopic quartz scales.',
      'Anisotropic surface detail painting with micro-scratch distributions.',
      'Chromatic dispersion setups displaying high-precision spectrum separation.'
    ]
  },
  {
    id: 'synchronous-kinetics',
    title: 'SYNCHRONOUS KINETICS',
    category: 'motion',
    year: '2025',
    client: 'Kinetix Instruments',
    role: '3D Lead Motion Designer',
    software: ['Blender', 'Octane', 'After Effects'],
    thumbnail: mechanismMetallic,
    highRes: mechanismMetallic,
    videoUrl: 'https://player.vimeo.com/video/651337424',
    videoLoopUrl: 'https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c054273b167c36f026b96e7ef1511a28&profile_id=139&oauth2_token_id=57447761',
    description: 'A choreographic study of industrial mechanics. This piece breaks down a tectonic assembly rig into clean kinetic patterns, creating rigid metallic movements styled after mechanical watch movements.',
    details: [
      'Anodized copper and matte titanium micro-scratch material painting.',
      'Heavy mechanical rig assemblies with fully functional gears and joint friction logic.',
      'Fine micro-particle emitter loops simulated for surrounding metal dust friction.',
      'Bespoke sound sync cues mapped to velocity curves in after effects.'
    ]
  },
  {
    id: 'aura-skincare',
    title: 'AURA SKINCARE SYSTEM',
    category: 'cgi',
    year: '2026',
    client: 'L\'Aura Organics / Paris',
    role: 'Lead 3D CGI Visualist',
    software: ['Blender', 'Cycles', 'After Effects', 'Substance 3D'],
    thumbnail: sculptureChrome,
    highRes: sculptureChrome,
    videoUrl: 'https://player.vimeo.com/video/393277884',
    videoLoopUrl: 'https://player.vimeo.com/external/393277884.sd.mp4?s=4a1c5d92f5ee661c9e42ceda0740a6b7e6bdf2d6&profile_id=139&oauth2_token_id=57447761',
    description: 'A serene cosmetic product visualization studying organic viscosity and glass transparency. Rendered with clean physical bounces, the sequence tracks active serum droplets slowly descending alongside limestone textures and frosted containers.',
    details: [
      'Photoreal frosted glass shader with internal absorption and scattering parameters.',
      'Custom fluid simulation in Blender for realistic lotion viscosity and dripping motion.',
      'Soft cinematic studio illumination using large area lighting grids and negative fill.',
      'Micro-level procedural drop condensation maps on cold glass surfaces.'
    ]
  },
  {
    id: 'apex-acoustics',
    title: 'APEX H-1 SOUND',
    category: 'motion',
    year: '2026',
    client: 'Apex Labs / San Francisco',
    role: '3D Product Animator',
    software: ['Blender', 'Octane', 'After Effects'],
    thumbnail: mechanismMetallic,
    highRes: mechanismMetallic,
    videoUrl: 'https://player.vimeo.com/video/494294132',
    videoLoopUrl: 'https://player.vimeo.com/external/494294132.sd.mp4?s=a7d25e4c0ba64c126ffdc98efb0ad52f89f2575a&profile_id=139&oauth2_token_id=57447761',
    description: 'A high-end tech presentation emphasizing advanced acoustic technology. Synthesizing metallic finishes and structural micro-meshes, this asset advertisement features explosive mechanical deconstructions and extreme macro-focus lens traversals.',
    details: [
      'Highly detailed CAD-to-Blender file optimizations maintaining clean quad topology.',
      'Anodized aluminum, knitted fabric ear-cushions, and rubberized finish shader presets.',
      'Dynamic explode state animation keyframed across parametric rig joints.',
      'Soundwave-synchronized material emission glow utilizing custom frequency mappings.'
    ]
  },
  {
    id: 'monolith-stage',
    title: 'MONOLITH TOUR',
    category: 'spatial',
    year: '2026',
    client: 'Inoxtag Entertainment / Paris',
    role: 'Stage Visuals Designer',
    software: ['Blender', 'Unreal Engine 5', 'After Effects'],
    thumbnail: architectureConcrete,
    highRes: architectureConcrete,
    videoUrl: 'https://player.vimeo.com/video/549520845',
    videoLoopUrl: 'https://player.vimeo.com/external/549520845.sd.mp4?s=d009252c8928eff5f1d431d68beaff4d0922ce04&profile_id=139&oauth2_token_id=57447761',
    description: 'Immersive monumental concert backdrop visuals and dynamic arena screen layouts. Created to feel like spatial portals, these digital stage extensions expand physical event venues using high-energy lasers, infinite corridors, and kinetic light monoliths.',
    details: [
      'Massive voxel light arrays and volumetric beam animations utilizing smoke simulations.',
      'High-energy particle cascades synced precisely to beat drops and spatial shifts.',
      'Seamless multi-screen projection mapping layouts covering curved LED panels.',
      'Stylized cinematic ambiance resembling live-performance spectacles.'
    ]
  },
  {
    id: 'velour-nomade',
    title: 'VELOURS NOMADE',
    category: 'motion',
    year: '2025',
    client: 'Nomade Atelier / Milan',
    role: 'Lead Cloth Simulation TD',
    software: ['Marvelous Designer', 'Blender', 'Octane', 'After Effects'],
    thumbnail: crystalIridescent,
    highRes: crystalIridescent,
    videoUrl: 'https://player.vimeo.com/video/394200674',
    videoLoopUrl: 'https://player.vimeo.com/external/394200674.sd.mp4?s=d45c8ad5a5a12efb7cf932c0d576a804a11f2a33&profile_id=139&oauth2_token_id=57447761',
    description: 'A study of digital tailoring, organic textile physics, and wind-tunnel dynamics. Capturing luxury streetwear draping, this simulation captures heavy velvet-silk weaves cascading over rotating invisible torsos in zero-gravity space.',
    details: [
      'Multi-layered cloth physics simulation with complex collision meshes.',
      'Highly custom microfiber texture weaves with custom anisotropy maps.',
      'Simulated wind vortex vectors creating rhythmic, fluid fabric undulation.',
      'Phototech color grading and motion blur adjustments for real-to-digital parity.'
    ]
  },
  {
    id: 'kronos-chronograph',
    title: 'KRONOS CHRONOGRAPH',
    category: 'cgi',
    year: '2026',
    client: 'Kronos Swiss / Geneva',
    role: 'CGI Lead Look-Dev Artist',
    software: ['Blender', 'Cycles', 'Substance 3D'],
    thumbnail: mechanismMetallic,
    highRes: mechanismMetallic,
    videoUrl: 'https://player.vimeo.com/video/355325854',
    videoLoopUrl: 'https://player.vimeo.com/external/355325854.sd.mp4?s=34e0626a5c1a7d6ab3adce4ebdffca6d8e87498c&profile_id=139&oauth2_token_id=57447761',
    description: 'A masterclass visual of mechanical precision. Detailing carbon-fiber casing, procedural tourbillon mechanics, and deep reflections across laser-engraved gold platings, this project highlights Swiss craftsmanship with microscopic macro zooms.',
    details: [
      'Microscopic metal dust brush textures and complex surface finish maps.',
      'Gears, escape wheels, and balance springs keyframed with mathematical driver logic.',
      'Optical anti-reflective glass coating refraction models using spectral values.',
      'High-contrast studio lighting highlighting chamfered bezel edges.'
    ]
  },
  {
    id: 'the-void-pavilion',
    title: 'THE VOID PAVILION',
    category: 'spatial',
    year: '2025',
    client: 'Venice Biennale d\'Architettura',
    role: 'Virtual Exhibition Architect',
    software: ['Blender', 'Cycles', 'DaVinci Resolve'],
    thumbnail: architectureConcrete,
    highRes: architectureConcrete,
    videoUrl: 'https://player.vimeo.com/video/403423714',
    videoLoopUrl: 'https://player.vimeo.com/external/403423714.sd.mp4?s=694d50e82c5ba2b1aa5444e21a8cd3dfa8eff85c&profile_id=139&oauth2_token_id=57447761',
    description: 'A virtual architecture showcase centered on minimalist design theory. The space combines structural brutalist arches, mirror-polished water basins, and deep sunshafts to craft a meditative virtual experience of silent scale.',
    details: [
      'Subtle real-time water wave normal calculations creating fluid reflections.',
      'High-density material scanning and displacement for aggregate rock textures.',
      'Volumetric physical atmosphere modeling showing dust motes in sunshaft beams.',
      'Camera pathways emphasizing horizontal architecture layout and raw grandeur.'
    ]
  },
  {
    id: 'ignite-athletic',
    title: 'IGNITE-X PRODUCT',
    category: 'motion',
    year: '2026',
    client: 'Ignite Footwear / Tokyo',
    role: 'Senior 3D Animator',
    software: ['Blender', 'Octane', 'Marvelous Designer', 'After Effects'],
    thumbnail: sculptureChrome,
    highRes: sculptureChrome,
    videoUrl: 'https://player.vimeo.com/video/559400874',
    videoLoopUrl: 'https://player.vimeo.com/external/494294132.sd.mp4?s=a7d25e4c0ba64c126ffdc98efb0ad52f89f2575a&profile_id=139&oauth2_token_id=57447761',
    description: 'Dynamic commercial motion study tracking a high-concept running shoe. This video outlines sole cushion mechanics, dual-density responsive fibers, and mesh flexures through fluid camera sweeps and interactive floating component arrays.',
    details: [
      'Dynamic shoe mesh deformation synced with compression physics controllers.',
      'High-detail macro shots outlining porous breathable knit texture normals.',
      'Kinetic motion design tracing explosive sole-to-upper separation layouts.',
      'Vibrant studio lighting presets paired with rapid focus transitions.'
    ]
  },
  {
    id: 'nebula-concept',
    title: 'NEBULA CONCEPT CAR',
    category: 'cgi',
    year: '2026',
    client: 'Nebula Propulsion / Stuttgart',
    role: 'Lead 3D Automotive Artist',
    software: ['Blender', 'Cycles', 'After Effects'],
    thumbnail: crystalIridescent,
    highRes: crystalIridescent,
    videoUrl: 'https://player.vimeo.com/video/394200674',
    videoLoopUrl: 'https://player.vimeo.com/external/394200674.sd.mp4?s=d45c8ad5a5a12efb7cf932c0d576a804a11f2a33&profile_id=139&oauth2_token_id=57447761',
    description: 'An advanced look-development and design project studying the sleek lines of an electric hypercar. Staged in a dimly lit concrete soundstage, the lighting traces the carbon-fiber side panels, the continuous rear red LED band, and raw wheel rims.',
    details: [
      'Multi-layer carbon-fiber car paint shader with dynamic flake and coat roughness.',
      'Studio spot configuration highlighting custom aerodynamic body shapes.',
      'Highly optimized CAD geometry mesh smoothing with flawless panel gaps.',
      'Cinematic color design grading with a bold steel-blue tint.'
    ]
  }
];
