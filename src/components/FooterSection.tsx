import React from 'react';
import { Mail } from 'lucide-react';

interface FooterSectionProps {
  contactEmail: string;
  onOpenContact: () => void;
}

export default function FooterSection({ contactEmail, onOpenContact }: FooterSectionProps) {
  return (
    <div className="sticky-horizontal mt-auto">
      <footer className="site-footer">
        <div className="max-w-4xl space-y-3">
          <div className="p-3.5 rounded-[6px] border border-[var(--border-strong)] bg-[var(--surface-alt)] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="space-y-0.5">
              <p className="text-xs font-bold text-[var(--text)] m-0">
                ¿Querés colaborar o que tu carrera aparezca en la malla?
              </p>
              <p className="text-xs text-[var(--text-secondary)] m-0 leading-relaxed">
                Si querés aportar el plan de estudios de otra carrera de UTEC o colaborar con el desarrollo,
                contactame a{' '}
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="font-bold text-[var(--utec-cyan)] hover:underline cursor-pointer bg-transparent border-0 p-0 inline"
                >
                  {contactEmail}
                </button>
                .
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenContact}
              className="btn-utec-secondary inline-flex items-center gap-1.5 !text-xs !py-1.5 !px-3 shrink-0 self-start sm:self-center"
            >
              <Mail size={13} className="text-[var(--utec-cyan)]" />
              <span>Escribir correo</span>
            </button>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text)]">
              Aviso y descargo de responsabilidad
            </h4>
            <p className="leading-relaxed">
              Esta plataforma es un proyecto de software libre <strong>independiente y no oficial</strong>. No posee
              vinculación ni aval institucional de la Universidad Tecnológica del Uruguay (UTEC), Coordinación de
              Carrera ni Secretaría.
            </p>
            <p className="leading-relaxed">
              Los datos de asignaturas, créditos y previas provienen de los planes de estudio públicos vigentes.
              Verificá siempre tu escolaridad oficial en el <strong>Portal Académico de UTEC</strong>.
            </p>
            <p className="leading-relaxed">
              <strong>Nota:</strong> Los créditos y previas por materia de{' '}
              <strong>Ingeniería en Logística</strong> y{' '}
              <strong>Licenciatura en Análisis Alimentario</strong> son referenciales. Si tenés el plan completo,{' '}
              <button
                type="button"
                onClick={onOpenContact}
                className="font-bold text-[var(--utec-cyan)] hover:underline cursor-pointer bg-transparent border-0 p-0 inline"
              >
                contactame y enviámelo por correo
              </button>
              .
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
