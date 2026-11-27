import React, { useEffect, useState } from 'react';
import { CharacterProfile } from '../data/archiveData';
import { CharacterIllustration } from './CharacterIllustration';

interface CharacterPortraitProps {
  character: CharacterProfile;
  className?: string;
  fallbackClassName?: string;
}

export const CharacterPortrait: React.FC<CharacterPortraitProps> = ({
  character,
  className = 'w-full h-full object-cover',
  fallbackClassName = 'w-28 h-28',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [character.imageUrl]);

  if (imgFailed) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <CharacterIllustration id={character.id} className={fallbackClassName} />
      </div>
    );
  }

  return (
    <img
      src={character.imageUrl}
      alt={`${character.name} 일러스트`}
      referrerPolicy="no-referrer"
      onError={() => setImgFailed(true)}
      className={className}
    />
  );
};
