import { useState, useEffect } from 'react';
import type { MouseEvent } from 'react';
import {
  Phone,
  MessageSquare,
  Truck,
  Layers,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  X,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  Menu,
  Sparkles
} from 'lucide-react';

// Product Catalog Data
interface Product {
  id: string;
  category: 'production' | 'materials' | 'services';
  title: string;
  titleAz: string;
  description: string;
  descriptionAz: string;
  features: string[];
  featuresAz: string[];
  image: string;
  images?: string[];
}

const products: Product[] = [
  {
    id: 'concrete-poles',
    category: 'production',
    title: 'Concrete Poles',
    titleAz: 'Beton Dirəklər',
    description: 'Produced using high-performance 400-grade Norm concrete and premium Russian reinforcement steel.',
    descriptionAz: 'Yüksək dözümlülüyə malik 400 marka Norm betonu və Rusiya istehsalı olan keyfiyyətli armaturdan hazırlanan bağ dirəkləri.',
    features: ['400 Grade Norm Concrete', 'Russian Reinforcement Steel', 'High frost and moisture resistance', 'Lifetime durability for intensive orchards'],
    featuresAz: ['400 Marka Norm Betonu', 'Rusiya Armaturu', 'Şaxtaya və nəmişliyə tam davamlı', 'İntensiv bağlar üçün uzunömürlü dayaq'],
    image: '/images/WhatsApp Image 2026-05-21 at 22.25.37.jpeg',
    images: [
      '/images/WhatsApp Image 2026-05-21 at 22.25.37.jpeg',
      '/images/WhatsApp Image 2026-05-21 at 22.22.00.jpeg',
      '/images/WhatsApp Image 2026-05-21 at 22.20.14.jpeg',
      '/images/IMG_3511.PNG'
    ]
  },
  {
    id: 'anchors',
    category: 'production',
    title: 'Base Anchors',
    titleAz: 'Ankerlər',
    description: 'Metal concrete-buried anchors manufactured in-house to secure terminal poles securely to the ground.',
    descriptionAz: 'Sıra başındakı dayaq dirəklərinin torpağa möhkəm bərkidilməsi və gərginliyə dözməsi üçün istehsal etdiyimiz metal ankerlər.',
    features: ['In-house manufacturing', 'Corrosion-resistant coating', 'Deep burial stabilization', 'Strong tension holding capacity'],
    featuresAz: ['Öz istehsalımız', 'Korroziyaya qarşı qoruyucu qat', 'Dərin basdırılma ilə yüksək stabilizasiya', 'Yüksək gərilməyə qarşı dözümlülük'],
    image: '/images/anker1.png',
    images: [
      '/images/anker1.png',
      '/images/anker.png'
    ]
  },
  {
    id: 'gripple',
    category: 'materials',
    title: 'Gripple Connectors',
    titleAz: 'Gripple Bağlayıcıları',
    description: 'Fast, secure wire tensioning and connecting locks, ensuring easy setup and maintenance.',
    descriptionAz: 'Məftil və trostların asanlıqla birləşdirilməsi və gərilməsini təmin edən orijinal Gripple kilidləri və aksessuarları.',
    features: ['Instant securing mechanism', 'Save up to 75% installation time', 'High load capacity', 'Easy retensioning year after year'],
    featuresAz: ['Saniyələr ərzində gərilmə', 'Quraşdırma vaxtına 75% qənaət', 'Yüksək çəki dözümlülüyü', 'Mütəmadi gərmə imkanı'],
    image: '/images/gripple.png'
  },
  {
    id: 'wire-cables',
    category: 'materials',
    title: 'Galvanized Wire & Cables',
    titleAz: 'Sinklənmiş Məftil və Tros',
    description: 'Premium zinc-coated steel wire and insulated cables designed to withstand heavy crop loads.',
    descriptionAz: 'Ağır məhsul yükünə və küləyə tab gətirə bilən, sinklənmiş korroziyaya davamlı məftillər və izolyasiyalı polad trostlar.',
    features: ['Double zinc coating layer', 'UV insulated cables', 'Low elongation rate', 'Anti-rust property'],
    featuresAz: ['Qalın sink örtüyü', 'UV izolyasiyalı polad trostlar', 'Minimum uzanma əmsalı', 'Paslanmaya qarşı zəmanət'],
    image: '/images/meftil1.jpg',
    images: [
      '/images/meftil1.jpg',
      '/images/sinklenmish meftil.png'
    ]
  },
  {
    id: 'saplings',
    category: 'services',
    title: 'Fruit Saplings',
    titleAz: 'Meyvə Şitilləri və Əkin',
    description: 'Supply of certified, healthy fruit saplings tailored for intensive modern farming, with delivery and planting.',
    descriptionAz: 'Müasir intensiv bağlar üçün yüksək məhsuldarlıqlı meyvə şitillərinin təşkili, sahəyə çatdırılması və əkilməsi.',
    features: ['Disease-free certified saplings', 'Optimized planting logistics', 'Professional soil preparation guidance', 'High survival rate'],
    featuresAz: ['Sertifikatlı sağlam şitillər', 'Sürətli çatdırılma və logistika', 'Sahədə peşəkar əkin işləri', 'Yüksək tutma faizi'],
    image: '/images/shtil.PNG',
    images: [
      '/images/shtil.PNG',
      '/images/shtil1.png',
      '/images/shtil2.png'
    ]
  },
  {
    id: 'pond',
    category: 'services',
    title: 'Pond Construction',
    titleAz: 'Suvarma Gölü Salınması',
    description: 'Excavation and geomembrane insulation of artificial lakes and reservoirs for orchard irrigation systems.',
    descriptionAz: 'Bağ sahəsində su ehtiyatını təmin etmək üçün süni suvarma göllərinin qazılması, izolyasiyası və təhvil verilməsi.',
    features: ['Professional excavation works', 'High-quality geomembrane lining', 'Custom volume calculations', 'Leakage-proof long term guarantee'],
    featuresAz: ['Peşəkar qazıntı işləri', 'Yüksək keyfiyyətli geomembran örtük', 'Həcmə uyğun layihələndirmə', 'Sızmaya qarşı 100% zəmanət'],
    image: '/images/yeni_gol.png',
    images: [
      '/images/yeni_gol.png',
      '/images/gol.png'
    ]
  },
  {
    id: 'fencing',
    category: 'services',
    title: 'Orchard Fencing',
    titleAz: 'Bağ Hasarlanması',
    description: 'Boundary fencing using poles, mesh, and barbed wires to secure your commercial agriculture projects.',
    descriptionAz: 'Bağ sahələrinin kənar təsirlərdən qorunması üçün keyviyyətli beton dirəklər və metal torlarla hasarlanması xidməti.',
    features: ['Sturdy pole foundation', 'Tensioned security mesh', 'Barbed wire additions optional', 'Quick and efficient execution'],
    featuresAz: ['Beton dirəkli möhkəm təməl', 'Gərilmiş metal tor örtüyü', 'İstəyə görə tikanlı məftil əlavəsi', 'Sürətli və səliqəli işçilik'],
    image: '/images/hasar1.png',
    images: [
      '/images/hasar1.png',
      '/images/hasar2.jpg',
      '/images/hasar3.jpg'
    ]
  }
];

