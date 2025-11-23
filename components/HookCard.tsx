import React, { useState } from 'react';
import { Hook } from '../types';
import { Twitter, Linkedin, Video, Instagram, Youtube, Globe, Copy, Check } from 'lucide-react';

interface HookCardProps {
  hook: Hook;
}

const HookCard: React.FC<HookCardProps> = ({ hook }) => {
  const [copied, setCopied] = useState(false);

  const getIcon = (platform: string) => {
    const p = platform.toLowerCase();
    if (p.includes('twitter') || p.includes('x')) return <Twitter size={18} />;
    if (p.includes('linkedin')) return <Linkedin size={18} />;
    if (p.includes('tiktok')) return <Video size={18} />;
    if (p.includes('instagram')) return <Instagram size={18} />;
    if (p.includes('youtube')) return <Youtube size={18} />;
    return <Globe size={18} />;
  };

  const getScoreColor = (score: string) => {
    if (score === 'Very High') return 'bg-purple-600 text-white shadow-[0_0_10px_rgba(147,51,234,0.5)]';
    if (score === 'High') return 'bg-emerald-600 text-white shadow-[0_0_10px_rgba(5,150,105,0.5)]';
    return 'bg-blue-600 text-white shadow-[0_0_10px_rgba(37,99,235,0.5)]';
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(hook.template);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Helper to highlight [...] parts
  const renderTemplate = (text: string) => {
    const parts = text.split(/(\[.*?\])/g);
    return parts.map((part, i) =>
      part.startsWith('[') && part.endsWith(']') ? (
        <span key={i} className="text-yellow-400 font-bold bg-yellow-400/10 px-0.5 rounded border border-yellow-400/20">{part}</span>
      ) : (
        <span key={i}>{part}</span>
      )
    );
  };

  return (
    <div className="group relative flex flex-col justify-between bg-zinc-900/50 border border-zinc-800 p-6 rounded-xl hover:border-purple-500/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(168,85,247,0.15)]">
      {/* Top Section */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-2 text-zinc-400 group-hover:text-purple-400 transition-colors">
          {getIcon(hook.platform)}
          <span className="text-xs font-medium uppercase tracking-wider">{hook.platform}</span>
        </div>
        <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded-full ${getScoreColor(hook.virality_score)}`}>
          {hook.virality_score}
        </span>
      </div>

      {/* Middle Section */}
      <div className="mb-6">
        <div className="text-xs text-zinc-500 mb-2 font-mono uppercase tracking-widest">{hook.category}</div>
        <p className="text-zinc-200 text-lg leading-relaxed font-light">
          {renderTemplate(hook.template)}
        </p>
      </div>

      {/* Bottom Section */}
      <button
        onClick={handleCopy}
        className={`mt-auto flex items-center justify-center gap-2 w-full py-2.5 rounded-lg font-medium text-sm transition-all duration-200 
          ${copied 
            ? 'bg-green-500/20 text-green-400 border border-green-500/50' 
            : 'bg-zinc-800 text-zinc-300 border border-zinc-700 hover:bg-zinc-700 hover:border-zinc-600 hover:text-white'
          }`}
      >
        {copied ? (
          <>
            <Check size={16} />
            <span>COPIED!</span>
          </>
        ) : (
          <>
            <Copy size={16} />
            <span>COPY TEMPLATE</span>
          </>
        )}
      </button>
    </div>
  );
};

export default HookCard;
