import { useEffect, useRef } from 'react';
import { mountKitDiagram } from '../kit/runtime';

interface DiagramBoxProps {
  spec: Record<string, unknown>;
}

export default function DiagramBox({ spec }: DiagramBoxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return mountKitDiagram(el, spec);
  }, [spec]);

  return <div className="dg" ref={ref} data-icon-base="./assets/icons/" />;
}