// Project Gallery Images
const galleryImages = [
  { url: '/images/WhatsApp Image 2026-05-21 at 22.25.37.jpeg', descAz: 'İstehsal yerimizə hazır yığılmış 400 marka norm beton dirəklər' },
  { url: '/images/WhatsApp Image 2026-05-21 at 22.22.00.jpeg', descAz: 'Bağ sahəsində beton dirəklərin peşəkar basdırılması işi' },
  { url: '/images/WhatsApp Image 2026-05-21 at 22.20.14.jpeg', descAz: 'CIMC mikser maşını ilə beton istehsalı prosesi' },
  { url: '/images/hasar1.png', descAz: 'Bağ sahəsinin beton dirəklər və metal tor ilə hasarlanması' },
  { url: '/images/hasar2.jpg', descAz: 'Hasarlama işinin gedişatı - dirəklərin torpağa basdırılması' },
  { url: '/images/hasar3.jpg', descAz: 'Tamamlanmış bağ hasarı - keyfiyyətli material və işçilik' },
  { url: '/images/meftil1.jpg', descAz: 'Yüksək keyfiyyətli sinklənmiş məftil və polad troslar' },
  { url: '/images/shtil.PNG', descAz: 'İntensiv bağçılıq üçün meyvə şitillərinin əkilməsi işi' },
  { url: '/images/shtil1.png', descAz: 'İntensiv bağçılıq üçün yeşiklərə yığılmış dadlı yastı şaftalı şitilləri' },
  { url: '/images/shtil2.png', descAz: 'Bağ sahəsində əkinə tam hazır vəziyyətdə olan alma şitilləri' },
  { url: '/images/IMG_3511.PNG', descAz: 'Dirəklərin bağ sahəsində peşəkar şəkildə basdırılması və düzülüşü' },
  { url: '/images/IMG_3512.PNG', descAz: 'Bağ sahəsinin hasarlanması və izolyasiya edilmiş trosların çəkilməsi' },
  { url: '/images/anker1.png', descAz: 'İstehsal etdiyimiz yüksək keyfiyyətli metal ankerlər' },
  { url: '/images/gripple.png', descAz: 'Orijinal Gripple bağlayıcıları və gərmə kilidləri' },
  { url: '/images/WhatsApp Image 2026-05-16 at 16.17.45.jpeg', descAz: 'Əkin şitillərinin qurulması və şitillərin əkilməsi işləri' },
  { url: '/images/yeni_gol.png', descAz: 'Suvarma üçün xüsusi geomembran izolyasiyalı süni gölün salınması' }
];

