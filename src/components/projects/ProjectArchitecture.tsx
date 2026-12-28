'use client';

import { useEffect, useRef } from 'react';
import mermaid from 'mermaid';


type ProjectArchitectureProps = {
  architecture: string;
};

export default function ProjectArchitecture({ architecture }: ProjectArchitectureProps) {
  const diagramRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const renderDiagram = async () => {
      mermaid.initialize({
        startOnLoad: false,
        theme: 'dark',
        securityLevel: 'strict',
      });

      const { svg } = await mermaid.render('project-architecture-diagram', architecture);

      if (diagramRef.current) {
        diagramRef.current.innerHTML = svg;
        const svgElement = diagramRef.current.querySelector('svg');

        if (svgElement) {
          svgElement.style.width = '100%';
          svgElement.style.height = 'auto';
          svgElement.style.maxWidth = '100%';
        }
      }
    };

    renderDiagram();
  }, [architecture]);

  return (
    <div className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-[#0D0F17] p-4 sm:p-6">
      <div
        ref={diagramRef}
        className="w-full overflow-x-auto"
        role="img"
        aria-label="Khattri Bank system architecture showing the access, application, data and integration layers"
      />
    </div>
  );
}
