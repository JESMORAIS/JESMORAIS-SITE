// Direção A — Silêncio editorial
// Logo "JESMORAIS" no nav. M, monumental ocupa o lado direito do hero.
// Manifesto fiel em coluna inferior-esquerda. Nav minimal top-right.

function DirA({ page, setPage, dark = false, accent = 'oklch(0.62 0.13 45)' }) {
  const ink = dark ? JM.paper : JM.ink;
  const paper = dark ? JM.ink : JM.paper;
  const gray = dark ? '#A8A8A4' : JM.gray;
  const hairline = dark ? 'rgba(234,232,226,0.16)' : JM.hairline;

  return (
    <div style={{
      width: '100%', height: '100%',
      background: paper, color: ink,
      fontFamily: '"IBMPlexSansLocal", "IBM Plex Sans", sans-serif',
      position: 'relative', overflow: 'hidden',
    }}>
      <DirANav page={page} setPage={setPage} ink={ink} gray={gray} />
      <PageTransition pageKey={page}>
        {page === 'home' && <DirAHome ink={ink} paper={paper} gray={gray} hairline={hairline} dark={dark} accent={accent} setPage={setPage} />}
        {page === 'projects' && <DirAProjects ink={ink} paper={paper} gray={gray} hairline={hairline} />}
        {page === 'contact' && <DirAContact ink={ink} paper={paper} gray={gray} hairline={hairline} dark={dark} />}
      </PageTransition>
      <DirAFooter ink={ink} gray={gray} hairline={hairline} />
    </div>
  );
}

function DirANav({ page, setPage, ink, gray }) {
  const items = [
    { id: 'home', label: 'Home' },
    { id: 'projects', label: 'Projetos' },
    { id: 'contact', label: 'Contato' },
  ];
  return (
    <nav style={{
      position: 'absolute', top: 32, left: 0, right: 0,
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '0 48px', zIndex: 10,
      fontSize: 13,
    }}>
      <a href="#" onClick={(e) => { e.preventDefault(); setPage('home'); }}
         style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}>
        <Logotype height={16} color={ink} />
      </a>
      <div style={{ display: 'flex', gap: 36 }}>
        {items.map((it) => (
          <a key={it.id} href="#"
             onClick={(e) => { e.preventDefault(); setPage(it.id); }}
             style={{
               color: page === it.id ? ink : gray,
               textDecoration: 'none', position: 'relative', paddingBottom: 4,
               cursor: 'pointer', transition: 'color 0.3s',
               fontFamily: '"IBMPlexSansLocal", sans-serif',
               fontWeight: page === it.id ? 500 : 400,
               letterSpacing: 0.2,
             }}>
            {it.label}
            {page === it.id && <span style={{
              position: 'absolute', left: 0, right: 0, bottom: 0,
              height: 1, background: ink,
            }} />}
          </a>
        ))}
      </div>
    </nav>
  );
}

function DirAFooter({ ink, gray }) {
  return (
    <div style={{
      position: 'absolute', bottom: 24, left: 48, right: 48,
      display: 'flex', justifyContent: 'space-between',
      ...TYPE.caption, color: gray, zIndex: 5,
    }}>
      <span>Estúdio · Santa Catarina, atende Brasil</span>
      <span>© MMXXVI — Todos os silêncios reservados</span>
      <span>@jesmorais</span>
    </div>
  );
}

