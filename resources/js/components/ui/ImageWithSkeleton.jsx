import React, { useState } from 'react';
import { Skeleton } from './Skeleton';
import { ImageIcon } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

const ImageWithSkeleton = ({ src, alt, className, containerClassName, fallback }) => {
    const [loaded, setLoaded] = useState(false);
    const [error, setError] = useState(false);

    const defaultImage = '/images/1.jpg';
    const effectiveSrc = (src && !error) ? src : defaultImage;

    return (
        <div className={twMerge("relative overflow-hidden", containerClassName)}>
            {!loaded && (
                <Skeleton className={twMerge("absolute inset-0 z-10", className)} />
            )}
            <img
                src={effectiveSrc}
                alt={alt || "Masteri West Heights"}
                className={twMerge(
                    "transition-opacity duration-700",
                    loaded ? "opacity-100" : "opacity-0",
                    className,
                    (error || !src) && "grayscale-[0.2] opacity-60"
                )}
                onLoad={() => setLoaded(true)}
                onError={() => {
                    if (!error) setError(true);
                    setLoaded(true); // Stop skeleton if we hit error and show fallback
                }}
            />
        </div>
    );
};

export { ImageWithSkeleton };
