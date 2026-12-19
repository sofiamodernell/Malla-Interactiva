import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Calculator,
  Check,
  Download,
  FileText,
  Github,
  HelpCircle,
  Layers,
  Link,
  LogIn,
  LogOut,
  Menu,
  Search,
  Share2,
  Upload,
  X,
} from 'lucide-react';
import { User } from 'firebase/auth';

interface HeaderBarProps {
  headerRef: React.RefObject<HTMLElement | null>;
  shareMenuRef: React.RefObject<HTMLDivElement | null>;
  baseUrl: string;
  showShareMenu: boolean;
  setShowShareMenu: React.Dispatch<React.SetStateAction<boolean>>;
  showMobileMenu: boolean;
  setShowMobileMenu: React.Dispatch<React.SetStateAction<boolean>>;
  copied: boolean;
  onGenerateLink: () => void;
  onExportJson: () => void;
  onImportJson: () => void;
  onOpenPdfModal: () => void;
  onOpenDisponibles: () => void;
  onOpenPrioritizer: () => void;
  onOpenCalculator: () => void;
  onOpenWelcome: () => void;
  disponiblesCount: number;
  cursadasCount: number;
  showLoginButton: boolean;
  user: User | null;
  onLogin: () => void;
  onLogout: () => void;
}

export default function HeaderBar({
  headerRef,
  shareMenuRef,
  baseUrl,
  showShareMenu,
  setShowShareMenu,
  showMobileMenu,
  setShowMobileMenu,
  copied,
  onGenerateLink,
  onExportJson,
  onImportJson,
  onOpenPdfModal,
  onOpenDisponibles,
  onOpenPrioritizer,
  onOpenCalculator,
  onOpenWelcome,
  disponiblesCount,
  cursadasCount,
  showLoginButton,
  user,
  onLogin,
  onLogout,
}: HeaderBarProps) {
  const [logoIdx, setLogoIdx] = useState(0);

  const logoCandidates = useMemo(
    () => [
      `${baseUrl}assets/aistudio/Logo-UTEC_RGB_17daf5c6.png`,
      './assets/aistudio/Logo-UTEC_RGB_17daf5c6.png',
      '/assets/aistudio/Logo-UTEC_RGB_17daf5c6.png',
    ],
    [baseUrl]
  );

  return (
    <header ref={headerRef} className="utec-topbar">
      <div className="utec-corner-wedge" aria-hidden="true" />

      {/* Single-Row Header: Prominent UTEC Logo + Desktop Inline Nav / Mobile Menu Toggle + Compartir */}
      <div className="flex items-center justify-between gap-2 sm:gap-4 pl-10 sm:pl-20 pr-3 sm:pr-6 py-0.5 sm:py-1">
        {/* Brand Zone — UTEC Isologotipo */}
        <div className="flex items-center shrink-0">
          {logoIdx < logoCandidates.length ? (
            <img
              key={logoCandidates[logoIdx]}
              src={logoCandidates[logoIdx]}
              width={1280}
              height={1024}
              alt="UTEC · Universidad Tecnológica"
              onError={() => setLogoIdx((i) => i + 1)}
              className="block h-14 sm:h-16 md:h-[72px] lg:h-20 xl:h-24 w-auto max-w-none shrink-0 object-contain select-none"
            />
          ) : (
            <svg
              viewBox="0 0 260 170"
              className="block h-14 sm:h-16 md:h-[72px] lg:h-20 xl:h-24 w-auto shrink-0 select-none"
              role="img"
              aria-label="UTEC · Universidad Tecnológica"
            >
              {/* Official UTEC Cyan Hexagon Isotipo */}
              <g transform="translate(188, 12) scale(0.58)" stroke="#00A9E0" strokeWidth="6.5" strokeLinecap="round" fill="none">
                <line x1="50" y1="43.8" x2="50" y2="26.2" />
                <line x1="55.37" y1="46.9" x2="70.61" y2="38.1" />
                <line x1="55.37" y1="53.1" x2="70.61" y2="61.9" />
                <line x1="50" y1="56.2" x2="50" y2="73.8" />
                <line x1="44.63" y1="53.1" x2="29.39" y2="61.9" />
                <line x1="44.63" y1="46.9" x2="29.39" y2="38.1" />
                <line x1="55.54" y1="23.2" x2="70.44" y2="31.8" />
                <line x1="75.98" y1="41.4" x2="75.98" y2="58.6" />
                <line x1="70.44" y1="68.2" x2="55.54" y2="76.8" />
                <line x1="44.46" y1="76.8" x2="29.56" y2="68.2" />
                <line x1="24.02" y1="58.6" x2="24.02" y2="41.4" />
                <line x1="29.56" y1="31.8" x2="44.46" y2="23.2" />
              </g>
              <text x="16" y="108" fill="#111827" fontSize="54" fontWeight="800" fontFamily="Poppins, system-ui, sans-serif" letterSpacing="4">
                UTEC
              </text>
              <text x="18" y="142" fill="#111827" fontSize="18" fontWeight="700" fontFamily="Poppins, system-ui, sans-serif">
                Universidad Tecnológica
              </text>
            </svg>
          )}
        </div>

        {/* Right Group: Desktop/Tablet Horizontal Nav + Compartir + Mobile Menu Trigger */}
        <div className="flex items-center gap-1.5 lg:gap-3">
          <nav
            aria-label="Herramientas de la malla"
            className="hidden md:flex items-center gap-0.5 lg:gap-1.5 xl:gap-2 py-0.5"
          >
            <button
              onClick={onOpenDisponibles}
              className="inline-flex items-center gap-1 lg:gap-1.5 px-1.5 lg:px-2.5 py-1 rounded-[5px] text-[11px] lg:text-xs font-bold text-[var(--text)] hover:text-[var(--utec-cyan)] hover:bg-[var(--utec-cyan-soft)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Search size={14} className="text-[var(--utec-cyan)] shrink-0" />
              <span>Disponibles</span>
            </button>

            <span className="text-[var(--border-strong)]" aria-hidden="true">|</span>

            <button
              onClick={onOpenPrioritizer}
              title="Priorizador de exámenes: qué materias cursadas te conviene rendir primero"
              className="inline-flex items-center gap-1 lg:gap-1.5 px-1.5 lg:px-2.5 py-1 rounded-[5px] text-[11px] lg:text-xs font-bold text-[var(--text)] hover:text-[var(--utec-cyan)] hover:bg-[var(--utec-cyan-soft)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Layers size={14} className="text-[var(--utec-cyan)] shrink-0" />
              <span>Priorizador</span>
            </button>

            <span className="text-[var(--border-strong)]" aria-hidden="true">|</span>

            <button
              onClick={onOpenCalculator}
              className="inline-flex items-center gap-1 lg:gap-1.5 px-1.5 lg:px-2.5 py-1 rounded-[5px] text-[11px] lg:text-xs font-bold text-[var(--text)] hover:text-[var(--utec-cyan)] hover:bg-[var(--utec-cyan-soft)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Calculator size={14} className="text-[var(--utec-cyan)] shrink-0" />
              <span>Calculadora SCP</span>
            </button>

            <span className="text-[var(--border-strong)]" aria-hidden="true">|</span>

            <button
              onClick={onOpenWelcome}
              className="inline-flex items-center gap-1 lg:gap-1.5 px-1.5 lg:px-2.5 py-1 rounded-[5px] text-[11px] lg:text-xs font-bold text-[var(--text)] hover:text-[var(--utec-cyan)] hover:bg-[var(--utec-cyan-soft)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <HelpCircle size={14} className="text-[var(--utec-cyan)] shrink-0" />
              <span>Guía de uso</span>
            </button>

            <span className="text-[var(--border-strong)]" aria-hidden="true">|</span>

            <a
              href="https://github.com/sofiamodernell/Malla-Interactiva"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 lg:gap-1.5 px-1.5 lg:px-2.5 py-1 rounded-[5px] text-[11px] lg:text-xs font-bold text-[var(--text)] hover:text-[var(--utec-cyan)] hover:bg-[var(--utec-cyan-soft)] transition-colors whitespace-nowrap shrink-0"
            >
              <Github size={14} className="text-[var(--utec-cyan)] shrink-0" />
              <span>Repositorio</span>
            </a>

            {showLoginButton && (
              <>
                <span className="text-[var(--border-strong)]" aria-hidden="true">|</span>
                {user ? (
                  <button
                    onClick={onLogout}
                    className="inline-flex items-center gap-1 lg:gap-1.5 px-1.5 lg:px-2.5 py-1 rounded-[5px] text-[11px] lg:text-xs font-semibold text-[var(--req-color)] hover:bg-[var(--req-bg)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <LogOut size={14} />
                    <span>Salir</span>
                  </button>
                ) : (
                  <button
                    onClick={onLogin}
                    className="inline-flex items-center gap-1 lg:gap-1.5 px-1.5 lg:px-2.5 py-1 rounded-[5px] text-[11px] lg:text-xs font-semibold text-[var(--utec-cyan)] hover:bg-[var(--utec-cyan-soft)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <LogIn size={14} />
                    <span>Acceder</span>
                  </button>
                )}
              </>
            )}
          </nav>

          {/* Primary CTA: Compartir / Exportar */}
          <div className="relative shrink-0" ref={shareMenuRef}>
            <button
              onClick={() => {
                setShowMobileMenu(false);
                setShowShareMenu(!showShareMenu);
              }}
              className="btn-utec-primary inline-flex items-center gap-1.5 !py-1.5 !px-3 sm:!px-3.5 !text-[11px] lg:!text-xs whitespace-nowrap"
            >
              <Share2 size={14} />
              <span>Compartir</span>
            </button>

            <AnimatePresence>
              {showShareMenu && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  className="share-menu-dropdown"
                >
                  <button className="share-menu-item" onClick={onGenerateLink}>
                    {copied ? <Check size={15} className="text-[var(--success)]" /> : <Link size={15} />}
                    <span>{copied ? 'Enlace copiado' : 'Copiar enlace de progreso'}</span>
                  </button>
                  <button
                    className="share-menu-item"
                    onClick={() => {
                      setShowShareMenu(false);
                      onOpenPdfModal();
                    }}
                  >
                    <FileText size={15} />
                    <span>Exportar reporte en PDF</span>
                  </button>
                  <button
                    className="share-menu-item"
                    onClick={() => {
                      setShowShareMenu(false);
                      onExportJson();
                    }}
                  >
                    <Download size={15} />
                    <span>Exportar respaldo (.json)</span>
                  </button>
                  <button
                    className="share-menu-item"
                    onClick={() => {
                      setShowShareMenu(false);
                      onImportJson();
                    }}
                  >
                    <Upload size={15} />
                    <span>Importar respaldo (.json)</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Mobile Menu Button (shown only when horizontal bar doesn't fit) */}
          <button
            onClick={() => {
              setShowShareMenu(false);
              setShowMobileMenu((prev) => !prev);
            }}
            className="md:hidden inline-flex items-center justify-center p-1.5 rounded-[5px] border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--utec-cyan)] hover:text-[var(--utec-cyan)] transition-colors cursor-pointer"
            aria-label={showMobileMenu ? 'Cerrar menú de herramientas' : 'Abrir menú de herramientas'}
            aria-expanded={showMobileMenu}
          >
            {showMobileMenu ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Vertical Drawer Menu */}
      <AnimatePresence>
        {showMobileMenu && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="md:hidden overflow-hidden border-t border-[var(--border)] bg-[var(--surface)] shadow-md"
          >
            <div className="px-4 py-3 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              <button
                onClick={() => {
                  setShowMobileMenu(false);
                  onOpenDisponibles();
                }}
                className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-[5px] text-sm font-bold text-[var(--text)] bg-[var(--surface-alt)] hover:bg-[var(--utec-cyan-soft)] hover:text-[var(--utec-cyan)] transition-colors cursor-pointer text-left"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Search size={16} className="text-[var(--utec-cyan)]" />
                  <span>Materias disponibles</span>
                </span>
                <span className="text-xs font-bold text-[var(--utec-cyan)] tabular-nums">
                  {disponiblesCount}
                </span>
              </button>

              <button
                onClick={() => {
                  setShowMobileMenu(false);
                  onOpenPrioritizer();
                }}
                className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-[5px] text-sm font-bold text-[var(--text)] bg-[var(--surface-alt)] hover:bg-[var(--utec-cyan-soft)] hover:text-[var(--utec-cyan)] transition-colors cursor-pointer text-left"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Layers size={16} className="text-[var(--utec-cyan)]" />
                  <span>Priorizador de exámenes</span>
                </span>
                <span className="text-xs font-bold text-[var(--cursada)] tabular-nums">
                  {cursadasCount}
                </span>
              </button>

              <button
                onClick={() => {
                  setShowMobileMenu(false);
                  onOpenCalculator();
                }}
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-[5px] text-sm font-bold text-[var(--text)] bg-[var(--surface-alt)] hover:bg-[var(--utec-cyan-soft)] hover:text-[var(--utec-cyan)] transition-colors cursor-pointer text-left"
              >
                <Calculator size={16} className="text-[var(--utec-cyan)]" />
                <span>Calculadora SCP</span>
              </button>

              <button
                onClick={() => {
                  setShowMobileMenu(false);
                  onOpenWelcome();
                }}
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-[5px] text-sm font-bold text-[var(--text)] bg-[var(--surface-alt)] hover:bg-[var(--utec-cyan-soft)] hover:text-[var(--utec-cyan)] transition-colors cursor-pointer text-left"
              >
                <HelpCircle size={16} className="text-[var(--utec-cyan)]" />
                <span>Guía de uso</span>
              </button>

              <a
                href="https://github.com/sofiamodernell/Malla-Interactiva"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setShowMobileMenu(false)}
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-[5px] text-sm font-bold text-[var(--text)] bg-[var(--surface-alt)] hover:bg-[var(--utec-cyan-soft)] hover:text-[var(--utec-cyan)] transition-colors"
              >
                <Github size={16} className="text-[var(--utec-cyan)]" />
                <span>Repositorio en GitHub</span>
              </a>

              {showLoginButton && (
                user ? (
                  <button
                    onClick={() => {
                      setShowMobileMenu(false);
                      onLogout();
                    }}
                    className="flex items-center gap-2.5 px-3 py-2.5 rounded-[5px] text-sm font-semibold text-[var(--req-color)] bg-[var(--surface-alt)] cursor-pointer text-left sm:col-span-2"
                  >
                    <LogOut size={16} />
                    <span>Salir</span>
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setShowMobileMenu(false);
                      onLogin();
                    }}
                    className="flex items-center gap-2.5 px-3 py-2.5 rounded-[5px] text-sm font-semibold text-[var(--utec-cyan)] bg-[var(--surface-alt)] cursor-pointer text-left sm:col-span-2"
                  >
                    <LogIn size={16} />
                    <span>Acceder</span>
                  </button>
                )
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
