'use client';

import { useEffect, useId, useRef, useState } from 'react';
import mermaid from 'mermaid';

type ProjectArchitectureProps = {
  architecture: string;
};

export default function ProjectArchitecture({ architecture }: ProjectArchitectureProps) {
  const diagramRef = useRef<HTMLDivElement>(null);
  const generatedId = useId();
  const [error, setError] = useState(false);

  const diagramId = `architecture-${generatedId.replace(/[^a-zA-Z0-9]/g, '')}`;

  useEffect(() => {
    let cancelled = false;

    const renderDiagram = async () => {
      if (!architecture.trim()) return;

      setError(false);

      mermaid.initialize({
        startOnLoad: false,
        theme: 'base',
        securityLevel: 'strict',
        themeVariables: {
          darkMode: true,
          background: '#0D0F17',
          primaryColor: '#171B2A',
          primaryTextColor: '#E4E4E7',
          primaryBorderColor: '#59658F',
          lineColor: '#8B9CF6',
          secondaryColor: '#111827',
          tertiaryColor: '#151923',
          fontFamily: 'Inter, sans-serif',
        },
      });

      try {
        const { svg } = await mermaid.render(diagramId, architecture);

        if (cancelled || !diagramRef.current) return;

        diagramRef.current.innerHTML = svg;

        const svgElement = diagramRef.current.querySelector('svg');

        if (svgElement) {
          svgElement.style.width = '100%';
          svgElement.style.height = 'auto';
          svgElement.style.maxWidth = '100%';
          svgElement.setAttribute('preserveAspectRatio', 'xMidYMid meet');
        }
      } catch (err) {
        console.error('Architecture diagram rendering failed:', err);

        if (!cancelled) {
          setError(true);
        }
      }
    };

    renderDiagram();

    return () => {
      cancelled = true;
    };
  }, [architecture, diagramId]);

  return (
    <div className="mt-10 overflow-hidden rounded-xl border border-white/10 bg-[#0D0F17]">
      {/* Diagram Header */}
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-7">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-300">
            Architecture Overview
          </p>
          <p className="mt-1 text-xs text-zinc-600">Application layers and data flow</p>
        </div>

        <span className="rounded-full border border-white/10 px-3 py-1 text-[10px] uppercase tracking-wider text-zinc-500">
          System Design
        </span>
      </div>

      {/* Diagram */}
      <div className="overflow-x-auto p-5 sm:p-8 lg:p-10">
        {error ? (
          <p className="py-12 text-center text-sm text-zinc-500">
            Unable to render the architecture diagram.
          </p>
        ) : (
          <div
            ref={diagramRef}
            className="mx-auto w-full min-w-[500px]"
            role="img"
            aria-label="Project system architecture diagram"
          />
        )}
      </div>
    </div>
  );
}