// HOME — A
function DirAHome({ ink, gray, hairline, dark, accent, setPage }) {
  return (
    <div style={{ position: 'absolute', inset: 0, padding: '0 48px' }}>
      {/* M, monumental */}
      <div style={{
        position: 'absolute', right: '24vw', top: '50%',
        transform: 'translateY(-52%)', zIndex: 1,
      }}>
        <MonogramComma size="42vw" invert={dark} />
      </div>

      {/* tag superior esquerdo */}
      <div style={{
        position: 'absolute', top: 110, left: 48,
        ...TYPE.caption, color: gray, zIndex: 5,
      }}>
        <div>Estratégia<span style={{ margin: '0 10px', opacity: 0.4 }}>/</span>Branding<span style={{ margin: '0 10px', opacity: 0.4 }}>/</span>Direção de Arte</div>
        <div style={{ marginTop: 6, opacity: 0.6 }}>Strategy<span style={{ margin: '0 10px', opacity: 0.4 }}>/</span>Branding<span style={{ margin: '0 10px', opacity: 0.4 }}>/</span>Art Direction</div>
      </div>

      {/* índice topo direito */}
      <div style={{
        position: 'absolute', top: 110, right: 48,
        ...TYPE.caption, color: gray, textAlign: 'right', zIndex: 5,
      }}>
        <div>Índice — 01</div>
        <div style={{ marginTop: 6, opacity: 0.65 }}>Manifesto</div>
      </div>

      {/* Manifesto — coluna inferior esquerda */}
      <div style={{
        position: 'absolute', left: 48, bottom: 80,
        maxWidth: 380, zIndex: 5,
      }}>
        <div style={{
          ...TYPE.display, fontSize: 26, lineHeight: 1.18,
          color: ink, marginBottom: 18, textWrap: 'pretty',
        }}>
          O mercado é uma fase longa<span style={{ fontFamily: '"IBM Plex Serif", serif', fontStyle: 'italic', fontWeight: 500 }}>,</span><br/>
          muitas vezes óbvia<br/>
          e sem pausas.
        </div>
        <div style={{
          ...TYPE.body, fontSize: 12.5, lineHeight: 1.55,
          color: ink, opacity: 0.78, maxWidth: 360,
          textWrap: 'pretty',
        }}>
          {MANIFESTO_BODY_PT}
        </div>
        <div style={{
          marginTop: 14,
          ...TYPE.body, fontSize: 11.5, lineHeight: 1.55,
          color: gray, fontStyle: 'italic', maxWidth: 340,
          textWrap: 'pretty',
        }}>
          {MANIFESTO_EN}
        </div>
      </div>

      {/* Imagem-portal: foto real do projeto premiado Orla 55 que conduz à página de projetos */}
      <div style={{
        position: 'absolute', bottom: 70, right: 48,
        width: 240, height: 320, zIndex: 6,
      }}>
        <div style={{ ...TYPE.caption, color: gray, marginBottom: 10, textAlign: 'left' }}>
          Em destaque · Featured
        </div>
        <ProjectPortal
          goToProjects={() => setPage('projects')}
          accent={accent}
          width="100%" height="calc(100% - 22px)"
          caption="Orla 55"
          meta="01 / Branding & Direção de Arte"
          cta="ver projetos"
          layout="vertical"
          image="assets/orla55-cover.jpg"
          imagePosition="center 30%"
          awarded="Silver A’ Design Award"
        />
      </div>
    </div>
  );
}

// PROJECTS — A — grid editorial assimétrico
function DirAProjects({ ink, paper, gray, hairline }) {
  const [hovered, setHovered] = React.useState(null);
  const layout = [
    { ...PROJECTS[0], col: [1, 5], row: [1, 7] },
    { ...PROJECTS[1], col: [6, 12], row: [1, 5] },
    { ...PROJECTS[2], col: [6, 9], row: [6, 9] },
    { ...PROJECTS[3], col: [9, 13], row: [6, 9] },
    { ...PROJECTS[4], col: [1, 4], row: [8, 11] },
  ];

  return (
    <div style={{
      position: 'absolute', inset: 0,
      paddingTop: 130, paddingBottom: 80,
      paddingLeft: 48, paddingRight: 48,
      display: 'flex', flexDirection: 'column',
    }}>
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
        marginBottom: 32, borderBottom: `1px solid ${hairline}`, paddingBottom: 14,
      }}>
        <div>
          <div style={{ ...TYPE.caption, color: gray, marginBottom: 8 }}>Índice — 02</div>
          <h1 style={{
            ...TYPE.display, fontSize: 56, fontStretch: '85%',
            margin: 0, color: ink,
          }}>
            Projetos<span style={{ fontFamily: '"IBM Plex Serif", serif', fontStyle: 'italic', fontWeight: 500 }}>,</span>
          </h1>
        </div>
        <div style={{ ...TYPE.caption, color: gray, textAlign: 'right' }}>
          <div>2023 — 2026</div>
          <div style={{ opacity: 0.65, marginTop: 4 }}>06 trabalhos</div>
        </div>
      </div>

      <div style={{
        flex: 1,
        display: 'grid',
        gridTemplateColumns: 'repeat(12, 1fr)',
        gridTemplateRows: 'repeat(10, 1fr)',
        gap: 18,
      }}>
        {layout.map((p, i) => (
          <div key={p.idx}
               onMouseEnter={() => setHovered(i)}
               onMouseLeave={() => setHovered(null)}
               style={{
                 gridColumn: `${p.col[0]} / ${p.col[1]}`,
                 gridRow: `${p.row[0]} / ${p.row[1]}`,
                 position: 'relative',
                 cursor: 'pointer', overflow: 'hidden',
               }}>
            <div style={{
              width: '100%', height: '100%',
              transform: hovered === i ? 'scale(1.015)' : 'scale(1)',
              transition: 'all 0.6s cubic-bezier(0.2,0.7,0.3,1)',
              filter: hovered !== null && hovered !== i ? 'opacity(0.45)' : 'none',
            }}>
              <PlaceholderImage tone={p.tone} image={p.image} position={p.image ? 'center 25%' : 'center'} />
            </div>
            <div style={{
              position: 'absolute', bottom: 12, left: 12, right: 12,
              display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
              color: p.tone === 'dark' || p.tone === 'mid' || p.image ? JM.paper : ink,
              opacity: hovered === i ? 1 : 0.88,
              transition: 'opacity 0.3s',
              textShadow: p.image ? '0 1px 3px rgba(0,0,0,0.5)' : 'none',
            }}>
              <div>
                <div style={{ ...TYPE.caption, opacity: 0.7, marginBottom: 4 }}>
                  {p.idx} / {p.year}
                </div>
                <div style={{
                  ...TYPE.display, fontSize: 18, fontWeight: 600, fontStretch: '85%',
                }}>
                  {p.client}
                </div>
              </div>
              <div style={{ ...TYPE.caption, opacity: 0.65, textAlign: 'right', maxWidth: 140 }}>
                {p.category}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{
        marginTop: 18, paddingTop: 14, borderTop: `1px solid ${hairline}`,
        display: 'flex', justifyContent: 'space-between',
        ...TYPE.caption, color: gray,
      }}>
        <span>Selecionados — Selected works</span>
        <span>Mais sob solicitação — More upon request</span>
      </div>
    </div>
  );
}

