/* Tweaks panel island for the portfolio (vanilla page + React island) */
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": ["#2ad8ff", "#7c6cff"],
  "motion": true,
  "density": 1.8,
  "pglow": 130,
  "headline": "Intelligent systems"
}/*EDITMODE-END*/;

function PortfolioTweaks(){
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const root = document.documentElement;

  React.useEffect(()=>{
    const a = Array.isArray(t.accent) ? t.accent : [t.accent];
    root.style.setProperty('--cyan', a[0] || '#2ad8ff');
    root.style.setProperty('--violet', a[1] || a[0] || '#7c6cff');
  }, [t.accent]);

  React.useEffect(()=>{ root.style.setProperty('--pglow', t.pglow + 'px'); }, [t.pglow]);
  React.useEffect(()=>{ if(window.PortfolioFX) window.PortfolioFX.setMotion(!!t.motion); }, [t.motion]);
  React.useEffect(()=>{ if(window.PortfolioFX) window.PortfolioFX.setDensity(t.density); }, [t.density]);
  React.useEffect(()=>{
    const el = document.querySelector('[data-scramble]');
    if(el){ el.setAttribute('data-scramble', t.headline); if(window.PortfolioFX) window.PortfolioFX.setHeadline(t.headline); }
  }, [t.headline]);

  return (
    <TweaksPanel title="Tweaks">
      <TweakSection label="Accent" />
      <TweakColor label="Color pair" value={t.accent}
        options={[["#2ad8ff","#7c6cff"],["#34e3b0","#2ad8ff"],["#b06cff","#ff6ec7"],["#ffb454","#ff6ec7"],["#7c6cff","#2ad8ff"]]}
        onChange={(v)=>setTweak('accent', v)} />
      <TweakSlider label="Portrait glow" value={t.pglow} min={20} max={130} step={5} unit="px"
        onChange={(v)=>setTweak('pglow', v)} />

      <TweakSection label="Motion" />
      <TweakToggle label="Background animation" value={t.motion}
        onChange={(v)=>setTweak('motion', v)} />
      <TweakSlider label="Particle density" value={t.density} min={0.4} max={1.8} step={0.1}
        onChange={(v)=>setTweak('density', v)} />

      <TweakSection label="Content" />
      <TweakText label="Headline word" value={t.headline}
        onChange={(v)=>setTweak('headline', v)} />
    </TweaksPanel>
  );
}

ReactDOM.createRoot(document.getElementById('tweaks-root')).render(<PortfolioTweaks />);
