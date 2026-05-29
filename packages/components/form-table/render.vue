<template>
    <el-form-item
        :label="label"
        :prop="prop"
        :style="style"
        :class="className"
    >
        <el-input
            v-if="type === 'input'"
            v-bind="props"
            v-model="queryForm[props?.model as string]"
        >
            <template v-for="c in children" #[c.slotName]>
                <slot />
            </template>
        </el-input>

        <el-select
            v-else-if="type === 'select'"
            v-bind="props"
            v-model="queryForm[props?.model as string]"
        >
            <el-option
                v-for="option in props?.options"
                :key="option[props?.props?.value] || option.value"
                :label="option[props?.props?.label] || option.label"
                :value="option[props?.props?.value] || option.value"
                :disabled="option[props?.props?.disabled] || option.disabled"
            />
        </el-select>

        <el-date-picker
            v-else-if="type === 'datetimerange'"
            v-bind="props"
            v-model="queryForm[props?.model as string]"
            type="datetimerange"
        />

        <el-button
            v-else-if="type === 'button'"
            v-bind="props"
        >
            <span v-if="text">
                {{ text }}
            </span>
            <template v-for="c in children" #[c.slotName]>
                <slot />
            </template>
        </el-button>
    </el-form-item>
</template>

<script lang="ts" setup>
import { useAttrs } from 'vue'

type Type = 'input' | 'select' | 'datetimerange' | 'button'

export interface Props {
    type: Type
    prop?: string
    label?: string
    text?: string
    style?: any
    className?: string
    props?: {
        model?: string
        [key: string]: any
    }
    children?: (Props & { slotName: string })[]
}

defineProps<Props>()
const queryForm = useAttrs().model as Record<string, any>
</script>