function ProductCard({ product }: { product: Product }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const images = product.images || [product.image];

  const handleNext = (e: MouseEvent) => {
    e.stopPropagation();
    setCurrentIdx((prev) => (prev + 1) % images.length);
  };

  const handlePrev = (e: MouseEvent) => {
    e.stopPropagation();
    setCurrentIdx((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div
      className="glass-panel glass-panel-hover glow-card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        height: '100%',
        borderRadius: '16px'
      }}
    >
      <div style={{ position: 'relative', height: '220px', overflow: 'hidden' }}>
        <img
          src={images[currentIdx]}
          alt={product.titleAz}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.5s ease'
          }}
          onMouseOver={e => e.currentTarget.style.transform = 'scale(1.08)'}
          onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
        />
        
        {images.length > 1 && (
          <>
            {/* Left Button */}
            <button
              onClick={handlePrev}
              style={{
                position: 'absolute',
                left: '8px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'rgba(9, 13, 22, 0.6)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '50%',
                width: '32px',
                height: '32px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: 'white',
                zIndex: 2,
                transition: 'background 0.2s'
              }}
              className="product-carousel-btn"
            >
              <ChevronLeft size={16} />
            </button>

            {/* Right Button */}
            <button
              onClick={handleNext}
              style={{
                position: 'absolute',
                right: '8px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'rgba(9, 13, 22, 0.6)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '50%',
                width: '32px',
                height: '32px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: 'white',
                zIndex: 2,
                transition: 'background 0.2s'
              }}
              className="product-carousel-btn"
            >
              <ChevronRight size={16} />
            </button>

            {/* Dot Indicators */}
            <div
              style={{
                position: 'absolute',
                bottom: '12px',
                left: '50%',
                transform: 'translateX(-50%)',
                display: 'flex',
                gap: '6px',
                zIndex: 2,
                background: 'rgba(9, 13, 22, 0.5)',
                padding: '4px 8px',
                borderRadius: '10px'
              }}
            >
              {images.map((_, idx) => (
                <span
                  key={idx}
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentIdx(idx);
                  }}
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    background: idx === currentIdx ? 'var(--accent)' : 'rgba(255,255,255,0.4)',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                />
              ))}
            </div>
          </>
        )}

        <div style={{ position: 'absolute', top: '12px', left: '12px', zIndex: 1 }}>
          <span className="badge">
            {product.category === 'production' ? 'İstehsalat' : product.category === 'materials' ? 'Material' : 'Sahə Xidməti'}
          </span>
        </div>
      </div>

      <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        <h3 style={{ fontSize: '1.25rem', color: '#fff', marginBottom: '12px' }}>{product.titleAz}</h3>
        <p style={{ fontSize: '0.9rem', lineHeight: 1.5, marginBottom: '20px', flexGrow: 1 }}>
          {product.descriptionAz}
        </p>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '16px' }}>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {product.featuresAz.map((f, i) => (
              <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                <CheckCircle2 size={12} color="var(--primary)" style={{ flexShrink: 0 }} />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState<'all' | 'production' | 'materials' | 'services'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Parallax Scroll State
  const [scrollY, setScrollY] = useState(0);

  // Handle Scroll for Parallax
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleWhatsAppContact = () => {
    const phoneNumber = '+994559975577';
    const cleanNumber = phoneNumber.replace(/[\s+]/g, '');
    const message = `Salam! "Aqro Dirək" saytındakı kataloqunuzu nəzərdən keçirdim. Bağ layihəm üçün beton dirəklər və digər xidmətlərlə bağlı ətraflı məlumat almaq istəyirəm.`;
    const encodedText = encodeURIComponent(message);
    window.open(`https://wa.me/${cleanNumber}?text=${encodedText}`, '_blank');
  };

  const filteredProducts = activeTab === 'all'
    ? products
    : products.filter(p => p.category === activeTab);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const navigateLightbox = (direction: 'next' | 'prev') => {
    if (lightboxIndex === null) return;
    if (direction === 'next') {
      setLightboxIndex((lightboxIndex + 1) % galleryImages.length);
    } else {
      setLightboxIndex((lightboxIndex - 1 + galleryImages.length) % galleryImages.length);
    }
  };

  // Close light box on Esc key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') navigateLightbox('next');
      if (e.key === 'ArrowLeft') navigateLightbox('prev');
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>

      {/* Background Parallax Elements */}
      <div className="parallax-bg">
        <div
          className="parallax-shape shape-1"
          style={{ transform: `translateY(${scrollY * 0.15}px)` }}
        />
        <div
          className="parallax-shape shape-2"
          style={{ transform: `translateY(${scrollY * -0.08}px)` }}
        />
        <div
          className="parallax-shape shape-3"
          style={{ transform: `translateY(${scrollY * 0.05}px)` }}
        />
      </div>

      {/* Glassmorphic Navbar */}
      <header className="glass-panel" style={{
        position: 'sticky',
        top: '16px',
        zIndex: 100,
        margin: '16px auto',
        width: 'calc(100% - 32px)',
        maxWidth: '1200px',
        borderRadius: '16px',
        padding: '12px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.3)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              width: '76px',
              height: '76px',
              borderRadius: '20px',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: '#ffffff',
              boxShadow: '0 6px 24px rgba(0, 0, 0, 0.25), 0 0 20px rgba(163, 230, 53, 0.15)',
              border: '2px solid rgba(163, 230, 53, 0.4)',
              padding: '4px'
            }}
            className="logo-container"
          >
            <img
              src="/images/agro_logo.PNG"
              alt="Aqro Dirək"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: 'scale(1.65)',
                borderRadius: '12px'
              }}
            />
          </div>
          <div>
            <span style={{
              fontFamily: 'var(--font-heading)',
              fontWeight: 800,
              fontSize: '1.6rem',
              letterSpacing: '-0.5px',
              background: 'linear-gradient(to right, #ffffff, #a3e635)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              AQRO DİRƏK
            </span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav style={{ display: 'none' }} className="md-flex-nav">
          <ul style={{ display: 'flex', listStyle: 'none', gap: '32px' }}>
            <li><a href="#about" className="nav-link">Haqqımızda</a></li>
            <li><a href="#catalog" className="nav-link">Məhsullar</a></li>
            <li><a href="#gallery" className="nav-link">Qalereya</a></li>
            <li><a href="#contact" className="nav-link">Əlaqə</a></li>
          </ul>
        </nav>

        {/* Navigation Contact & Menu Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <a
            href="tel:+994559975577"
            className="btn-secondary md-inline-flex"
            style={{
              padding: '8px 16px',
              fontSize: '0.9rem',
              display: 'none'
            }}
          >
            <Phone size={14} color="var(--accent)" />
            +994 55 997 55 77
          </a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-light)',
              cursor: 'pointer',
              display: 'block'
            }}
            className="md-hidden-toggle"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* CSS style injectors for custom responsive styles not easily written inline */}
      <style>{`
        .md-flex-nav { display: none; }
        .md-inline-flex { display: none; }
        @media (min-width: 768px) {
          .md-flex-nav { display: block !important; }
          .md-inline-flex { display: inline-flex !important; }
          .md-hidden-toggle { display: none !important; }
        }
        .nav-link {
          color: var(--text-muted);
          text-decoration: none;
          font-weight: 500;
          font-size: 0.95rem;
          transition: color 0.3s ease;
          position: relative;
        }
        .nav-link:hover {
          color: var(--text-light);
        }
        .nav-link:hover::after {
          width: 100%;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--accent);
          transition: width 0.3s ease;
        }
        .text-glow {
          text-shadow: 0 0 20px rgba(255,255,255,0.1);
        }
        .gradient-text-gold {
          background: linear-gradient(135deg, #ffffff 0%, var(--accent) 100%);
          -webkit-background-clip: text;
          -webkit-text-fillColor: transparent;
        }
        .gradient-text-green {
          background: linear-gradient(135deg, #a3e635 0%, #15803d 100%);
          -webkit-background-clip: text;
          -webkit-text-fillColor: transparent;
        }
        .gallery-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(9, 13, 22, 0.7);
          opacity: 0;
          transition: opacity 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .gallery-item:hover .gallery-overlay {
          opacity: 1;
        }
        .logo-container {
          transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.3s ease;
        }
        .logo-container:hover {
          transform: scale(1.08) rotate(1deg);
          box-shadow: 0 8px 32px rgba(163, 230, 53, 0.3), 0 0 25px rgba(163, 230, 53, 0.25) !important;
        }
        .product-carousel-btn {
          opacity: 0;
          transition: opacity 0.3s ease, background 0.2s ease, transform 0.2s ease;
        }
        .glow-card:hover .product-carousel-btn {
          opacity: 1;
        }
        @media (max-width: 768px) {
          .product-carousel-btn {
            opacity: 0.8 !important;
          }
        }
      `}</style>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div style={{
          position: 'fixed',
          top: '90px',
          left: '16px',
          right: '16px',
          zIndex: 99,
          borderRadius: '16px',
          padding: '24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px'
        }} className="glass-panel">
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <li><a href="#about" onClick={() => setMobileMenuOpen(false)} style={{ display: 'block', textDecoration: 'none', color: '#fff', fontSize: '1.1rem', fontWeight: 500 }}>Haqqımızda</a></li>
            <li><a href="#catalog" onClick={() => setMobileMenuOpen(false)} style={{ display: 'block', textDecoration: 'none', color: '#fff', fontSize: '1.1rem', fontWeight: 500 }}>Məhsullar</a></li>
            <li><a href="#gallery" onClick={() => setMobileMenuOpen(false)} style={{ display: 'block', textDecoration: 'none', color: '#fff', fontSize: '1.1rem', fontWeight: 500 }}>Qalereya</a></li>
            <li><a href="#contact" onClick={() => setMobileMenuOpen(false)} style={{ display: 'block', textDecoration: 'none', color: '#fff', fontSize: '1.1rem', fontWeight: 500 }}>Əlaqə</a></li>
          </ul>
          <hr style={{ borderColor: 'rgba(255,255,255,0.08)' }} />
          <a href="tel:+994559975577" className="btn-primary" style={{ justifyContent: 'center' }}>
            <Phone size={16} />
            +994 55 997 55 77
          </a>
        </div>
      )}

      {/* Hero Section */}
      <section style={{
        position: 'relative',
        padding: '80px 0 100px 0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden'
      }}>
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ textAlign: 'center', maxWidth: '850px', margin: '0 auto' }}>

            {/* Glowing Brand Tagline */}
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 16px', borderRadius: '9999px', background: 'rgba(21, 128, 61, 0.1)', border: '1px solid rgba(21, 128, 61, 0.3)', marginBottom: '24px' }}>
              <Sparkles size={16} color="var(--accent)" />
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-light)', letterSpacing: '1px', textTransform: 'uppercase' }}>
                PROFESSİONAL BAĞÇILIQ SİSTEMLƏRİ
              </span>
            </div>

            <h1 style={{
              fontSize: 'calc(2.5rem + 2.5vw)',
              lineHeight: '1.15',
              fontWeight: 800,
              marginBottom: '24px',
              color: '#ffffff'
            }}>
              İntensiv Bağlar Üçün <br />
              <span className="gradient-text-green">Möhkəm Beton Dirəklər</span>
            </h1>

            <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '40px', lineHeight: 1.6 }}>
              Şitil, hasar, göl qazıntısı, basdırılma və logistika daxil olmaqla hər şey.
            </p>

            {/* Quality USP Grid */}
            <div className="grid-3" style={{ maxWidth: '700px', margin: '0 auto 48px auto', gap: '16px' }}>
              <div className="glass-panel" style={{ padding: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                <ShieldCheck size={28} color="var(--accent)" />
                <h4 style={{ fontSize: '1rem', color: '#fff' }}>400 Marka Beton</h4>
                <p style={{ fontSize: '0.8rem', textAlign: 'center' }}>Norm firmasının yüksək keyfiyyətli sement markası ilə tökülür</p>
              </div>

              <div className="glass-panel" style={{ padding: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                <Layers size={28} color="var(--accent)" />
                <h4 style={{ fontSize: '1rem', color: '#fff' }}>Rus Armaturu</h4>
                <p style={{ fontSize: '0.8rem', textAlign: 'center' }}>Daxili karkasda yalnız idxal rus poladından istifadə</p>
              </div>

              <div className="glass-panel" style={{ padding: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                <Truck size={28} color="var(--accent)" />
                <h4 style={{ fontSize: '1rem', color: '#fff' }}>Açar Təhvil</h4>
                <p style={{ fontSize: '0.8rem', textAlign: 'center' }}>İstehsal, sahəyə çatdırılma və basdırılma bir ünvanda</p>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', justifyContent: 'center' }}>
              <a href="#catalog" className="btn-primary">
                Kataloqa Baxın
                <ArrowRight size={18} />
              </a>
              <button onClick={handleWhatsAppContact} className="btn-secondary">
                Bizimlə Əlaqə
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* Company Process Banner / Counter */}
      <section id="about" style={{ padding: '60px 0', background: 'rgba(9, 13, 22, 0.4)', borderTop: '1px solid rgba(255, 255, 255, 0.03)', borderBottom: '1px solid rgba(255, 255, 255, 0.03)' }}>
        <div className="container">
          <div className="grid-4" style={{ gap: '24px' }}>

            <div style={{ textAlign: 'center' }}>
              <h2 style={{ fontSize: '2.5rem', color: 'var(--accent)', marginBottom: '8px' }}>400</h2>
              <h4 style={{ color: '#fff', fontSize: '1.1rem', marginBottom: '8px' }}>Norm Markası</h4>
              <p style={{ fontSize: '0.85rem' }}>İstifadə edilən yüksək dözümlülük sinfinə malik sement standartı</p>
            </div>

            <div style={{ textAlign: 'center' }}>
              <h2 style={{ fontSize: '2.5rem', color: 'var(--accent)', marginBottom: '8px' }}>100%</h2>
              <h4 style={{ color: '#fff', fontSize: '1.1rem', marginBottom: '8px' }}>Rusiya Poladı</h4>
              <p style={{ fontSize: '0.85rem' }}>Daxili karkasda əyilməyə və qırılmaya davamlı rus armaturu</p>
            </div>

            <div style={{ textAlign: 'center' }}>
              <h2 style={{ fontSize: '2.5rem', color: 'var(--accent)', marginBottom: '8px' }}>A-Z</h2>
              <h4 style={{ color: '#fff', fontSize: '1.1rem', marginBottom: '8px' }}>Kompleks Həllər</h4>
              <p style={{ fontSize: '0.85rem' }}>Şitil, hasar, göl qazıntısı, basdırılma və logistika daxil olmaqla hər şey</p>
            </div>

            <div style={{ textAlign: 'center' }}>
              <h2 style={{ fontSize: '2.5rem', color: 'var(--accent)', marginBottom: '8px' }}>+994</h2>
              <h4 style={{ color: '#fff', fontSize: '1.1rem', marginBottom: '8px' }}>Sürətli Dəstək</h4>
              <p style={{ fontSize: '0.85rem' }}>Azərbaycanın hər bir nöqtəsinə sifarişlərin çatdırılması və qurulması</p>
            </div>

          </div>
        </div>
      </section>

      {/* Catalog Section */}
      <section id="catalog" style={{ padding: '100px 0' }}>
        <div className="container">

          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 style={{ fontSize: '2.2rem', color: '#fff', marginBottom: '16px' }}>Kataloq və Xidmətlərimiz</h2>
            <p style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.05rem' }}>
              İstehsal etdiyimiz yüksək keyfiyyətli məhsulları və təklif etdiyimiz peşəkar bağçılıq xidmətlərini araşdırın.
            </p>

            {/* Filter Tabs */}
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: '10px',
              marginTop: '32px'
            }}>
              {[
                { key: 'all', label: 'Bütün Kateqoriyalar' },
                { key: 'production', label: 'İstehsalat' },
                { key: 'materials', label: 'Materiallar & Aksessuarlar' },
                { key: 'services', label: 'Quraşdırma & Quruculuq' }
              ].map(tab => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key as any)}
                  className="glass-panel"
                  style={{
                    padding: '8px 20px',
                    borderRadius: '30px',
                    border: activeTab === tab.key ? '1px solid var(--accent)' : '1px solid rgba(255, 255, 255, 0.08)',
                    background: activeTab === tab.key ? 'rgba(234, 179, 8, 0.15)' : 'var(--glass-bg)',
                    color: activeTab === tab.key ? 'var(--accent)' : 'var(--text-muted)',
                    cursor: 'pointer',
                    fontWeight: 600,
                    fontSize: '0.9rem',
                    transition: 'all 0.3s ease'
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Grid Products */}
          <div className="grid-3" style={{ gap: '30px' }}>
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

        </div>
      </section>


      {/* Photo Gallery Section */}
      <section id="gallery" style={{ padding: '100px 0' }}>
        <div className="container">

          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 style={{ fontSize: '2.2rem', color: '#fff', marginBottom: '16px' }}>Layihələrimiz və İstehsalat Qalereyası</h2>
            <p style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.05rem' }}>
              İstehsal etdiyimiz direkləri, sahədə quraşdırdığımız bağ dayaqlarını və hasarlama işlərini real fotoşəkillərlə nəzərdən keçirin.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '20px'
          }}>
            {galleryImages.map((image, index) => (
              <div
                key={index}
                onClick={() => openLightbox(index)}
                className="glass-panel gallery-item"
                style={{
                  height: '240px',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  position: 'relative',
                  cursor: 'pointer',
                  border: '1px solid rgba(255,255,255,0.06)'
                }}
              >
                <img
                  src={image.url}
                  alt={image.descAz}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.4s'
                  }}
                  onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
                  onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
                />
                <div className="gallery-overlay">
                  <div style={{
                    background: 'rgba(9, 13, 22, 0.85)',
                    padding: '10px 14px',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    border: '1px solid rgba(255,255,255,0.1)',
                    maxWidth: '85%'
                  }}>
                    <Maximize2 size={16} color="var(--accent)" />
                    <span style={{ fontSize: '0.8rem', color: 'white', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Böyüt</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(5, 7, 12, 0.95)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          zIndex: 999,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px'
        }}>
          {/* Close button */}
          <button
            onClick={closeLightbox}
            style={{
              position: 'absolute',
              top: '24px',
              right: '24px',
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '50%',
              width: '44px',
              height: '44px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'white',
              transition: 'background 0.3s'
            }}
            onMouseOver={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
            onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
          >
            <X size={24} />
          </button>

          {/* Navigation left */}
          <button
            onClick={() => navigateLightbox('prev')}
            style={{
              position: 'absolute',
              left: '24px',
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '50%',
              width: '48px',
              height: '48px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'white',
              transition: 'background 0.3s'
            }}
            onMouseOver={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
            onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
          >
            <ChevronLeft size={28} />
          </button>

          {/* Image display */}
          <div style={{
            maxWidth: '1000px',
            maxHeight: '75vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative'
          }}>
            <img
              src={galleryImages[lightboxIndex].url}
              alt={galleryImages[lightboxIndex].descAz}
              style={{
                maxWidth: '100%',
                maxHeight: '75vh',
                objectFit: 'contain',
                borderRadius: '8px',
                boxShadow: '0 10px 40px rgba(0,0,0,0.8)'
              }}
            />
          </div>

          {/* Image Description Text */}
          <div style={{
            marginTop: '20px',
            textAlign: 'center',
            maxWidth: '600px',
            color: 'var(--text-light)',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.08)',
            padding: '12px 24px',
            borderRadius: '8px',
            fontSize: '0.95rem'
          }}>
            {galleryImages[lightboxIndex].descAz}
          </div>

          {/* Navigation right */}
          <button
            onClick={() => navigateLightbox('next')}
            style={{
              position: 'absolute',
              right: '24px',
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '50%',
              width: '48px',
              height: '48px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'white',
              transition: 'background 0.3s'
            }}
            onMouseOver={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
            onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
          >
            <ChevronRight size={28} />
          </button>

          {/* Image Counter indicator */}
          <div style={{
            position: 'absolute',
            bottom: '24px',
            color: 'var(--text-muted)',
            fontSize: '0.85rem'
          }}>
            {lightboxIndex + 1} / {galleryImages.length}
          </div>
        </div>
      )}

      {/* Compare Info / Why Us */}
      <section style={{ padding: '80px 0', background: 'rgba(9, 13, 22, 0.3)', borderTop: '1px solid rgba(255, 255, 255, 0.02)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 style={{ fontSize: '2.2rem', color: '#fff', marginBottom: '16px' }}>Biz Niyə Fərqliyik?</h2>
            <p style={{ maxWidth: '600px', margin: '0 auto' }}>
              İstehsal etdiyimiz direklərdə yalnız ən keyfiyyətli xammal materiallarından və dəqiq mühəndislikdən istifadə edirik.
            </p>
          </div>

          <div className="grid-2">

            <div className="glass-panel" style={{ padding: '32px', borderLeft: '4px solid var(--primary)' }}>
              <h3 style={{ color: '#fff', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckCircle2 color="var(--primary)" />
                Aqro Dirək Beton Dirəkləri
              </h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <li style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <strong style={{ color: '#fff', fontSize: '0.95rem' }}>Norm 400 Marka Beton</strong>
                  <span style={{ fontSize: '0.85rem' }}>Yüksək dözümlülük sinfinə malik xüsusi reseptli beton qarışığı.</span>
                </li>
                <li style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <strong style={{ color: '#fff', fontSize: '0.95rem' }}>Orijinal Rusiya İdxal Armaturu</strong>
                  <span style={{ fontSize: '0.85rem' }}>Dirəklərin içində yüksək dərəcəli dartılmaya dözən metal karkas.</span>
                </li>
                <li style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <strong style={{ color: '#fff', fontSize: '0.95rem' }}>Vibrasiyalı Sıxlaşdırılma</strong>
                  <span style={{ fontSize: '0.85rem' }}>Tökmə zamanı betonun vibrasiya edilərək daxili boşluqlarının tam aradan qaldırılması.</span>
                </li>
              </ul>
            </div>

            <div className="glass-panel" style={{ padding: '32px', borderLeft: '4px solid #ef4444', opacity: 0.85 }}>
              <h3 style={{ color: '#fff', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <X color="#ef4444" />
                Sıravi / Standart Beton Dirəklər
              </h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <li style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <strong style={{ color: 'var(--text-light)', fontSize: '0.95rem' }}>Aşağı Markalı Sement</strong>
                  <span style={{ fontSize: '0.85rem' }}>Daha ucuz sement növləri. Zamanla yağış və şaxtada ovulub tökülür.</span>
                </li>
                <li style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <strong style={{ color: 'var(--text-light)', fontSize: '0.95rem' }}>Standart Məftil / Ucuz Armatur</strong>
                  <span style={{ fontSize: '0.85rem' }}>Ağır yük və gərilmələrə dözməyib sahədə ortadan tez qırılır.</span>
                </li>
                <li style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <strong style={{ color: 'var(--text-light)', fontSize: '0.95rem' }}>Adi Tökmə Metodu</strong>
                  <span style={{ fontSize: '0.85rem' }}>İçərisində qalan hava boşluqları səbəbindən zəif zərbələrdə belə sınma riski yüksəkdir.</span>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" style={{ padding: '100px 0', background: 'rgba(9, 13, 22, 0.6)' }}>
        <div className="container">

          <div className="glass-panel" style={{ padding: '48px', border: '1px solid rgba(255,255,255,0.08)' }}>
            <div className="grid-2" style={{ gap: '40px', alignItems: 'center' }}>

              <div>
                <span className="badge" style={{ marginBottom: '16px' }}>Əlaqə</span>
                <h2 style={{ fontSize: '2.5rem', color: '#fff', marginBottom: '20px' }}>Bizimlə Əlaqə Saxlayın</h2>
                <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', marginBottom: '32px', lineHeight: 1.6 }}>
                  Sifarişlərin qəbulu, yerində ölçülərin götürülməsi və layihələndirilməsi üçün birbaşa zəng edə və ya WhatsApp vasitəsilə yaza bilərsiniz. Sosial şəbəkədə bizi izləməyi unutmayın!
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <a
                    href="tel:+994559975577"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '16px',
                      textDecoration: 'none',
                      color: '#fff',
                      fontSize: '1.2rem',
                      fontWeight: 600,
                      transition: 'color 0.3s'
                    }}
                    onMouseOver={e => e.currentTarget.style.color = 'var(--accent)'}
                    onMouseOut={e => e.currentTarget.style.color = '#fff'}
                  >
                    <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', width: '50px', height: '50px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Phone size={20} color="var(--accent)" />
                    </div>
                    <span>+994 55 997 55 77</span>
                  </a>

                  <a
                    href="https://wa.me/994559975577"
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '16px',
                      textDecoration: 'none',
                      color: '#fff',
                      fontSize: '1.2rem',
                      fontWeight: 600,
                      transition: 'color 0.3s'
                    }}
                    onMouseOver={e => e.currentTarget.style.color = '#25d366'}
                    onMouseOut={e => e.currentTarget.style.color = '#fff'}
                  >
                    <div style={{ background: 'rgba(37, 211, 102, 0.1)', border: '1px solid rgba(37, 211, 102, 0.3)', width: '50px', height: '50px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <MessageSquare size={20} color="#25d366" />
                    </div>
                    <span>WhatsApp ilə yaz</span>
                  </a>

                  <a
                    href="https://www.tiktok.com/@aqro.direk?lang=en"
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '16px',
                      textDecoration: 'none',
                      color: '#fff',
                      fontSize: '1.2rem',
                      fontWeight: 600,
                      transition: 'color 0.3s'
                    }}
                    onMouseOver={e => e.currentTarget.style.color = '#fe2c55'}
                    onMouseOut={e => e.currentTarget.style.color = '#fff'}
                  >
                    <div style={{ background: 'rgba(254, 44, 85, 0.1)', border: '1px solid rgba(254, 44, 85, 0.3)', width: '50px', height: '50px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {/* TikTok icon representation */}
                      <Sparkles size={20} color="#fe2c55" />
                    </div>
                    <span>TikTok Səhifəmiz</span>
                  </a>
                </div>
              </div>

              {/* Dynamic map or office detail glass panel */}
              <div className="glass-panel" style={{ padding: '32px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                <h3 style={{ color: '#fff', marginBottom: '16px' }}>Bizimlə Əməkdaşlıq</h3>
                <p style={{ fontSize: '0.9rem', marginBottom: '24px', lineHeight: 1.6 }}>
                  Sifariş edilən beton dirəklər və digər tikinti aksessuarları birbaşa istehsalat yerimizdən yüklənilərək sahənizə gətirilir. Logistika və çatdırılma marşrutu sahənin yerləşdiyi rayon və topoqrafik çətinliyə əsasən hesablanır.
                </p>
                <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                    <CheckCircle2 size={16} color="var(--primary)" />
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>Bütün rayonlara çatdırılma mövcuddur</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                    <CheckCircle2 size={16} color="var(--primary)" />
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>Sahədə zəmanətli quraşdırılma və basdırılma</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <CheckCircle2 size={16} color="var(--primary)" />
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>Şitillərin düzgün basdırılması üzrə məsləhətçi dəstəyi</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer style={{
        marginTop: 'auto',
        background: 'var(--bg-darker)',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        padding: '40px 0',
        color: 'var(--text-muted)',
        fontSize: '0.9rem'
      }}>
        <div className="container" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{
              width: '68px',
              height: '68px',
              borderRadius: '16px',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: '#ffffff',
              boxShadow: '0 4px 16px rgba(0, 0, 0, 0.2)',
              border: '1.5px solid rgba(163, 230, 53, 0.3)',
              padding: '3px'
            }}>
              <img
                src="/images/agro_logo.PNG"
                alt="Aqro Dirək"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transform: 'scale(1.65)',
                  borderRadius: '10px'
                }}
              />
            </div>
            <span>
              <strong>Aqro Dirək LLC</strong> © {new Date().getFullYear()}. Bütün hüquqlar qorunur.
            </span>
          </div>
          <div style={{ display: 'flex', gap: '24px' }}>
            <a href="#about" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Haqqımızda</a>
            <a href="#catalog" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Məhsullar</a>
            <a href="#gallery" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Qalereya</a>
          </div>
          <div>
            Telefon & WhatsApp: <span style={{ color: '#fff' }}>+994 55 997 55 77</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
