<template>
    <el-container :style="style" class="layout-container">
        <el-header class="b-1px b-#F4F9FD b-b-solid bg-#F4F9FD">
            <section class="h-full flex-v-center justify-between">
                <slot name="header" />
            </section>
        </el-header>

        <slot>
            <el-container class="h-full overflow-hidden pb-6">
                <el-aside width="208px" class="ml-4 bg-#fff h-full rounded-4">
                    <el-scrollbar>
                        <zs-menu :menu-key="menuKey" />
                    </el-scrollbar>
                </el-aside>
                <el-main class="mr-4 bg-#f7f9fd h-full p0!">
                    <div class="ml-6 h-full bg-#fff rounded-4">
                        <div v-if="route.meta.hideMenu" class="go-back" @click="handleGoBack">
                            <el-icon>
                                <back />
                            </el-icon>
                            返回
                        </div>
                        <el-scrollbar
                            :wrap-style="`padding: ${route.meta.hideMenu ? '6px' : '20px'} 20px 20px;`"
                            :style="{
                                height: route.meta.hideMenu ? `calc(100% - 32px)` : '100%',
                            }"
                        >
                            <router-view v-slot="{ Component }">
                                <keep-alive :key="componentKey">
                                    <component :is="Component" v-if="route.meta.keepAlive" />
                                </keep-alive>
                                <component :is="Component" v-if="!route.meta.keepAlive" />
                            </router-view>
                        </el-scrollbar>
                    </div>
                </el-main>
            </el-container>
        </slot>
    </el-container>
</template>

<script lang="ts" setup>
import { Back } from '@element-plus/icons-vue'
import { ref } from 'vue'
import { onBeforeRouteUpdate, useRoute } from 'vue-router'

import type { RouteLocation } from 'vue-router'

defineProps<{
    menuKey: string
    style?: string | object
}>()

const route = useRoute()
const router = useRouter()

const componentKey = ref<number>()

const componentInclude: string[] = []

addComponentInclude(route)

onBeforeRouteUpdate(useComponentInclude)

function handleGoBack() {
    router.go(-1)
}

function addComponentInclude(to: RouteLocation) {
    if (to.meta.keepAlive) componentInclude.push(...(to.meta.include || []) as string[], to.name as string)
}

function useComponentInclude(to: RouteLocation, from: RouteLocation) {
    addComponentInclude(to)

    if (to.meta.include && !componentInclude.includes(from.name as string)) componentKey.value = Date.now()
}
</script>

<style lang="scss" scoped>
:deep(.el-header) {
    @apply h-41px;
}

:deep(.el-scrollbar__view) {
    @apply h-full;
}

.el-aside {
    @apply p-12px;
}

.layout-container {
    @apply h-100vh bg-center bg-no-repeat bg-cover bg-[#f4f9fd];
}

.breadcrumb-shadow {
    box-shadow: 0 2px 8px 0 rgb(0, 0, 0, 0.8);
}

.go-back {
    @apply flex items-center ml-6 p-y-4px lh-24px text-16px text-#666 cursor-pointer;

    &:hover {
        @apply text-#333;
    }
}
</style>
