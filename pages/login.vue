<script setup lang="ts">
import { AlertCircle, Check, Loader2, LogOut, Mail } from '@lucide/vue'
import { ref } from 'vue'
import { Alert, AlertDescription } from '~/components/ui/alert'
import { Avatar, AvatarFallback } from '~/components/ui/avatar'
import { Button } from '~/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '~/components/ui/card'
import { Input } from '~/components/ui/input'
import { Label } from '~/components/ui/label'
import { Separator } from '~/components/ui/separator'
import {
  currentUser,
  isAuthenticated,
  resetPasswordForEmail,
  signInWithGitHub,
  signInWithOtp,
  signInWithPassword,
  signOut,
} from '~/logics/auth'

const email = ref('')
const password = ref('')
const loading = ref(false)
const errorMessage = ref('')
const successMessage = ref('')

const isForgotMode = ref(false)
const isOtpMode = ref(false)
const forgotEmail = ref('')
const forgotSuccess = ref(false)
const otpSent = ref(false)

function handleGitHubLogin() {
  errorMessage.value = ''
  signInWithGitHub()
}

async function handlePasswordLogin() {
  if (!email.value || !password.value) {
    errorMessage.value = 'Vui lòng nhập đầy đủ email và mật khẩu'
    return
  }

  loading.value = true
  errorMessage.value = ''
  successMessage.value = ''

  const res = await signInWithPassword(email.value, password.value)
  loading.value = false

  if (res.error) {
    errorMessage.value = res.error
  }
  else {
    successMessage.value = 'Đăng nhập thành công!'
    if (typeof window !== 'undefined') {
      window.location.href = '/'
    }
  }
}

async function handleForgotPassword() {
  const targetEmail = forgotEmail.value || email.value
  if (!targetEmail) {
    errorMessage.value = 'Vui lòng nhập địa chỉ email nhận link khôi phục'
    return
  }

  loading.value = true
  errorMessage.value = ''

  const res = await resetPasswordForEmail(targetEmail)
  loading.value = false

  if (res.error) {
    errorMessage.value = res.error
  }
  else {
    forgotSuccess.value = true
  }
}

async function handleSendOtp() {
  if (!email.value) {
    errorMessage.value = 'Vui lòng nhập email trước khi nhận mã OTP'
    return
  }

  loading.value = true
  errorMessage.value = ''

  const res = await signInWithOtp(email.value)
  loading.value = false

  if (res.error) {
    errorMessage.value = res.error
  }
  else {
    otpSent.value = true
    successMessage.value = 'Đã gửi mã OTP đến email. Vui lòng kiểm tra hộp thư!'
  }
}

function handleSignOut() {
  signOut()
  successMessage.value = 'Đã đăng xuất'
}
</script>

