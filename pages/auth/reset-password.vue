<script setup lang="ts">
import { AlertCircle, Check, Loader2 } from '@lucide/vue'
import { onMounted, ref } from 'vue'
import { Alert, AlertDescription } from '~/components/ui/alert'
import { Button } from '~/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '~/components/ui/card'
import { Input } from '~/components/ui/input'
import { Label } from '~/components/ui/label'
import { parseAuthHash, updatePassword } from '~/logics/auth'

const newPassword = ref('')
const confirmPassword = ref('')
const recoveryToken = ref('')
const loading = ref(false)
const errorMessage = ref('')
const success = ref(false)

onMounted(() => {
  if (typeof window === 'undefined')
    return

  const hash = window.location.hash
  if (hash && hash.includes('access_token')) {
    const params = parseAuthHash(hash)
    recoveryToken.value = params.access_token || ''
  }
})

async function handleUpdatePassword() {
  if (!newPassword.value) {
    errorMessage.value = 'Vui lòng nhập mật khẩu mới'
    return
  }
  if (newPassword.value.length < 8) {
    errorMessage.value = 'Mật khẩu phải có ít nhất 8 ký tự'
    return
  }
  if (newPassword.value !== confirmPassword.value) {
    errorMessage.value = 'Mật khẩu xác nhận không khớp'
    return
  }

  loading.value = true
  errorMessage.value = ''

  const res = await updatePassword(newPassword.value, recoveryToken.value)
  loading.value = false

  if (res.error) {
    errorMessage.value = res.error
  }
  else {
    success.value = true
  }
}
</script>

<template>
  <div class="prose m-auto slide-enter-content">
    <Card class="max-w-md mx-auto my-8">
      <template v-if="!success">
        <CardHeader class="text-center">
          <CardTitle class="text-2xl font-bold tracking-tight">
            Đặt lại mật khẩu
          </CardTitle>
          <CardDescription>
            Tạo mật khẩu mới cho tài khoản của bạn
          </CardDescription>
        </CardHeader>

        <CardContent class="flex flex-col gap-5">
          <Alert v-if="errorMessage" variant="destructive">
            <AlertCircle />
            <AlertDescription>{{ errorMessage }}</AlertDescription>
          </Alert>

          <form class="flex flex-col gap-4" @submit.prevent="handleUpdatePassword">
            <div class="flex flex-col gap-1.5">
              <Label for="new-password" class="text-xs uppercase tracking-wider">Mật khẩu mới</Label>
              <Input
                id="new-password"
                v-model="newPassword"
                type="password"
                required
                minlength="8"
                placeholder="Tối thiểu 8 ký tự"
              />
            </div>

            <div class="flex flex-col gap-1.5">
              <Label for="confirm-password" class="text-xs uppercase tracking-wider">Xác nhận mật khẩu</Label>
              <Input
                id="confirm-password"
                v-model="confirmPassword"
                type="password"
                required
                minlength="8"
                placeholder="Nhập lại mật khẩu mới"
              />
            </div>

            <Button
              type="submit"
              class="w-full"
              :disabled="loading"
            >
              <Loader2 v-if="loading" class="animate-spin" data-icon="inline-start" />
              <span>{{ loading ? 'Đang cập nhật...' : 'Lưu mật khẩu mới' }}</span>
            </Button>
          </form>
        </CardContent>
      </template>

      <CardContent v-else class="text-center py-6 flex flex-col items-center gap-4">
        <div class="size-14 rounded-full bg-secondary flex items-center justify-center">
          <Check class="size-6" />
        </div>
        <h2 class="text-xl font-bold m-0">
          Cập nhật mật khẩu thành công!
        </h2>
        <p class="text-xs text-muted-foreground m-0">
          Mật khẩu mới đã có hiệu lực. Bạn có thể sử dụng mật khẩu mới này để đăng nhập vào tất cả các dịch vụ Tuquet.
        </p>

        <div class="pt-2">
          <Button as-child class="no-underline">
            <RouterLink to="/login">
              Đăng nhập ngay
            </RouterLink>
          </Button>
        </div>
      </CardContent>
    </Card>
  </div>
</template>
