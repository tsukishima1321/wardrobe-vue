<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue';
import { Search, Picture } from '@element-plus/icons-vue';
import { ElMessage } from 'element-plus';
import { ResponseWithError } from '@/api/token';
import type { ImageProperty } from '@/api/componentRequests';
import { searchSauceNao, sauceNaoErrorMessage, type SauceNaoResult } from '@/api/saucenao';

const props = withDefaults(defineProps<{
    image: File | string;
    apply: (properties: ImageProperty[]) => void | Promise<void>;
    confirmText?: string;
    size?: 'small' | 'default' | 'large';
    disabled?: boolean;
}>(), {
    confirmText: '填入属性',
    size: 'small',
});

const visible = ref(false);
const loading = ref(false);
const saving = ref(false);
const error = ref('');
const needsConfig = ref(false);
const results = ref<SauceNaoResult[]>([]);
const selection = ref<number>();
const selected = computed(() => selection.value === undefined ? undefined : results.value[selection.value]);
let requestId = 0;

watch(() => props.image, () => {
    visible.value = false;
}, { flush: 'sync' });

watch(visible, (open) => {
    if (!open) requestId++;
}, { flush: 'sync' });

onBeforeUnmount(() => { requestId++; });

async function lookup() {
    const id = ++requestId;
    visible.value = true;
    loading.value = true;
    error.value = '';
    needsConfig.value = false;
    results.value = [];
    selection.value = undefined;
    try {
        const matches = await searchSauceNao(props.image);
        if (id === requestId) results.value = matches;
    } catch (cause) {
        if (id !== requestId) return;
        error.value = sauceNaoErrorMessage(cause, '识图失败，请重试。');
        needsConfig.value = cause instanceof ResponseWithError && cause.data?.code === 'not_configured';
    } finally {
        if (id === requestId) loading.value = false;
    }
}

async function confirm() {
    const properties = selected.value?.properties;
    if (!properties?.length || saving.value) return;
    saving.value = true;
    try {
        await props.apply(properties);
        visible.value = false;
    } catch (cause) {
        ElMessage.error(sauceNaoErrorMessage(cause, '保存属性失败，请重试。'));
    } finally {
        saving.value = false;
    }
}
</script>

<template>
    <el-button :icon="Search" :size="size" :disabled="disabled || saving" @click="lookup">识图</el-button>
    <el-dialog v-model="visible" title="SauceNAO 识图" width="min(92vw, 620px)" append-to-body
        :close-on-click-modal="false" :close-on-press-escape="!saving" :show-close="!saving">
        <p v-if="loading" class="lookup-status" role="status">正在用 SauceNAO 查找相似图片…</p>
        <div v-else-if="error" class="lookup-status">
            <p role="alert">{{ error }}</p>
            <router-link v-if="needsConfig" to="/manage?section=config" @click="visible = false">打开管理配置</router-link>
            <el-button v-else size="small" @click="lookup">重试</el-button>
        </div>
        <el-empty v-else-if="!results.length" description="未找到相似图片" :image-size="72" />
        <el-radio-group v-else v-model="selection" class="lookup-results" aria-label="识图结果">
            <div v-for="(result, index) in results" :key="index" class="lookup-result"
                :class="{ 'lookup-result-selected': selection === index }">
                <el-radio :value="index" :disabled="!result.properties.length" class="lookup-choice">
                    <el-image v-if="result.thumbnail" :src="result.thumbnail" referrerpolicy="no-referrer"
                        fit="contain" alt="" class="lookup-thumb">
                        <template #error><el-icon><Picture /></el-icon></template>
                    </el-image>
                    <span v-else class="lookup-thumb"><el-icon><Picture /></el-icon></span>
                    <span class="lookup-info">
                        <strong>{{ result.title || result.index || '相似图片' }}</strong>
                        <span class="lookup-similarity">{{ result.similarity.toFixed(1) }}% 相似<span v-if="result.title && result.index"> · {{ result.index }}</span></span>
                        <span v-for="name in ['作者', '角色']" :key="name" class="lookup-property">
                            <template v-if="result.properties.some(property => property.name === name)">
                                {{ name }} · {{ result.properties.filter(property => property.name === name).map(property => property.value).join('、') }}
                            </template>
                        </span>
                        <span v-if="!result.properties.length" class="lookup-similarity">该来源缺少作者和角色</span>
                    </span>
                </el-radio>
                <a v-if="result.urls.length" :href="result.urls[0]" class="lookup-link"
                    target="_blank" rel="noopener noreferrer">来源 ↗</a>
            </div>
        </el-radio-group>
        <template #footer>
            <el-button :disabled="saving" @click="visible = false">关闭</el-button>
            <el-button type="primary" :disabled="!selected?.properties.length" :loading="saving"
                @click="confirm">{{ confirmText }}</el-button>
        </template>
    </el-dialog>
</template>

<style scoped>
.lookup-status {
    display: grid;
    justify-items: center;
    gap: 12px;
    margin: 0;
    padding: 24px 0;
    text-align: center;
}

.lookup-status p { margin: 0; }
.lookup-status a, .lookup-link { color: var(--el-color-primary); }

.lookup-results {
    display: grid;
    gap: 8px;
    max-height: min(58vh, 560px);
    overflow-y: auto;
    padding: 2px;
}

.lookup-result {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 10px;
    border: 1px solid var(--el-border-color);
    border-radius: 8px;
}

.lookup-result-selected {
    border-color: var(--el-color-primary);
    background: var(--el-color-primary-light-9);
}

.lookup-choice {
    flex: 1;
    min-width: 0;
    height: auto;
    margin: 0;
}

.lookup-choice :deep(.el-radio__label) {
    display: flex;
    align-items: center;
    gap: 10px;
    flex: 1;
    min-width: 0;
    white-space: normal;
    color: var(--el-text-color-primary);
}

.lookup-thumb {
    display: grid;
    place-items: center;
    width: 64px;
    height: 64px;
    flex: 0 0 64px;
    background: var(--el-fill-color-light);
    border-radius: 4px;
    color: var(--el-text-color-secondary);
}

.lookup-info {
    display: grid;
    min-width: 0;
    gap: 3px;
    overflow-wrap: anywhere;
}

.lookup-similarity { font-size: 12px; color: var(--el-text-color-secondary); }
.lookup-property:empty { display: none; }
.lookup-link { font-size: 12px; white-space: nowrap; }
@media (max-width: 450px) {
    .lookup-thumb { width: 44px; height: 52px; flex-basis: 44px; }
}
</style>
