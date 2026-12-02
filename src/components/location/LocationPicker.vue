<script setup lang="ts">
import { ref, shallowRef, onMounted, onBeforeUnmount } from 'vue';
import L from 'leaflet';
import MapCanvas from './MapCanvas.vue';
import { getLocatedImages, type LocatedImage, type PhotoLocation } from '@/api/location';
import { createPhotoCluster, createPhotoMarker, photoThumbnail } from '@/maps/photoMarkers';
import { ElMessage } from 'element-plus';

const props = defineProps<{ initial: PhotoLocation | null }>();
const emit = defineEmits<{ confirm: [value: PhotoLocation] }>();
const selected = ref<PhotoLocation | null>(props.initial ? { ...props.initial } : null);
const latitude = ref<number | undefined>(props.initial?.latitude);
const longitude = ref<number | undefined>(props.initial?.longitude);
const name = ref(props.initial?.name || '');
const locating = ref(false);
const photos = shallowRef<LocatedImage[]>([]);
const selectedPhoto = shallowRef<LocatedImage | null>(null);
const loadingPhotos = ref(true);
const photoLoadFailed = ref(false);
let map: L.Map | undefined;
let marker: L.Marker | undefined;
let clusters: L.MarkerClusterGroup;
let fitOnLoad = true;
let alive = true;
const icon = L.divIcon({ className: 'location-pin', html: '<span></span>', iconSize: [24, 24], iconAnchor: [12, 12] });

const placePin = (point: L.LatLng) => {
    if (!map) return;
    if (marker) marker.setLatLng(point);
    else {
        const pin = L.marker(point, { icon, draggable: true, zIndexOffset: 1000, title: '拖动调整位置' }).addTo(map);
        pin.on('dragend', () => {
            const position = pin.getLatLng();
            choose(position.lat, position.lng);
        });
        marker = pin;
    }
};

const choose = (lat: number, lng: number, zoom?: number) => {
    const point = L.latLng(lat, lng).wrap();
    selectedPhoto.value = null;
    selected.value = {
        latitude: Number(point.lat.toFixed(7)),
        longitude: Number(point.lng.toFixed(7)),
        name: name.value,
        source: 'manual',
    };
    latitude.value = selected.value.latitude;
    longitude.value = selected.value.longitude;
    placePin(point);
    if (zoom !== undefined) map?.setView(point, zoom, { animate: false });
};

const choosePhoto = (photo: LocatedImage) => {
    const location = photo.location;
    name.value = location.name;
    // A spiderfied marker is temporarily offset from its original location.
    choose(location.latitude, location.longitude, Math.max(map?.getZoom() ?? 16, 16));
    selectedPhoto.value = photo;
};

const showAllPhotos = () => {
    if (!map || !photos.value.length) return;
    const points = photos.value.map(({ location }) => L.latLng(location.latitude, location.longitude));
    map.fitBounds(L.latLngBounds(points), { padding: [36, 36], maxZoom: 14 });
};

const loadPhotos = async () => {
    loadingPhotos.value = true;
    photoLoadFailed.value = false;
    try {
        const result = await getLocatedImages();
        if (!alive) return;
        photos.value = result.images;
        if (map) clusters.addLayers(result.images.map(photo => createPhotoMarker(photo, choosePhoto)));
        if (!selected.value && fitOnLoad) showAllPhotos();
    } catch {
        if (alive) photoLoadFailed.value = true;
    } finally {
        if (alive) loadingPhotos.value = false;
    }
};

