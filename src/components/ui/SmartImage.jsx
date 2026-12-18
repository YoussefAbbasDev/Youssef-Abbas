import { forwardRef, useEffect, useRef, useState } from 'react';
import { ImageOff } from 'lucide-react';

function assignRef(ref, node) {
  if (typeof ref === 'function') {
    ref(node);
  } else if (ref) {
    ref.current = node;
  }
}

/**
 * Image with a built-in skeleton. The parent element must be `relative` and
 * already reserve the final aspect ratio so nothing shifts when the image lands.
 */
const SmartImage = forwardRef(function SmartImage(
  {
    src,
    alt,
    className = '',
    loading = 'lazy',
    decoding = 'async',
    fetchPriority,
    onLoad,
    onError,
    ...imgProps
  },
  ref,
) {
  const [state, setState] = useState('loading');
  const imgRef = useRef(null);

  const setRef = (node) => {
    imgRef.current = node;
    assignRef(ref, node);
  };

  useEffect(() => {
    setState('loading');
    const img = imgRef.current;
    if (img?.complete) {
      setState(img.naturalWidth > 0 ? 'loaded' : 'error');
    }
  }, [src]);

  return (
    <>
      {state === 'loading' ? (
        <span
          className="pointer-events-none absolute inset-0 animate-pulse bg-line/40 motion-reduce:animate-none"
          aria-hidden="true"
        />
      ) : null}
      {state === 'error' ? (
        <span
          className="pointer-events-none absolute inset-0 flex items-center justify-center bg-line/20 text-muted"
          aria-hidden="true"
        >
          <ImageOff className="h-5 w-5" />
        </span>
      ) : null}
      <img
        ref={setRef}
        src={src}
        alt={alt}
        loading={loading}
        decoding={decoding}
        fetchpriority={fetchPriority}
        onLoad={(event) => {
          setState('loaded');
          onLoad?.(event);
        }}
        onError={(event) => {
          setState('error');
          onError?.(event);
        }}
        className={`relative ${className} ${
          state === 'loaded' ? 'animate-img-in' : 'opacity-0'
        }`}
        {...imgProps}
      />
    </>
  );
});

export default SmartImage;
