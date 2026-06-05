import React, { useState } from 'react';
import { Download, LayoutGrid, Check, Eye, HelpCircle, AlertCircle, FileCode } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AssetOption {
  id: string;
  name: string;
  description: string;
  type: 'vector' | 'raster';
  svgString: string;
  width: number;
  height: number;
}

export default function BrandMediaKit() {
  const [activeAsset, setActiveAsset] = useState<string>('icon');
  const [scale, setScale] = useState<number>(2); // 2x default sharp scaling
  const [copiedState, setCopiedState] = useState<string | null>(null);
  const [previewTheme, setPreviewTheme] = useState<'transparent' | 'paper' | 'dark' | 'grid'>('paper');

  const assets: AssetOption[] = [
    {
      id: 'icon',
      name: 'Aloine Primary Icon',
      description: 'Abstract parallel double-line nested letter A mark.',
      type: 'vector',
      width: 512,
      height: 512,
      svgString: `<svg width="512" height="512" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="kitGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#26A69A" />
      <stop offset="50%" stop-color="#209287" />
      <stop offset="100%" stop-color="#004D40" />
    </linearGradient>
    <mask id="kitMask">
      <rect width="100" height="100" fill="black" />
      <circle cx="45" cy="52" r="14" stroke="white" stroke-width="11" fill="none" />
      <path d="M 66.65 39.5 A 25 25 0 1 0 66.65 64.5" stroke="white" stroke-width="11" stroke-linecap="round" fill="none" />
      <path d="M 68 20 L 53 65 L 66 65 L 66 58" stroke="white" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" fill="none" />
      <circle cx="45" cy="52" r="14" stroke="black" stroke-width="3.2" fill="none" />
      <path d="M 66.65 39.5 A 25 25 0 1 0 66.65 64.5" stroke="black" stroke-width="3.2" stroke-linecap="round" fill="none" />
      <path d="M 68 20 L 53 65 L 66 65 L 66 58" stroke="black" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="none" />
    </mask>
    <filter id="kitShadow">
      <feGaussianBlur stdDeviation="1" />
    </filter>
  </defs>
  <g mask="url(#kitMask)" opacity="0.25" filter="url(#kitShadow)">
    <rect width="100" height="100" fill="#004D40" />
  </g>
  <g mask="url(#kitMask)">
    <rect width="100" height="100" fill="url(#kitGradient)" />
  </g>
</svg>`
    },
    {
      id: 'brand-horizontal',
      name: 'Aloine Tech Branding',
      description: 'Unified brand header featuring custom technical typography.',
      type: 'vector',
      width: 1200,
      height: 400,
      svgString: `<svg width="1200" height="400" viewBox="0 0 1200 400" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="kitGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#26A69A" />
      <stop offset="50%" stop-color="#209287" />
      <stop offset="100%" stop-color="#004D40" />
    </linearGradient>
    <mask id="kitMask">
      <rect width="100" height="100" fill="black" />
      <circle cx="45" cy="52" r="14" stroke="white" stroke-width="11" fill="none" />
      <path d="M 66.65 39.5 A 25 25 0 1 0 66.65 64.5" stroke="white" stroke-width="11" stroke-linecap="round" fill="none" />
      <path d="M 68 20 L 53 65 L 66 65 L 66 58" stroke="white" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" fill="none" />
      <circle cx="45" cy="52" r="14" stroke="black" stroke-width="3.2" fill="none" />
      <path d="M 66.65 39.5 A 25 25 0 1 0 66.65 64.5" stroke="black" stroke-width="3.2" stroke-linecap="round" fill="none" />
      <path d="M 68 20 L 53 65 L 66 65 L 66 58" stroke="black" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="none" />
    </mask>
    <filter id="kitShadow">
      <feGaussianBlur stdDeviation="1" />
    </filter>
  </defs>
  <g transform="translate(100, 60) scale(2.8)">
    <g mask="url(#kitMask)" opacity="0.25" filter="url(#kitShadow)">
      <rect width="100" height="100" fill="#004D40" />
    </g>
    <g mask="url(#kitMask)">
      <rect width="100" height="100" fill="url(#kitGradient)" />
    </g>
  </g>
  <text x="420" y="210" fill="#004D40" font-family="'Segoe UI', -apple-system, sans-serif" font-weight="900" font-size="115" letter-spacing="-3px">Aloine</text>
  <text x="425" y="275" fill="#26A69A" font-family="monospace" font-weight="bold" font-size="30" letter-spacing="12px">TECHNOLOGIES</text>
</svg>`
    }
  ];

  const currentAsset = assets.find(a => a.id === activeAsset) || assets[0];

  const triggerDownload = (type: 'png' | 'svg', withWhiteBg: boolean = false) => {
    let svgContent = currentAsset.svgString;

    // If solid off-white background is desired during PNG render, rewrite SVG background inline
    if (withWhiteBg) {
      if (currentAsset.id === 'icon') {
        svgContent = svgContent.replace(
          '<svg ',
          '<svg style="background-color: #F9F9F4;" '
        ).replace(
          'viewBox="0 0 100 100"',
          'viewBox="0 0 100 100" width="1000" height="1000"'
        );
      } else {
        svgContent = svgContent.replace(
          '<svg ',
          '<svg style="background-color: #F9F9F4;" '
        );
      }
    }

    const fileName = `${currentAsset.id === 'icon' ? 'aloine_tech_logo' : 'aloine_tech_brand_header'}${withWhiteBg ? '_paper' : ''}.${type}`;

    if (type === 'svg') {
      const blob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } else {
      // Direct high-fidelity PNG conversion using browser-native Canvas rendering (highly robust)
      const svgBlob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(svgBlob);
      const img = new Image();
      
      img.onload = () => {
        const canvas = document.createElement('canvas');
        // Apply user scale factor to generate ultra HD outputs (e.g., 2048x2048px or larger)
        canvas.width = (currentAsset.id === 'icon' ? 512 : currentAsset.width) * scale;
        canvas.height = (currentAsset.id === 'icon' ? 512 : currentAsset.height) * scale;
        
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          
          if (withWhiteBg) {
            ctx.fillStyle = '#F9F9F4';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
          }
          
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          
          // Browser native standard base64 download
          try {
            const pngDataUrl = canvas.toDataURL('image/png');
            const link = document.createElement('a');
            link.href = pngDataUrl;
            link.download = fileName;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
          } catch (e) {
            console.error('PNG conversion block encountered, fallback download SVG:', e);
            alert('Your browser security configuration blocked canvas data transfer. Standalone SVG file download starting instead.');
            triggerDownload('svg');
          }
        }
        URL.revokeObjectURL(url);
      };
      
      img.onerror = () => {
        console.error('SVG parsing error inside image pipeline.');
        URL.revokeObjectURL(url);
      };
      
      img.src = url;
    }
  };

  const handleCopySvg = () => {
    navigator.clipboard.writeText(currentAsset.svgString);
    setCopiedState(currentAsset.id);
    setTimeout(() => setCopiedState(null), 2000);
  };

  return (
    <div id="media-kit" className="scroll-mt-20 w-full bg-white border border-[#004D40]/15 rounded-3xl p-6 sm:p-10 text-left shadow-xs">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Side: Dynamic Workspace Control Dashboard */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <span className="text-xs uppercase font-mono tracking-[0.25em] text-[#26A69A] inline-flex items-center gap-2 px-3 py-1 bg-[#26A69A]/10 rounded-full font-bold">
              <LayoutGrid className="w-3.5 h-3.5" /> ALOINE MEDIA & GRAPHICS LAB
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-light italic tracking-tight text-brand-teal">
              Official Brand <span className="font-bold not-italic font-sans text-brand-teal">Assets Kit</span>
            </h2>
            <p className="text-xs text-slate-650 leading-relaxed font-sans font-medium">
              We provide dynamic SVG vector paths and responsive raster PNG downloads. You can customize output rendering resolution and test contrasting background contexts before downloading natively into your device.
            </p>

            {/* Explanation box on transparent colors */}
            <div className="bg-[#26A69A]/10 p-4 rounded-xl border border-[#26A69A]/15 text-xs text-slate-700 font-sans leading-normal space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-brand-teal mb-1">
                <HelpCircle className="w-4 h-4 text-[#26A69A]" />
                <span>Why is a transparent PNG not opening?</span>
              </div>
              <p>
                Our premium brand uses deep corporate teals (<span className="font-mono text-[#004D40] font-bold">#004D40</span>). 
                If you download a **Transparent Background** copy and open it in a system image viewer configured in **Dark Mode**, the image's background gets rendered as pure black, making the beautiful teal lines merge and appear "invisible" or "broken".
              </p>
              <p className="font-semibold text-[#004D40]">
                👉 Tip: Download the "Solid Off-White Background (Ready Use)" version to preview our official design perfectly on any computer viewer!
              </p>
            </div>

            {/* Scale Options */}
            <div className="space-y-2 pt-2">
              <span className="block text-[10px] uppercase font-mono text-slate-550 font-bold">
                RENDER RESOLUTION MULTIPLIER (RETINA EXPORTS)
              </span>
              <div className="flex gap-2 font-mono text-xs">
                {[
                  { value: 1, label: '1x (Standard)' },
                  { value: 2, label: '2x (Sharp HD)' },
                  { value: 4, label: '4x (Ultra Retina)' }
                ].map(op => (
                  <button
                    key={op.value}
                    onClick={() => setScale(op.value)}
                    className={`flex-1 py-2 px-3 border rounded-xl transition-all cursor-pointer font-bold ${
                      scale === op.value 
                        ? 'bg-[#004D40] border-[#004D40] text-white' 
                        : 'bg-[#F9F9F4] border-slate-200 text-slate-600 hover:bg-[#004D40]/5'
                    }`}
                  >
                    {op.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Asset Selector */}
            <div className="space-y-2 pt-2">
              <span className="block text-[10px] uppercase font-mono text-slate-550 font-bold">
                SELECT LOGO FORMAT VARIATION
              </span>
              <div className="grid grid-cols-2 gap-2 font-sans text-xs">
                {assets.map(asset => (
                  <button
                    key={asset.id}
                    onClick={() => setActiveAsset(asset.id)}
                    className={`p-3 text-left border rounded-xl transition-all cursor-pointer flex flex-col justify-between h-20 ${
                      activeAsset === asset.id 
                        ? 'border-[#26A69A] bg-[#26A69A]/5 text-[#004D40]' 
                        : 'border-slate-200 bg-[#F9F9F4] text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <span className="font-extrabold block">{asset.name}</span>
                    <span className="text-[10px] font-mono text-[#26A69A] block font-bold leading-none">{asset.type.toUpperCase()} VECTOR</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="text-[10px] font-mono font-bold text-slate-400 pt-4 border-t border-slate-100 uppercase select-none">
            Scale Output: {scale * 512} x {scale * 512} PX &bull; high fidelity raster PNG
          </div>
        </div>

        {/* Right Side: Interactive Laboratory Canvas Board */}
        <div className="lg:col-span-7 bg-[#F9F9F4] rounded-2xl border border-slate-200 p-4 flex flex-col justify-between">
          <div>
            {/* Header / Interactive controller theme selector */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/50 pb-3 mb-4 text-xs font-sans">
              <span className="font-semibold text-slate-600 flex items-center gap-1">
                <Eye className="w-4 h-4 text-[#26A69A]" /> Real-Time Background Simulator
              </span>
              <div className="flex items-center gap-1.5 font-mono text-[10px]">
                {[
                  { value: 'paper', label: 'Off-White' },
                  { value: 'transparent', label: 'Transparent' },
                  { value: 'dark', label: 'Pitch Black' },
                  { value: 'grid', label: 'Engineering Grid' }
                ].map(theme => (
                  <button
                    key={theme.value}
                    onClick={() => setPreviewTheme(theme.value as any)}
                    className={`px-2.5 py-1.5 rounded-lg border cursor-pointer font-bold ${
                      previewTheme === theme.value 
                        ? 'bg-white border-slate-300 text-brand-teal shadow-[0_1px_2px_rgba(0,0,0,0.05)]' 
                        : 'border-transparent text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    {theme.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Dynamic visual box reflecting background selections */}
            <div 
              className={`w-full min-h-[280px] sm:min-h-[320px] rounded-xl border border-slate-200 flex items-center justify-center p-8 transition-all duration-300 relative ${
                previewTheme === 'paper' ? 'bg-[#F9F9F4]' :
                previewTheme === 'transparent' ? 'bg-white/0 [background-image:linear-gradient(45deg,#ccc_25%,transparent_25%),linear-gradient(-45deg,#ccc_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#ccc_75%),linear-gradient(-45deg,transparent_75%,#ccc_75%)] [background-size:20px_20px] [background-position:0_0,0_10px,10px_-10px,-10px_0]' :
                previewTheme === 'dark' ? 'bg-[#030d0b]' :
                'bg-[#F9F9F4] [background-image:radial-gradient(#26A69A_0.75px,transparent_0.75px)] [background-size:16px_16px]'
              }`}
            >
              {/* Dynamic simulated vector representation rendered live */}
              <div 
                className="w-full max-h-[220px] flex items-center justify-center pointer-events-none select-none transition-transform duration-300"
                dangerouslySetInnerHTML={{ __html: currentAsset.svgString }}
              />
              
              <div className="absolute bottom-2.5 right-3 text-[9px] font-mono text-slate-500 font-bold bg-[#F9F9F4]/80 px-2 py-0.5 rounded-md border border-slate-200/50">
                CONTEXT PREVIEW MODE
              </div>
            </div>
          </div>

          {/* Direct Download CTAs */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-4 text-xs font-sans">
            <button
              onClick={() => triggerDownload('png', true)}
              className="bg-[#004D40] hover:bg-[#00332a] text-[#F9F9F4] font-bold py-3.5 px-4 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-sm hover:translate-y-[-1px] active:translate-y-0"
            >
              <Download className="w-4 h-4 text-white" />
              Solid PNG (Paper BG)
            </button>
            <button
              onClick={() => triggerDownload('png', false)}
              className="bg-white border border-[#004D40]/30 hover:bg-[#004D40]/5 text-[#004D40] font-bold py-3.5 px-4 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 hover:translate-y-[-1px] active:translate-y-0"
            >
              <Download className="w-4 h-4 text-[#26A69A]" />
              Transparent PNG
            </button>
            <button
              onClick={() => triggerDownload('svg', false)}
              className="bg-white border border-[#26A69A]/35 hover:bg-[#26A69A]/5 text-[#209287] font-bold py-3.5 px-4 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 hover:translate-y-[-1px] active:translate-y-0"
            >
              <FileCode className="w-4 h-4 text-[#26A69A]" />
              Pure SVG Vector
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
