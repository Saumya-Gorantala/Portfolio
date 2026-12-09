import { createContext, forwardRef, useContext, useEffect, type HTMLAttributes, type KeyboardEvent } from 'react';
import useEmblaCarousel, { type UseEmblaCarouselType } from 'embla-carousel-react';
import { cn } from '@/lib/utils';

export type CarouselApi = UseEmblaCarouselType[1];
type CarouselProps = HTMLAttributes<HTMLDivElement> & {
  opts?: Parameters<typeof useEmblaCarousel>[0];
  setApi?: (api: CarouselApi) => void;
};

const CarouselViewport = createContext<UseEmblaCarouselType[0] | null>(null);

export const Carousel = forwardRef<HTMLDivElement, CarouselProps>(
  ({ opts, setApi, className, children, ...props }, ref) => {
    const [viewportRef, api] = useEmblaCarousel(opts);

    useEffect(() => {
      if (api) setApi?.(api);
    }, [api, setApi]);

    function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        api?.scrollPrev();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        api?.scrollNext();
      }
    }

    return (
      <CarouselViewport.Provider value={viewportRef}>
        <div ref={ref} onKeyDownCapture={handleKeyDown} className={cn('relative', className)} role="region" aria-roledescription="carousel" {...props}>
          {children}
        </div>
      </CarouselViewport.Provider>
    );
  },
);
Carousel.displayName = 'Carousel';

export const CarouselContent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    const viewportRef = useContext(CarouselViewport);
    if (!viewportRef) throw new Error('CarouselContent must be used within a Carousel');

    return (
      <div ref={viewportRef} className="overflow-hidden">
        <div ref={ref} className={cn('flex -ml-4', className)} {...props} />
      </div>
    );
  },
);
CarouselContent.displayName = 'CarouselContent';

export const CarouselItem = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} role="group" aria-roledescription="slide" className={cn('min-w-0 shrink-0 grow-0 basis-full pl-4', className)} {...props} />
  ),
);
CarouselItem.displayName = 'CarouselItem';
