<template>
    <zs-table v-loading="loading" :data="tableData" class="mt-5 w-full">
        <el-table-column
            v-for="item, index in tableColumn"
            :key="index"
            v-bind="item"
        >
            <template #[item.slotName]="{ row }">
                <slot :name="item.prop" :row="row" :prop="item.prop" />
            </template>
        </el-table-column>
    </zs-table>
</template>

<script lang="ts" setup>
interface BaseProps {
    type?: string
    class?: string
    prop?: string
    width?: string
    slotName?: string
    style?: Record<string, string | number>
    props?: Record<string, string | number>
    [key: string]: any
}

export interface TableColumn extends BaseProps {
    children?: BaseProps[]
}

export interface Props {
    tableData?: any[]
    tableColumn?: BaseProps[]
    loading?: boolean
}

withDefaults(defineProps<Props>(), {
    loading: false,
})
</script>