// CONTACT — A
function DirAContact({ ink, gray, dark }) {
  return (
    <div style={{ position: 'absolute', inset: 0, padding: '0 48px' }}>
      {/* M, gigante deslocado */}
      <div style={{
        position: 'absolute', right: '6vw', top: '50%',
        transform: 'translateY(-55%)', zIndex: 1, opacity: 0.92,
      }}>
        <MonogramComma size="40vw" invert={dark} />
      </div>

      <div style={{
        position: 'absolute', top: 130, right: 48,
        ...TYPE.caption, color: gray, textAlign: 'right', zIndex: 5,
      }}>
        <div>Índice — 03</div>
        <div style={{ marginTop: 6, opacity: 0.65 }}>Contato</div>
      </div>

      <div style={{
        position: 'absolute', left: 48, top: '50%', transform: 'translateY(-50%)',
        maxWidth: 420, zIndex: 5,
      }}>
        <div style={{
          ...TYPE.display, fontSize: 38, fontStretch: '85%',
          color: ink, marginBottom: 28, textWrap: 'pretty',
        }}>
          Onde uma frase<br/>
          se interrompe<span style={{ fontFamily: '"IBM Plex Serif", serif', fontStyle: 'italic', fontWeight: 500 }}>,</span><br/>
          começa um diálogo.
        </div>

        <div style={{ width: 64, height: 1, background: ink, opacity: 0.4, marginBottom: 28 }} />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <ContactRow label="Email" value="jesmorais@gmail.com" href="mailto:jesmorais@gmail.com" ink={ink} gray={gray} />
          <ContactRow label="Telefone" value="+55 47 0 1234·5678" href="tel:+5547012345678" ink={ink} gray={gray} />
          <ContactRow label="Instagram" value="@jesmorais" href="https://instagram.com/jesmorais" ink={ink} gray={gray} />
          <ContactRow label="Estúdio" value="Santa Catarina · atende Brasil" ink={ink} gray={gray} />
        </div>

        <div style={{
          marginTop: 36, ...TYPE.body, fontSize: 12, lineHeight: 1.55,
          color: gray, fontStyle: 'italic', maxWidth: 360,
        }}>
          Para novos projetos, imprensa ou colaborações — escreva-nos algumas palavras. Respondemos em até dois dias úteis.
        </div>
      </div>
    </div>
  );
}

function ContactRow({ label, value, href, ink, gray }) {
  return (
    <div style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
      <span style={{ ...TYPE.caption, color: gray, width: 84, flexShrink: 0 }}>{label}</span>
      {href ? (
        <EditorialLink href={href} accent={ink} style={{
          ...TYPE.display, fontSize: 18, fontStretch: '85%', fontWeight: 500,
        }}>{value}</EditorialLink>
      ) : (
        <span style={{
          ...TYPE.display, fontSize: 18, fontStretch: '85%', fontWeight: 500,
          color: ink,
        }}>{value}</span>
      )}
    </div>
  );
}

Object.assign(window, { DirA });