<template>
  <div class="prose m-auto slide-enter-content">
    <Card class="max-w-md mx-auto my-8">
      <!-- Trạng thái đã đăng nhập -->
      <template v-if="isAuthenticated">
        <CardHeader class="text-center items-center gap-3">
          <Avatar class="size-16 text-xl font-bold">
            <AvatarFallback>
              {{ (currentUser?.user_metadata?.full_name || currentUser?.email || 'U')[0].toUpperCase() }}
            </AvatarFallback>
          </Avatar>
          <CardTitle class="text-xl">
            Xin chào, {{ currentUser?.user_metadata?.full_name || currentUser?.email }}
          </CardTitle>
          <CardDescription>
            Bạn đã đăng nhập vào hệ sinh thái Tuquet.
          </CardDescription>
        </CardHeader>
        <CardContent class="flex gap-3 justify-center">
          <Button as-child variant="outline" class="no-underline">
            <RouterLink to="/">
              Trang chủ
            </RouterLink>
          </Button>
          <Button type="button" variant="destructive" @click="handleSignOut">
            <LogOut data-icon="inline-start" />
            <span>Đăng xuất</span>
          </Button>
        </CardContent>
      </template>

      <!-- Form Đăng nhập chưa có Session -->
      <template v-else>
        <CardHeader class="text-center">
          <CardTitle class="text-2xl font-bold tracking-tight">
            Đăng nhập Tuquet
          </CardTitle>
          <CardDescription>
            Truy cập hệ sinh thái tự động hóa và điện toán đám mây
          </CardDescription>
        </CardHeader>

        <CardContent class="flex flex-col gap-5">
          <!-- 1. Hero Button: Continue with GitHub -->
          <Button
            type="button"
            class="w-full"
            :disabled="loading"
            @click="handleGitHubLogin"
          >
            <div class="i-uil-github-alt text-lg" />
            <span>Continue with GitHub</span>
          </Button>

          <div class="relative flex items-center gap-3">
            <Separator class="flex-1" />
            <span class="text-xs uppercase text-muted-foreground font-semibold tracking-wider">hoặc với email</span>
            <Separator class="flex-1" />
          </div>

          <!-- Thông báo lỗi / thành công -->
          <Alert v-if="errorMessage" variant="destructive">
            <AlertCircle />
            <AlertDescription>{{ errorMessage }}</AlertDescription>
          </Alert>
          <Alert v-if="successMessage">
            <Check />
            <AlertDescription>{{ successMessage }}</AlertDescription>
          </Alert>

          <!-- Form nhập Email + Mật khẩu -->
          <form v-if="!isForgotMode" class="flex flex-col gap-4" @submit.prevent="handlePasswordLogin">
            <div class="flex flex-col gap-1.5">
              <Label for="login-email" class="text-xs uppercase tracking-wider">Email</Label>
              <Input
                id="login-email"
                v-model="email"
                type="email"
                required
                placeholder="admin@tuquet.com"
              />
            </div>

            <div class="flex flex-col gap-1.5">
              <div class="flex justify-between items-center">
                <Label for="login-password" class="text-xs uppercase tracking-wider">Mật khẩu</Label>
                <Button
                  type="button"
                  variant="link"
                  size="xs"
                  class="h-auto p-0 text-xs"
                  @click="isForgotMode = true; forgotEmail = email; errorMessage = ''"
                >
                  Quên mật khẩu?
                </Button>
              </div>
              <Input
                id="login-password"
                v-model="password"
                type="password"
                required
                placeholder="••••••••"
              />
            </div>

            <Button
              type="submit"
              class="w-full"
              :disabled="loading"
            >
              <Loader2 v-if="loading" class="animate-spin" data-icon="inline-start" />
              <span>{{ loading ? 'Đang xử lý...' : 'Đăng nhập với mật khẩu' }}</span>
            </Button>

            <!-- Tùy chọn Đăng nhập không cần mật khẩu (Email OTP) -->
            <div class="text-center">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                class="text-xs text-muted-foreground"
                @click="handleSendOtp"
              >
                <Mail data-icon="inline-start" />
                <span>Gửi mã OTP đăng nhập nhanh qua Email (Không cần mật khẩu)</span>
              </Button>
            </div>
          </form>

          <!-- Chế độ Khôi phục mật khẩu (Forgot Password View) -->
          <div v-else class="flex flex-col gap-4">
            <div>
              <h3 class="text-lg font-semibold m-0">
                Khôi phục mật khẩu
              </h3>
              <p class="text-xs text-muted-foreground mt-1 mb-0">
                Nhập email để nhận liên kết đặt lại mật khẩu mới từ Supabase.
              </p>
            </div>

            <div v-if="!forgotSuccess" class="flex flex-col gap-4">
              <div class="flex flex-col gap-1.5">
                <Label for="forgot-email" class="text-xs uppercase tracking-wider">Email nhận link</Label>
                <Input
                  id="forgot-email"
                  v-model="forgotEmail"
                  type="email"
                  required
                  placeholder="admin@tuquet.com"
                />
              </div>

              <div class="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  class="flex-1"
                  @click="isForgotMode = false; forgotSuccess = false; errorMessage = ''"
                >
                  Quay lại
                </Button>
                <Button
                  type="button"
                  class="flex-1"
                  :disabled="loading"
                  @click="handleForgotPassword"
                >
                  <Loader2 v-if="loading" class="animate-spin" data-icon="inline-start" />
                  <span>{{ loading ? 'Đang gửi...' : 'Gửi email khôi phục' }}</span>
                </Button>
              </div>
            </div>

            <div v-else class="text-center py-4 flex flex-col items-center gap-3">
              <div class="size-10 rounded-full bg-secondary flex items-center justify-center">
                <Check class="size-5" />
              </div>
              <h4 class="font-semibold m-0">Đã gửi email khôi phục!</h4>
              <p class="text-xs text-muted-foreground m-0">
                Vui lòng kiểm tra hộp thư đến (hoặc hòm thư spam) của <b>{{ forgotEmail }}</b> và nhấp vào liên kết để tạo mật khẩu mới.
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                @click="isForgotMode = false; forgotSuccess = false"
              >
                Quay lại đăng nhập
              </Button>
            </div>
          </div>
        </CardContent>
      </template>
    </Card>
  </div>
</template>
