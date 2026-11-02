import { useState, useEffect } from 'react';
import * as THREE from 'three';

// Cache for rasterized SVG CanvasTextures to avoid redundant network & canvas operations
const svgTextureCache = new Map<string, THREE.CanvasTexture>();

/**
 * Custom hook to load and rasterize SVGs into THREE.CanvasTexture.
 * 
 * Devicon and other remote SVGs often omit explicit `width` and `height` attributes
 * on the root `<svg>` tag (only having `viewBox`). In WebGL, `HTMLImageElement`
 * evaluates `naturalWidth` and `naturalHeight` to 0 for such SVGs, leading to
 * failed texture uploads or completely blank meshes.
 * 
 * This hook fetches the SVG markup, injects explicit width/height dimensions,
 * rasterizes it onto an offscreen HTMLCanvasElement, and returns a valid CanvasTexture.
 */
export const useSvgTexture = (url: string): THREE.CanvasTexture | null => {
    const [texture, setTexture] = useState<THREE.CanvasTexture | null>(
        () => svgTextureCache.get(url) || null
    );

    useEffect(() => {
        if (!url) return;
        if (svgTextureCache.has(url)) {
            setTexture(svgTextureCache.get(url)!);
            return;
        }

        let isMounted = true;

        const load = async () => {
            try {
                const response = await fetch(url);
                if (!response.ok) throw new Error(`HTTP ${response.status}`);
                let svgText = await response.text();

                // Inject explicit width and height if missing to resolve 0-dimension WebGL bug
                if (!/width\s*=/i.test(svgText) || !/height\s*=/i.test(svgText)) {
                    svgText = svgText.replace(/<svg\b([^>]*)>/i, '<svg$1 width="512" height="512">');
                }

                const blob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' });
                const blobUrl = URL.createObjectURL(blob);

                const img = new Image();
                img.crossOrigin = 'anonymous';

                img.onload = () => {
                    const canvas = document.createElement('canvas');
                    canvas.width = 512;
                    canvas.height = 512;
                    const ctx = canvas.getContext('2d');
                    if (ctx) {
                        ctx.clearRect(0, 0, 512, 512);
                        // Draw centered with minimal padding so the logo fills the circular area nicely
                        ctx.drawImage(img, 12, 12, 488, 488);
                    }
                    URL.revokeObjectURL(blobUrl);

                    const canvasTexture = new THREE.CanvasTexture(canvas);
                    canvasTexture.colorSpace = THREE.SRGBColorSpace;
                    canvasTexture.needsUpdate = true;

                    svgTextureCache.set(url, canvasTexture);
                    if (isMounted) {
                        setTexture(canvasTexture);
                    }
                };

                img.onerror = (e) => {
                    URL.revokeObjectURL(blobUrl);
                    console.error('Failed to render SVG image', url, e);
                };

                img.src = blobUrl;
            } catch (err) {
                console.error('Error fetching SVG for texture:', url, err);
            }
        };

        load();

        return () => {
            isMounted = false;
        };
    }, [url]);

    return texture;
};
