import React from 'react';
import { CHIBI_STICKERS } from '../../data/family';
import { DraggableChibi } from './DraggableChibi';

interface FloatingCompanionsProps {
  visible: boolean;
}

export const FloatingCompanions: React.FC<FloatingCompanionsProps> = ({ visible }) => {
  if (!visible) return null;

  return (
    <div aria-label="Compañeritos interactivos" className="pointer-events-none fixed inset-0 z-30 hidden xl:block">
      <div className="pointer-events-auto absolute left-3 top-24">
        <DraggableChibi sticker={CHIBI_STICKERS.colibriCafe} sizeClass="w-20" showCaption={false} />
      </div>
      <div className="pointer-events-auto absolute right-3 top-28">
        <DraggableChibi sticker={CHIBI_STICKERS.tazaSombrero} sizeClass="w-20" showCaption={false} />
      </div>
      <div className="pointer-events-auto absolute right-4 bottom-24">
        <DraggableChibi sticker={CHIBI_STICKERS.mascotas} sizeClass="w-24" showCaption={false} />
      </div>
    </div>
  );
};
