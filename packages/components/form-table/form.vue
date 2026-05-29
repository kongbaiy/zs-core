<template>
    <zs-form-layout
        inline
        :model="queryForm"
    >
        <template v-if="$slots.formAction" #action>
            <slot name="formAction" />
        </template>
        <render
            v-for="(item, index) in config"
            :key="index"
            v-bind="item"
            :model="queryForm"
        >
            <template v-if="item.children?.length">
                <render
                    v-for="(child, cIndex) in item.children"
                    :key="cIndex"
                    v-bind="child"
                    :model="queryForm"
                />
            </template>
        </render>
    </zs-form-layout>
</template>

<script lang="ts" setup>
import { useAttrs } from 'vue'

import Render from './render.vue'
import type { Props as RenderProps } from './render.vue'

export interface Props {
    config: RenderProps[]
}

defineProps<Props>()
const queryForm = useAttrs().model as Record<string, any>
</script>
