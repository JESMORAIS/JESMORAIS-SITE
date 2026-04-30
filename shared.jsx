// Shared atoms — JESMORAIS, fiel à identidade fornecida.
// Logo "JESMORAIS" e monograma M, são imagens reais da identidade.
// Tipografia: IBM Plex Sans (corpo) + IBM Plex Serif (acentos editoriais).
// Paleta: preto, cinza médio, cinza claro, off-white.

const JM = {
  ink: '#111111',          // preto da paleta
  paper: '#EAE8E2',        // off-white da paleta (4ª faixa)
  paperLight: '#F2F0EA',   // tom mais claro
  gray: '#828280',         // cinza médio (2ª faixa)
  grayLight: '#D5D2CB',    // cinza claro (3ª faixa)
  hairline: 'rgba(17,17,17,0.14)',
};

// Manifesto fiel ao PDF da identidade.
const MANIFESTO_LINES = [
  { t: 'O mercado é uma fase longa,', em: false },
  { t: 'muitas vezes óbvia e sem pausas.', em: false },
];

const MANIFESTO_BODY_PT = `A maioria das marcas corre em linha reta até o ponto final, perdendo o fôlego e a relevância pelo caminho. Nós acreditamos na vírgula. Ela é o sinal visual de que a lógica está prestes a mudar. É o preparo para o "mas", para o "entretanto", para o aprofundamento que o comum não alcança.`;

const MANIFESTO_TAIL_PT = `Estratégia é organizar o pensamento. Branding é ditar o ritmo. Direção de Arte é garantir que, após a pausa, o que vem a seguir seja inesquecível.`;

const MANIFESTO_CLOSE_PT = `Não estamos aqui para encerrar discussões, mas para interromper o óbvio e introduzir o novo.`;

const MANIFESTO_EN = `Most brands run in a straight line to the full stop, losing both breath and relevance on the way. We believe in the comma — the visual sign that logic is about to shift. The preparation for the "but", for the "however", for the depth the ordinary never reaches.`;

const PROJECTS = [
  { idx: '01', client: 'Orla 55',                  category: 'Branding & Direção de Arte',   cat_en: 'Branding & Art Direction', year: '2025', tone: 'warm', image: 'assets/orla55-cover.jpg', awarded: 'Silver A’ Design Award' },
  { idx: '02', client: 'Dinamize Empreendimentos', category: 'Planejamento + Social Media',  cat_en: 'Strategy + Social Media',  year: '2026', tone: 'mid',  image: null },
  { idx: '03', client: 'Casa Tuim',                category: 'Identidade Editorial',         cat_en: 'Editorial Identity',       year: '2025', tone: 'cool', image: null },
  { idx: '04', client: 'Editora Margem',           category: 'Estratégia & Naming',          cat_en: 'Strategy & Naming',        year: '2024', tone: 'paper',image: null },
  { idx: '05', client: 'Companhia Lume',           category: 'Branding',                     cat_en: 'Branding',                 year: '2024', tone: 'dark', image: null },
  { idx: '06', client: 'Vinhos Barra',             category: 'Direção de Arte & Embalagem',  cat_en: 'Art Direction & Packaging',year: '2023', tone: 'warm', image: null },
];

// Striped editorial placeholder no espírito da paleta JESMORAIS.
// Se `image` for passado, usa a foto real ao invés do placeholder.
function PlaceholderImage({ tone = 'mid', vertical = false, style = {}, dense = false, image = null, position = 'center' }) {
  if (image) {
    return (
      <div style={{
        position: 'relative', width: '100%', height: '100%',
        background: '#111',
        overflow: 'hidden', ...style,
      }}>
        <img src={image} alt=""
          style={{
            width: '100%', height: '100%',
            objectFit: 'cover', objectPosition: position,
            display: 'block',
          }} />
      </div>
    );
  }

  const palette = {
    warm:  { bg: '#D5D2CB', stripe: 'rgba(17,17,17,0.05)' },
    cool:  { bg: '#C7C5BF', stripe: 'rgba(17,17,17,0.06)' },
    mid:   { bg: '#828280', stripe: 'rgba(255,255,255,0.05)' },
    paper: { bg: '#EAE8E2', stripe: 'rgba(17,17,17,0.04)' },
    dark:  { bg: '#111111', stripe: 'rgba(255,255,255,0.04)' },
  }[tone] || { bg: '#828280', stripe: 'rgba(17,17,17,0.06)' };

  const stripeAngle = vertical ? '90deg' : '0deg';
  const stripeSize = dense ? 6 : 14;

  return (
    <div style={{
      position: 'relative', width: '100%', height: '100%',
      background: palette.bg,
      backgroundImage: `repeating-linear-gradient(${stripeAngle}, transparent 0, transparent ${stripeSize - 1}px, ${palette.stripe} ${stripeSize - 1}px, ${palette.stripe} ${stripeSize}px)`,
      overflow: 'hidden', ...style,
    }} />
  );
}

