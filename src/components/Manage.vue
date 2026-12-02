<script setup lang="ts">
import {
    Memo,
    Box,
    Tickets,
    PriceTag,
    Expand,
    Fold,
} from '@element-plus/icons-vue'
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import ManageOcr from './manage/ManageOcr.vue'
import ManageBackup from './manage/ManageBackup.vue'
import ManageUserDict from './manage/ManageUserDict.vue'
import ManagePropertyAliases from './manage/ManagePropertyAliases.vue'
import Config from './manage/Config.vue'

const route = useRoute();
const activeIndex = ref('1');
watch(() => route.query.section, (section) => {
    if (section === 'config') activeIndex.value = '4';
}, { immediate: true });
const isMenuCollapsed = ref(false);

const handleSelect = (key: string, keyPath: string[]) => {
    activeIndex.value = key;
}

// 切换菜单折叠状态
const toggleMenuCollapse = () => {
    isMenuCollapsed.value = !isMenuCollapsed.value;
}
</script>

<template>
    <el-row class="manage">
        <el-col :span="isMenuCollapsed ? 1 : 8">
            <div class="menu-container">
                <!-- 折叠/展开按钮 -->
                <div class="menu-toggle-btn">
                    <el-button :icon="isMenuCollapsed ? Expand : Fold" @click="toggleMenuCollapse" type="primary"
                        text />
                </div>

                <el-menu :default-active="activeIndex" @select="handleSelect" :collapse="isMenuCollapsed"
                    :collapse-transition="true">
                    <el-menu-item index="0">
                    </el-menu-item>
                    <el-menu-item index="1">
                        <el-icon>
                            <Memo />
                        </el-icon>
                        <span>OCR任务</span>
                    </el-menu-item>
                    <el-menu-item index="2">
                        <el-icon>
                            <Box />
                        </el-icon>
                        <span>备份管理</span>
                    </el-menu-item>
                    <el-menu-item index="3">
                        <el-icon>
                            <Tickets />
                        </el-icon>
                        <span>用户词典</span>
                    </el-menu-item>
                    <el-menu-item index="4">
                        <el-icon>
                            <Expand />
                        </el-icon>
                        <span>配置</span>
                    </el-menu-item>
                    <el-menu-item index="5">
                        <el-icon><PriceTag /></el-icon>
                        <span>属性别名</span>
                    </el-menu-item>
                </el-menu>
            </div>
        </el-col>
        <ManageOcr v-if="activeIndex === '1'" />
        <ManageBackup v-if="activeIndex === '2'" />
        <ManageUserDict v-if="activeIndex === '3'" />
        <Config v-if="activeIndex === '4'" />
        <ManagePropertyAliases v-if="activeIndex === '5'" />
    </el-row>
</template>

<style scoped>
.el-col {
    min-width: 60px;
    max-width: 180px;
}

.menu-container {
    position: relative;
    height: 100%;
}

.menu-toggle-btn {
    position: absolute;
    top: 10px;
    right: 10px;
    z-index: 1000;
}

.el-menu {
    height: 100%;
    border-right: none;
}

.manage {
    margin: 0 auto;
    height: calc(100vh - 60px);
    background-color: #f0f2f5;
}
</style>
