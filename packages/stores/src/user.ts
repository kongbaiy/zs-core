import { getDomainName, getUserInfo } from '@packages/api'
import { getAccessToken, setAccessToken } from '@packages/utils'

import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore('userInfo', () => {
    const userInfo = ref<any>()
    const domainName = ref<string>()
    const loginUrl = ref<string>()

    const asyncExecutionContext = async () => {
        const { data } = await getUserInfo()
        const domainNameInfo = await getDomainName()
        const currentAccessToken = getAccessToken()

        userInfo.value = data
        domainName.value = domainNameInfo.data?.domainName
        loginUrl.value = data.logoutUrl

        setAccessToken({
            ...currentAccessToken,
            domainName: domainNameInfo.data?.domainName,
            logoutUrl: data.logoutUrl,
            roleIds: data.roleIds,
        })

        sessionStorage.setItem('userInfo', JSON.stringify({
            name: data.name,
            account: data.account,
            userCode: data.userCode,
            isRegulatoryModel: data.isRegulatoryModel === '1',
        }))
    }
    asyncExecutionContext()

    return {
        userInfo,
        domainName,
        loginUrl,
    }
})