const ready = (instance: L.Map) => {
    const firstMap = !map;
    map = instance;
    marker = undefined;
    clusters = createPhotoCluster().addTo(instance);
    clusters.addLayers(photos.value.map(photo => createPhotoMarker(photo, choosePhoto)));
    if (selected.value) {
        const point = L.latLng(selected.value.latitude, selected.value.longitude);
        placePin(point);
        if (firstMap) instance.setView(point, 14);
    }
    instance.on('movestart', () => { fitOnLoad = false; });
    instance.on('click', (event: L.LeafletMouseEvent) => choose(event.latlng.lat, event.latlng.lng));
};
const jump = () => {
    const lat = latitude.value, lng = longitude.value;
    if (lat == null || lng == null || !Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) {
        ElMessage.warning('请输入有效的纬度（-90～90）和经度（-180～180）');
        return false;
    }
    choose(lat, lng, 14);
    return true;
};
const locate = () => {
    if (!navigator.geolocation) { ElMessage.warning('当前浏览器不支持定位'); return; }
    locating.value = true;
    navigator.geolocation.getCurrentPosition((position) => {
        if (!alive) return;
        locating.value = false;
        choose(position.coords.latitude, position.coords.longitude, 14);
    }, () => {
        if (!alive) return;
        locating.value = false;
        ElMessage.warning('无法获取当前位置，可直接在地图选点');
    }, { timeout: 10000 });
};
const confirm = () => {
    if (latitude.value !== selected.value?.latitude || longitude.value !== selected.value?.longitude) {
        if (!jump()) return;
    }
    if (!selected.value) return;
    emit('confirm', { ...selected.value, name: name.value.trim(), source: name.value.trim() === props.initial?.name ? selected.value.source : 'manual' });
};
onMounted(loadPhotos);
onBeforeUnmount(() => { alive = false; });
</script>

<template>
    <div class="picker">
        <div class="picker-map">
            <MapCanvas @ready="ready" />
            <el-button v-if="photos.length" class="show-all-photos" size="small" @click="showAllPhotos">显示全部地点</el-button>
        </div>
        <div class="picker-tools">
            <div class="picker-hint" role="status">
                <template v-if="loadingPhotos">正在读取照片位置…</template>
                <template v-else-if="photoLoadFailed">
                    照片位置加载失败 <el-button link type="primary" @click="loadPhotos">重试</el-button>
                </template>
                <template v-else-if="selectedPhoto">
                    <img :src="photoThumbnail(selectedPhoto.src)" alt="" />
                    <span class="chosen-photo" :title="selectedPhoto.title">{{ selectedPhoto.title || '未命名照片' }}</span>
                </template>
                <template v-else>{{ photos.length ? '点击照片标记复用地点，或在地图上选点' : '点击地图或拖动标记选择地点' }}</template>
            </div>
            <el-button size="small" :loading="locating" @click="locate">我的位置</el-button>
        </div>
        <el-input v-model="name" placeholder="地点名称（可选）" maxlength="200" />
        <div class="coordinate-row">
            <el-input-number v-model="latitude" aria-label="纬度" placeholder="纬度" :min="-90" :max="90" :precision="7" :controls="false" />
            <el-input-number v-model="longitude" aria-label="经度" placeholder="经度" :min="-180" :max="180" :precision="7" :controls="false" />
            <el-button @click="jump">定位坐标</el-button>
        </div>
        <div class="picker-footer"><el-button type="primary" :disabled="!selected" @click="confirm">使用此位置</el-button></div>
    </div>
</template>

<style scoped>
.picker { display: flex; flex-direction: column; gap: 14px; }
.picker-map { position: relative; height: min(48vh, 420px); border-radius: 10px; overflow: hidden; }
.show-all-photos { position: absolute; top: 12px; right: 12px; z-index: 1; box-shadow: 0 2px 12px #0001; }
.picker-tools { display: flex; justify-content: space-between; gap: 12px; align-items: center; color: #737c78; font-size: 13px; }
.picker-hint { display: flex; align-items: center; gap: 8px; min-width: 0; }
.picker-hint img { width: 24px; height: 24px; flex: none; border-radius: 4px; object-fit: cover; }
.chosen-photo { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.coordinate-row { display: flex; gap: 10px; }
.coordinate-row .el-input-number { width: 0; flex: 1; }
.picker-footer { display: flex; justify-content: flex-end; }
:deep(.location-pin) { background: none; border: none; }
:deep(.location-pin span) { display: block; width: 24px; height: 24px; border: 4px solid white; border-radius: 50%; background: #287459; box-shadow: 0 2px 10px #0005; }
</style>
