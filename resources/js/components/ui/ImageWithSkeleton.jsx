import React, { useState } from 'react';
import { Skeleton } from './Skeleton';
import { ImageIcon } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

const ImageWithSkeleton = ({ src, alt, className, containerClassName, fallback }) => {
    const [loaded, setLoaded] = useState(false);
    const [error, setError] = useState(false);

    return (
        <div className={twMerge("relative overflow-hidden", containerClassName)}>
            {!loaded && !error && (
                <Skeleton className={twMerge("absolute inset-0 z-10", className)} />
            )}
            {error ? (
                fallback || (
                    <div className={twMerge("absolute inset-0 flex items-center justify-center bg-slate-100 text-slate-300", className)}>
                        <ImageIcon size={40} />
                    </div>
                )
            ) : (
                <img
                    src={src}
                    alt={alt}
                    className={twMerge(
                        "transition-opacity duration-500",
                        loaded ? "opacity-100" : "opacity-0",
                        className
                    )}
                    onLoad={() => setLoaded(true)}
                    onError={() => setError(true)}
                />
            )}
        </div>
    );
};

export { ImageWithSkeleton };
