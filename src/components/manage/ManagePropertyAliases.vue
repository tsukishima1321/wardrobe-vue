<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import { Plus, Search } from '@element-plus/icons-vue';
import { deletePropertyAlias, listPropertyAliases, propertyAliasErrorMessage, savePropertyAlias } from '@/api/propertyAliases';
import type { PropertyValueAlias } from '@/api/propertyAliases';

const aliases = ref<PropertyValueAlias[]>([]);
const query = ref('');
const loading = ref(false);
const saving = ref(false);
const deleting = ref<number>();
const editorOpen = ref(false);
const editingId = ref<number>();
const alias = ref('');
const canonicalValue = ref('');

const filteredAliases = computed(() => {
    const term = query.value.trim().toLowerCase();
    return aliases.value.filter(row =>
        row.alias.toLowerCase().includes(term) || row.canonicalValue.toLowerCase().includes(term),
    );
});

const load = async () => {
    loading.value = true;
    try {
        aliases.value = await listPropertyAliases();
    } catch (error) {
        ElMessage.error(propertyAliasErrorMessage(error, '无法加载属性别名。'));
    } finally {
        loading.value = false;
    }
};

const openEditor = (row?: PropertyValueAlias) => {
    editingId.value = row?.id;
    alias.value = row?.alias ?? '';
    canonicalValue.value = row?.canonicalValue ?? '';
    editorOpen.value = true;
};

const save = async () => {
    if (saving.value || !alias.value.trim() || !canonicalValue.value.trim()) return;
    saving.value = true;
    try {
        const saved = await savePropertyAlias({
            alias: alias.value.trim(),
            canonicalValue: canonicalValue.value.trim(),
        }, editingId.value);
        aliases.value = [...aliases.value.filter(row => row.id !== saved.id), saved]
            .sort((a, b) => a.alias.localeCompare(b.alias));
        editorOpen.value = false;
    } catch (error) {
        ElMessage.error(propertyAliasErrorMessage(error, '无法保存属性别名。'));
    } finally {
        saving.value = false;
    }
};

const remove = async (row: PropertyValueAlias) => {
    try {
        await ElMessageBox.confirm(`删除「${row.alias}」到「${row.canonicalValue}」的映射？`, '删除别名', {
            confirmButtonText: '删除',
            cancelButtonText: '取消',
        });
    } catch {
        return;
    }
    deleting.value = row.id;
    try {
        await deletePropertyAlias(row.id);
        aliases.value = aliases.value.filter(alias => alias.id !== row.id);
    } catch (error) {
        ElMessage.error(propertyAliasErrorMessage(error, '无法删除属性别名。'));
    } finally {
        deleting.value = undefined;
    }
};

onMounted(load);
</script>

<template>
    <el-card class="manage-content aliases-card">
        <div class="aliases-header">
            <h2>属性别名</h2>
            <el-button type="primary" :icon="Plus" :disabled="loading" @click="openEditor()">新增别名</el-button>
        </div>
        <el-input v-model="query" :prefix-icon="Search" placeholder="搜索别名或标准名称"
            aria-label="搜索别名或标准名称" clearable class="alias-search" />
        <el-table :data="filteredAliases" row-key="id" v-loading="loading" max-height="calc(100vh - 235px)"
            :empty-text="query.trim() ? '未找到匹配的别名' : '暂无别名'">
            <el-table-column prop="alias" label="别名" min-width="84" />
            <el-table-column prop="canonicalValue" label="标准名称" min-width="84" />
            <el-table-column label="操作" width="100" align="right">
                <template #default="{ row }">
                    <el-button link type="primary" @click="openEditor(row)">编辑</el-button>
                    <el-button link type="danger" :loading="deleting === row.id" @click="remove(row)">删除</el-button>
                </template>
            </el-table-column>
        </el-table>
    </el-card>

    <el-dialog v-model="editorOpen" :title="editingId === undefined ? '新增别名' : '编辑别名'"
        width="min(92vw, 440px)" append-to-body :close-on-click-modal="false"
        :close-on-press-escape="!saving" :show-close="!saving">
        <el-form id="property-alias-form" label-position="top" @submit.prevent="save">
            <el-form-item label="别名">
                <el-input v-model="alias" maxlength="100" :disabled="saving" autofocus />
            </el-form-item>
            <el-form-item label="标准名称">
                <el-input v-model="canonicalValue" maxlength="100" :disabled="saving" />
            </el-form-item>
        </el-form>
        <template #footer>
            <el-button :disabled="saving" @click="editorOpen = false">取消</el-button>
            <el-button type="primary" native-type="submit" form="property-alias-form"
                :disabled="!alias.trim() || !canonicalValue.trim()" :loading="saving">保存</el-button>
        </template>
    </el-dialog>
</template>

<style scoped>
.aliases-card {
    flex: 1;
    min-width: 0;
    max-width: 760px;
    height: fit-content;
    margin: 20px;
}

.aliases-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 12px;
    margin-bottom: 16px;
}

.aliases-header h2 { margin: 0; font-size: 17px; }
.alias-search { max-width: 320px; margin-bottom: 12px; }

@media (max-width: 600px) {
    .aliases-card { margin: 12px; }
}
</style>