// Monograma M, REAL — imagem PNG da identidade. Cursor parallax sutil.
function MonogramComma({ size = '40vw', interactive = true, style = {}, invert = false }) {
  const [tilt, setTilt] = React.useState({ x: 0, y: 0 });
  const ref = React.useRef(null);

  React.useEffect(() => {
    if (!interactive) return;
    const onMove = (e) => {
      if (!ref.current) return;
      const r = ref.current.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = (e.clientX - cx) / window.innerWidth;
      const dy = (e.clientY - cy) / window.innerHeight;
      setTilt({ x: dx * 28, y: dy * 18 });
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [interactive]);

  const sizeStyle = typeof size === 'number'
    ? { width: size, height: size }
    : { width: size, height: size };

  return (
    <div ref={ref} style={{
      ...sizeStyle,
      transform: `translate(${tilt.x}px, ${tilt.y}px)`,
      transition: 'transform 0.7s cubic-bezier(0.2,0.7,0.3,1)',
      pointerEvents: 'none', userSelect: 'none',
      display: 'inline-block',
      ...style,
    }}>
      <img src="assets/monogram-m.png" alt="JESMORAIS — M,"
        style={{
          width: '100%', height: '100%',
          objectFit: 'contain',
          filter: invert ? 'invert(1)' : 'none',
          display: 'block',
        }} />
    </div>
  );
}

// Logotipo JESMORAIS — typeset em Plex Sans pesado condensado para combinar
// com o resto do sistema tipográfico (a fonte original do logo não está
// disponível). Compacto, tracking justo, peso 700.
function Logotype({ height = 16, color = '#111', style = {} }) {
  return (
    <span style={{
      display: 'inline-block',
      fontFamily: '"IBMPlexSansLocal", "IBM Plex Sans", sans-serif',
      fontWeight: 700,
      fontStretch: '78%',
      fontSize: height,
      letterSpacing: '0.02em',
      lineHeight: 1,
      color,
      verticalAlign: 'middle',
      textTransform: 'none',
      ...style,
    }}>JESMORAIS</span>
  );
}

// Hover-reveal underline link.
function EditorialLink({ children, href = '#', onClick, style = {}, accent }) {
  const [hover, setHover] = React.useState(false);
  return (
    <a href={href}
       onClick={onClick}
       onMouseEnter={() => setHover(true)}
       onMouseLeave={() => setHover(false)}
       style={{
         color: accent || JM.ink,
         textDecoration: 'none',
         position: 'relative',
         display: 'inline-block',
         cursor: 'pointer',
         lineHeight: 1.2,
         ...style,
       }}>
      {children}
      <span style={{
        position: 'absolute', left: 0, bottom: -2,
        height: 1, width: '100%', background: 'currentColor',
        transform: hover ? 'scaleX(1)' : 'scaleX(0)',
        transformOrigin: 'left',
        transition: 'transform 0.45s cubic-bezier(0.2,0.7,0.3,1)',
      }} />
    </a>
  );
}

// Imagem-portal: bloco editorial em cor que conduz à página de projetos.
// Se `image` for passado, usa a foto real (com leve overlay para contraste);
// caso contrário, usa um bloco de cor com marca d'água do M,.
function ProjectPortal({
  goToProjects, accent = 'oklch(0.62 0.13 45)',
  width = '100%', height = '100%',
  caption = 'Orla 55', meta = '01 / Branding & Direção de Arte',
  cta = 'ver projetos',
  layout = 'vertical', // 'vertical' | 'horizontal'
  style = {},
  image = null,
  imagePosition = 'center',
  awarded = null,
}) {
  const [hov, setHov] = React.useState(false);
  return (
    <a href="#" onClick={(e) => { e.preventDefault(); goToProjects && goToProjects(); }}
       onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
       style={{
         display: 'block', position: 'relative',
         width, height, textDecoration: 'none', color: 'inherit',
         cursor: 'pointer', overflow: 'hidden',
         ...style,
       }}>
      {/* Imagem real OU bloco de cor */}
      {image ? (
        <div style={{
          position: 'absolute', inset: 0,
          transform: hov ? 'scale(1.04)' : 'scale(1)',
          transition: 'transform 1.2s cubic-bezier(0.2,0.7,0.3,1)',
          overflow: 'hidden',
        }}>
          <img src={image} alt=""
            style={{
              width: '100%', height: '100%',
              objectFit: 'cover', objectPosition: imagePosition,
              display: 'block',
            }} />
          {/* Gradient overlay para legibilidade do texto sobre foto */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(180deg, rgba(0,0,0,0.32) 0%, rgba(0,0,0,0) 38%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)',
          }} />
        </div>
      ) : (
        <>
          <div style={{
            position: 'absolute', inset: 0,
            background: accent,
            backgroundImage: `
              radial-gradient(ellipse at 30% 20%, rgba(255,255,255,0.10), transparent 60%),
              radial-gradient(ellipse at 70% 90%, rgba(0,0,0,0.18), transparent 55%),
              repeating-linear-gradient(0deg, transparent 0, transparent 9px, rgba(0,0,0,0.04) 9px, rgba(0,0,0,0.04) 10px)
            `,
            transform: hov ? 'scale(1.025)' : 'scale(1)',
            transition: 'transform 0.9s cubic-bezier(0.2,0.7,0.3,1)',
          }} />
          <div style={{
            position: 'absolute',
            right: layout === 'vertical' ? -20 : -40,
            bottom: layout === 'vertical' ? -30 : -50,
            width: layout === 'vertical' ? '85%' : '40%',
            height: layout === 'vertical' ? '60%' : '110%',
            opacity: 0.10,
            pointerEvents: 'none',
          }}>
            <img src="assets/monogram-m.png" alt=""
              style={{ width: '100%', height: '100%', objectFit: 'contain', filter: 'invert(1)' }} />
          </div>
        </>
      )}

      {/* Header tag */}
      <div style={{
        position: 'absolute', top: 14, left: 14, right: 14,
        display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
        ...TYPE.caption, color: 'rgba(255,255,255,0.92)',
        textShadow: image ? '0 1px 2px rgba(0,0,0,0.4)' : 'none',
      }}>
        <span>Em destaque</span>
        <span>{meta.split(' / ')[0]}</span>
      </div>

      {/* Selo de prêmio */}
      {awarded && (
        <div style={{
          position: 'absolute',
          top: layout === 'vertical' ? 38 : 38,
          left: 14,
          ...TYPE.caption,
          color: '#fff',
          background: 'rgba(255,255,255,0.14)',
          backdropFilter: 'blur(6px)',
          WebkitBackdropFilter: 'blur(6px)',
          padding: '4px 8px',
          border: '1px solid rgba(255,255,255,0.35)',
          fontSize: 9,
          letterSpacing: 0.8,
        }}>
          ★ {awarded}
        </div>
      )}

      {/* Footer caption + CTA */}
      <div style={{
        position: 'absolute', bottom: 14, left: 14, right: 14,
        color: '#fff',
        textShadow: image ? '0 1px 3px rgba(0,0,0,0.5)' : 'none',
      }}>
        <div style={{
          ...TYPE.display, fontSize: layout === 'vertical' ? 22 : 28,
          fontStretch: '85%', fontWeight: 600,
          marginBottom: 6, textWrap: 'balance',
        }}>
          {caption}<span style={{ fontFamily: '"IBM Plex Serif", serif', fontStyle: 'italic', fontWeight: 600 }}>,</span>
        </div>
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
          ...TYPE.caption, color: 'rgba(255,255,255,0.92)',
        }}>
          <span>{meta.split(' / ')[1] || meta}</span>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            color: '#fff',
          }}>
            <span style={{
              transform: hov ? 'translateX(0)' : 'translateX(-6px)',
              opacity: hov ? 1 : 0.6,
              transition: 'all 0.4s cubic-bezier(0.2,0.7,0.3,1)',
              display: 'inline-block',
            }}>{cta}</span>
            <span style={{
              transform: hov ? 'translateX(6px)' : 'translateX(0)',
              transition: 'transform 0.4s cubic-bezier(0.2,0.7,0.3,1)',
              display: 'inline-block',
            }}>→</span>
          </span>
        </div>
      </div>
    </a>
  );
}

