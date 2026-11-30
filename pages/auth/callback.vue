<script setup lang="ts">
import { AlertCircle, Loader2 } from '@lucide/vue'
import { onMounted, ref } from 'vue'
import { Alert, AlertDescription, AlertTitle } from '~/components/ui/alert'
import { Button } from '~/components/ui/button'
import { Card, CardContent } from '~/components/ui/card'
import { parseAuthHash, saveSession } from '~/logics/auth'

const statusText = ref('Đang hoàn tất quá trình xác thực tài khoản...')
const errorMessage = ref('')
const isLoading = ref(true)

onMounted(async () => {
  if (typeof window === 'undefined')
    return

  try {
    const hash = window.location.hash
    const searchParams = new URLSearchParams(window.location.search)

    // Kiểm tra lỗi từ provider
    const error = searchParams.get('error') || searchParams.get('error_description')
    if (error) {
      isLoading.value = false
      errorMessage.value = `Đăng nhập thất bại: ${error}`
      return
    }

    if (hash && hash.includes('access_token')) {
      const params = parseAuthHash(hash)
      const accessToken = params.access_token
      const refreshToken = params.refresh_token
      const type = params.type

      // Nếu là luồng khôi phục mật khẩu (Forgot Password link)
      if (type === 'recovery') {
        statusText.value = 'Chuyển hướng đến trang đặt lại mật khẩu...'
        window.location.href = `/auth/reset-password${hash}`
        return
      }

      // Luồng đăng nhập OAuth GitHub
      if (accessToken) {
        statusText.value = 'Lưu phiên làm việc...'

        // Lưu session vào localStorage
        saveSession({
          access_token: accessToken,
          refresh_token: refreshToken,
          token_type: params.token_type || 'bearer',
          expires_in: params.expires_in ? Number.parseInt(params.expires_in) : 3600,
          expires_at: Date.now() / 1000 + (params.expires_in ? Number.parseInt(params.expires_in) : 3600),
          user: {
            id: 'current_user',
          },
        })

        statusText.value = 'Đăng nhập thành công! Đang chuyển về trang chủ...'
        setTimeout(() => {
          window.location.href = '/'
        }, 600)
        return
      }
    }

    // Nếu không có token trong hash
    isLoading.value = false
    errorMessage.value = 'Không tìm thấy dữ liệu xác thực hợp lệ từ hệ thống.'
  }
  catch (e: any) {
    isLoading.value = false
    errorMessage.value = `Lỗi xử lý xác thực: ${e.message}`
  }
})
</script>

<template>
  <div class="min-h-[50vh] flex items-center justify-center p-6 slide-enter-content">
    <Card class="max-w-md w-full py-8">
      <CardContent class="px-8 text-center">
        <div v-if="isLoading" class="flex flex-col items-center gap-4">
          <Loader2 class="size-10 animate-spin text-muted-foreground" />
          <h3 class="text-lg font-medium m-0">
            {{ statusText }}
          </h3>
          <p class="text-xs text-muted-foreground m-0">
            Vui lòng đợi trong giây lát...
          </p>
        </div>

        <div v-else class="flex flex-col items-center gap-4">
          <Alert variant="destructive" class="text-left">
            <AlertCircle />
            <AlertTitle>Đăng nhập không thành công</AlertTitle>
            <AlertDescription>{{ errorMessage }}</AlertDescription>
          </Alert>
          <Button as-child class="no-underline">
            <RouterLink to="/login">
              Quay lại trang đăng nhập
            </RouterLink>
          </Button>
        </div>
      </CardContent>
    </Card>
  </div>
</template>
