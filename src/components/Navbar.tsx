import { useState } from 'react';
import { Check, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export type ProductTabId = 'r1-robot' | 'swerve' | 'rv-joint';

interface NavbarProps {
  activeProduct: ProductTabId;
  onSelectProduct: (id: ProductTabId) => void;
}

export function Navbar({ activeProduct, onSelectProduct }: NavbarProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const jumpToProduct = (id: ProductTabId) => {
    onSelectProduct(id);
    const el = document.getElementById('product-stage');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-black/[0.07] bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#profile" className="flex items-center gap-2.5">
          <span className="text-[15px] font-semibold tracking-tight text-[#14171F]">
            {PROFILE.name}
          </span>
          <span className="hidden text-xs text-[#5C6370] sm:inline">
            {PROFILE.role}
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-1 rounded-full bg-[#ECEEF2] p-1 text-xs font-medium">
          <a
            href="#profile"
            className="rounded-full px-3.5 py-1.5 text-[#5C6370] transition hover:text-[#14171F]"
          >
            概览
          </a>
          <a
            href="#seasons"
            className="rounded-full px-3.5 py-1.5 text-[#5C6370] transition hover:text-[#14171F]"
          >
            赛季历程
          </a>
          <button
            type="button"
            onClick={() => jumpToProduct('r1-robot')}
            className={`rounded-full px-3.5 py-1.5 transition cursor-pointer ${
              activeProduct === 'r1-robot'
                ? 'bg-white text-[#14171F] shadow-xs'
                : 'text-[#5C6370] hover:text-[#14171F]'
            }`}
          >
            R1 整车
          </button>
          <button
            type="button"
            onClick={() => jumpToProduct('swerve')}
            className={`rounded-full px-3.5 py-1.5 transition cursor-pointer ${
              activeProduct === 'swerve'
                ? 'bg-white text-[#14171F] shadow-xs'
                : 'text-[#5C6370] hover:text-[#14171F]'
            }`}
          >
            R1/R2 舵轮
          </button>
          <button
            type="button"
            onClick={() => jumpToProduct('rv-joint')}
            className={`rounded-full px-3.5 py-1.5 transition cursor-pointer ${
              activeProduct === 'rv-joint'
                ? 'bg-white text-[#14171F] shadow-xs'
                : 'text-[#5C6370] hover:text-[#14171F]'
            }`}
          >
            RV 关节模组
          </button>
        </nav>

        <button
          type="button"
          onClick={handleCopyEmail}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#161920] px-4 py-1.5 text-xs font-medium text-white transition hover:bg-[#0066CC] cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              <span>已复制邮箱</span>
            </>
          ) : (
            <>
              <Mail className="h-3.5 w-3.5" />
              <span>联系邮箱</span>
            </>
          )}
        </button>
      </div>
    </header>
  );
}