function PageTransition({ pageKey, children }) {
  return (
    <div key={pageKey} style={{
      animation: 'jmFadeIn 0.55s cubic-bezier(0.2,0.7,0.3,1)',
      width: '100%', height: '100%',
    }}>{children}</div>
  );
}

// Tokens tipográficos — Plex Sans para tudo. Display = letra apertada,
// negrito, condensado via font-stretch da Plex variable.
const TYPE = {
  display: {
    fontFamily: '"IBMPlexSansLocal", "IBM Plex Sans", -apple-system, sans-serif',
    fontWeight: 700,
    fontStretch: '85%',
    letterSpacing: '-0.025em',
    lineHeight: 0.95,
  },
  bodySerif: {
    fontFamily: '"IBM Plex Serif", Georgia, serif',
    fontWeight: 400,
    letterSpacing: '-0.005em',
  },
  body: {
    fontFamily: '"IBMPlexSansLocal", "IBM Plex Sans", sans-serif',
    fontWeight: 400,
    letterSpacing: 0,
  },
  caption: {
    fontFamily: '"IBM Plex Mono", ui-monospace, monospace',
    fontSize: 10,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    fontWeight: 400,
  },
};

Object.assign(window, {
  JM, MANIFESTO_BODY_PT, MANIFESTO_TAIL_PT, MANIFESTO_CLOSE_PT, MANIFESTO_EN,
  PROJECTS, TYPE,
  PlaceholderImage, MonogramComma, Logotype, EditorialLink, PageTransition, ProjectPortal,
});
