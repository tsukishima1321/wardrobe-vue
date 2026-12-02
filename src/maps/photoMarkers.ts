import L from 'leaflet';
import 'leaflet.markercluster';
import 'leaflet.markercluster/dist/MarkerCluster.css';
import type { LocatedImage } from '@/api/location';
import { GetImageSrc } from '@/api/token';

export const photoThumbnail = (src: string) => GetImageSrc(`/imagebed/thumbnails/small/${src}`);

export const createPhotoCluster = (options?: L.MarkerClusterGroupOptions) => L.markerClusterGroup({
    maxClusterRadius: 60,
    spiderfyOnMaxZoom: true,
    showCoverageOnHover: false,
    iconCreateFunction: (cluster) => L.divIcon({
        html: `<span>${cluster.getChildCount()}</span>`,
        className: 'photo-cluster',
        iconSize: [48, 48],
    }),
    ...options,
});

export const createPhotoMarker = (image: LocatedImage, select: (image: LocatedImage) => void) => {
    const content = document.createElement('div');
    content.className = 'photo-marker-content';
    const thumbnail = document.createElement('img');
    thumbnail.src = photoThumbnail(image.src);
    thumbnail.alt = '';
    thumbnail.loading = 'lazy';
    content.append(thumbnail);

    return L.marker([image.location.latitude, image.location.longitude], {
        icon: L.divIcon({ className: 'photo-marker', html: content, iconSize: [48, 48], iconAnchor: [24, 24] }),
        title: image.title || '未命名照片',
        bubblingMouseEvents: false,
    }).on('click', () => select(image));
};
