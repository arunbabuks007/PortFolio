import { useEffect, useRef } from 'react';

export default function ProtectedPortrait({ src, label, ...props }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const image = new Image();
    image.onload = () => {
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      canvas.getContext('2d')?.drawImage(image, 0, 0);
    };
    image.src = src;
    return () => { image.onload = null; };
  }, [src]);

  return (
    <canvas
      {...props}
      ref={ref}
      role="img"
      aria-label={label}
      draggable={false}
      onContextMenu={(event) => event.preventDefault()}
      onDragStart={(event) => event.preventDefault()}
    />
  );
}
