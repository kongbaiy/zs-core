<template>
    <create-form
        :model="queryForm"
        :config="config"
        @submit="handleSubmit"
        @before-reset="handleReset"
    >
        <template v-if="$slots.formAction" #formAction>
            <slot name="formAction" />
        </template>
    </create-form>

    <slot
        v-if="$slots.table"
        name="table"
        :data="tableData"
    />

    <create-table
        v-else
        :table-data="tableData"
        :table-column="tableColumn"
        :loading="loading"
    >
        <template v-for="(_s, key) in $slots" #[key]="{ row, prop }" :key="key">
            <slot :name="prop" :row="row" />
        </template>
    </create-table>

    <zs-pagination
        v-model:current-page="queryForm.page"
        v-model:page-size="queryForm.limit"
        :total="totalCount"
        @current-change="handlePaginationChange"
    />
</template>

<script lang="ts" setup>
import { useQuery } from '@packages/hooks'

import CreateForm from './form.vue'
import CreateTable from './table.vue'

import type { Props as FormProps } from './form.vue'
import type { Props as TableProps } from './table.vue'

export type FormConfig = FormProps['config']
export type TableColumn = TableProps['tableColumn']

export interface FormTable extends FormProps, TableProps {
    request: (...args: any[]) => Promise<any>
}

type ResetFieldValues = string | Array<string> | { [key: string]: string }

const props = defineProps<FormTable>()

const { queryForm, totalCount } = useQuery<any>()

const tableData = ref<any[]>([])
const loading = ref<boolean>(false)

let formData: any = {}

sendRequest()

function handleSubmit() {
    sendRequest()
}

function handleReset() {
    const defaultFields = ['page', 'limit']

    for (const i in queryForm) {
        if (!defaultFields.includes(i)) {
            delete queryForm[i]
        }
    }
    formData = {}
}

function handlePaginationChange() {
    sendRequest()
}

function update() {
    sendRequest()
}

function useResetField(values: ResetFieldValues, formKey: string) {
    formData = window.structuredClone(toRaw(queryForm))

    if (typeof values === 'string') {
        formData[values] = formData[formKey]
        delete formData[formKey]
    } else if (Array.isArray(values)) {
        values.forEach((key: string, index: number) => {
            formData[key] = formData[formKey][index]
        })
        delete formData[formKey]
    } else {
        for (const key in values) {
            const newKey = values[key]
            const value = formData[key]

            formData[newKey] = value
            delete formData[key]
        }
    }
}

async function sendRequest() {
   try {
        let params = {}

        if (!Reflect.ownKeys(formData).length || Reflect.ownKeys(queryForm).length === 2) {
            params = queryForm
        }
        else {
            params = {
                ...formData,
                page: queryForm.page,
                limit: queryForm.limit,
            }
        }

        loading.value = true
        const { data, page } = await props.request(params)

        tableData.value = data
        totalCount.value = page.total
   } finally {
        loading.value = false
   }
}

defineExpose({
    queryForm,
    useResetField,
    loading,
    tableData,
    update,
})
</script>
