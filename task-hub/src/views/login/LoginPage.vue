<template>
  <main class="login-page">
    <!-- 左侧品牌展示区 -->
    <section class="brand-panel" aria-label="产品介绍">
      <div class="brand-glow brand-glow--top" aria-hidden="true"></div>
      <div class="brand-glow brand-glow--bottom" aria-hidden="true"></div>

      <div class="brand-content">
        <header class="brand-header">
          <div class="brand-logo" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <path d="M8.5 12.5L11 15L15.8 9.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </div>
          <span class="brand-name">Task Hub</span>
          <span class="brand-tag">Workspace</span>
        </header>

        <div class="hero-copy">
          <h1>让每一项任务，<br />都有清晰的节奏与回响</h1>
          <p>
            轻量、高效的一站式任务协同中心。集中管理待办事项、拆解项目里程碑，让团队进度一目了然。
          </p>
        </div>

        <!-- 模拟任务预览卡片 -->
        <div class="preview-card" aria-hidden="true">
          <div class="preview-card__header">
            <span class="preview-card__title">本周迭代看板</span>
            <span class="preview-card__progress">已完成 68%</span>
          </div>
          <div class="preview-bar">
            <div class="preview-bar__fill"></div>
          </div>
          <ul class="preview-list">
            <li class="preview-item">
              <span class="status-dot status-dot--done"></span>
              <span class="preview-item__text">设计系统与登录页视觉升级</span>
              <span class="preview-pill preview-pill--done">已完成</span>
            </li>
            <li class="preview-item">
              <span class="status-dot status-dot--progress"></span>
              <span class="preview-item__text">任务中心筛选与状态流转</span>
              <span class="preview-pill preview-pill--progress">进行中</span>
            </li>
            <li class="preview-item">
              <span class="status-dot status-dot--pending"></span>
              <span class="preview-item__text">接入 Mock 用户认证与权限守卫</span>
              <span class="preview-pill preview-pill--pending">待开始</span>
            </li>
          </ul>
        </div>

        <footer class="feature-strip">
          <div class="feature-item">
            <strong>清晰排期</strong>
            <span>状态与优先级一目了然</span>
          </div>
          <div class="feature-item">
            <strong>专注高效</strong>
            <span>极简界面减少干扰</span>
          </div>
          <div class="feature-item">
            <strong>随时协作</strong>
            <span>统一的工作空间视图</span>
          </div>
        </footer>
      </div>
    </section>

    <!-- 右侧登录表单区 -->
    <section class="form-panel" aria-label="账号登录">
      <div class="login-card">
        <div class="mobile-brand">
          <div class="brand-logo brand-logo--sm" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <path d="M8.5 12.5L11 15L15.8 9.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </div>
          <span>Task Hub</span>
        </div>

        <div class="login-card__header">
          <h2>欢迎回来</h2>
          <p>登录你的账号以进入 Task Hub 任务中心</p>
        </div>

        <el-form
          ref="formRef"
          :model="form"
          :rules="rules"
          label-position="top"
          size="large"
          class="login-form"
          @submit.prevent="onLogin"
        >
          <el-form-item label="用户名" prop="username">
            <el-input
              v-model.trim="form.username"
              placeholder="请输入用户名"
              autocomplete="username"
              clearable
            >
              <template #prefix>
                <svg class="input-icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6">
                  <circle cx="10" cy="6.5" r="3.2" />
                  <path d="M4 16.5c.8-2.8 3.2-4.3 6-4.3s5.2 1.5 6 4.3" stroke-linecap="round" />
                </svg>
              </template>
            </el-input>
          </el-form-item>

          <el-form-item label="密码" prop="password">
            <el-input
              v-model="form.password"
              type="password"
              placeholder="请输入密码"
              autocomplete="current-password"
              show-password
            >
              <template #prefix>
                <svg class="input-icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6">
                  <rect x="4" y="8.8" width="12" height="8" rx="2" />
                  <path d="M7 8.8V6.5a3 3 0 0 1 6 0v2.3" stroke-linecap="round" />
                </svg>
              </template>
            </el-input>
          </el-form-item>

          <div class="form-options">
            <el-checkbox v-model="rememberMe">记住我</el-checkbox>
            <button type="button" class="text-action" @click="resetForm">清空输入</button>
          </div>

          <el-button
            type="primary"
            native-type="submit"
            class="submit-btn"
            :loading="submitting"
          >
            {{ submitting ? '登录中...' : '登录工作台' }}
          </el-button>
        </el-form>

        <div class="demo-hint">
          <div class="demo-hint__info">
            <span class="demo-hint__label">体验账号</span>
            <code>admin / 123456</code>
          </div>
          <button type="button" class="demo-fill-btn" @click="fillDemoAccount">
            一键填充
          </button>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'

const router = useRouter()
const formRef = ref<FormInstance>()
const submitting = ref(false)
const rememberMe = ref(true)

const form = reactive({
  username: '',
  password: '',
})

const rules: FormRules<typeof form> = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
}

const resetForm = () => {
  formRef.value?.resetFields()
  form.username = ''
  form.password = ''
}

const fillDemoAccount = () => {
  form.username = 'admin'
  form.password = '123456'
  formRef.value?.clearValidate()
}

const onLogin = async () => {
  if (!formRef.value || submitting.value) return

  const valid = await formRef.value.validate().catch(() => false)
  if (!valid) return

  submitting.value = true
  try {
    if (form.username === 'admin' && form.password === '123456') {
      ElMessage.success('登录成功，欢迎回来')
      await router.push({ name: 'task-center' })
    } else {
      ElMessage.error('用户名或密码错误')
    }
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  min-height: 100dvh;
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  background: var(--th-bg);
}

/* 左侧品牌区 */
.brand-panel {
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 56px 64px;
  color: #f8fafc;
  background:
    radial-gradient(circle at 18% 20%, rgba(99, 102, 241, 0.35), transparent 45%),
    radial-gradient(circle at 82% 80%, rgba(14, 165, 233, 0.25), transparent 45%),
    linear-gradient(145deg, #0f172a 0%, #1e1b4b 55%, #172554 100%);
}

.brand-panel::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px);
  background-size: 26px 26px;
  mask-image: radial-gradient(circle at center, black 45%, transparent 90%);
  pointer-events: none;
}

.brand-glow {
  position: absolute;
  border-radius: 999px;
  filter: blur(72px);
  pointer-events: none;
}

.brand-glow--top {
  width: 320px;
  height: 320px;
  top: -80px;
  right: -60px;
  background: rgba(129, 140, 248, 0.28);
}

.brand-glow--bottom {
  width: 280px;
  height: 280px;
  bottom: -90px;
  left: -40px;
  background: rgba(56, 189, 248, 0.22);
}

.brand-content {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 540px;
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.brand-header {
  display: flex;
  align-items: center;
  gap: 12px;
}

.brand-logo {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  color: #ffffff;
  background: linear-gradient(135deg, #6366f1 0%, #3b82f6 100%);
  box-shadow: 0 10px 24px rgba(79, 70, 229, 0.4);
}

.brand-logo svg {
  width: 22px;
  height: 22px;
}

.brand-logo--sm {
  width: 32px;
  height: 32px;
  border-radius: 9px;
}

.brand-logo--sm svg {
  width: 18px;
  height: 18px;
}

.brand-name {
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: #ffffff;
}

.brand-tag {
  font-size: 0.75rem;
  font-weight: 500;
  padding: 2px 10px;
  border-radius: 999px;
  color: #c7d2fe;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.14);
}

.hero-copy h1 {
  font-size: clamp(2rem, 3vw, 2.75rem);
  font-weight: 700;
  line-height: 1.22;
  letter-spacing: -0.03em;
  color: #ffffff;
  margin-bottom: 14px;
}

.hero-copy p {
  font-size: 0.98rem;
  line-height: 1.7;
  color: #cbd5e1;
  max-width: 46ch;
}

/* 预览卡片 */
.preview-card {
  padding: 22px 24px;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.14);
  backdrop-filter: blur(14px);
  box-shadow: 0 20px 50px rgba(2, 6, 23, 0.35);
}

.preview-card__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.preview-card__title {
  font-size: 0.92rem;
  font-weight: 600;
  color: #f8fafc;
}

.preview-card__progress {
  font-size: 0.8rem;
  font-weight: 600;
  color: #a5b4fc;
}

.preview-bar {
  height: 6px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  overflow: hidden;
  margin-bottom: 18px;
}

.preview-bar__fill {
  width: 68%;
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, #818cf8 0%, #38bdf8 100%);
}

.preview-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.preview-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 10px;
  background: rgba(15, 23, 42, 0.35);
  border: 1px solid rgba(255, 255, 255, 0.06);
  font-size: 0.875rem;
}

.preview-item__text {
  flex: 1;
  color: #e2e8f0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}

.status-dot--done {
  background: #34d399;
}

.status-dot--progress {
  background: #60a5fa;
}

.status-dot--pending {
  background: #94a3b8;
}

.preview-pill {
  font-size: 0.72rem;
  font-weight: 500;
  padding: 2px 8px;
  border-radius: 999px;
  flex-shrink: 0;
}

.preview-pill--done {
  color: #6ee7b7;
  background: rgba(16, 185, 129, 0.16);
}

.preview-pill--progress {
  color: #93c5fd;
  background: rgba(59, 130, 246, 0.18);
}

.preview-pill--pending {
  color: #cbd5e1;
  background: rgba(148, 163, 184, 0.16);
}

.feature-strip {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  padding-top: 8px;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
}

.feature-item {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.feature-item strong {
  font-size: 0.9rem;
  font-weight: 600;
  color: #ffffff;
}

.feature-item span {
  font-size: 0.78rem;
  color: #94a3b8;
}

/* 右侧表单区 */
.form-panel {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 32px;
}

.login-card {
  width: 100%;
  max-width: 420px;
  padding: 40px 36px 34px;
  border-radius: 20px;
  background: var(--th-surface);
  border: 1px solid var(--th-border);
  box-shadow:
    0 20px 40px -20px rgba(15, 23, 42, 0.12),
    0 4px 12px rgba(15, 23, 42, 0.04);
}

.mobile-brand {
  display: none;
  align-items: center;
  gap: 10px;
  margin-bottom: 24px;
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--th-text-primary);
}

.login-card__header {
  margin-bottom: 28px;
}

.login-card__header h2 {
  font-size: 1.65rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--th-text-primary);
  margin-bottom: 6px;
}

.login-card__header p {
  font-size: 0.92rem;
  color: var(--th-text-secondary);
}

.login-form :deep(.el-form-item__label) {
  font-weight: 600;
  color: #334155;
  padding-bottom: 6px;
}

.login-form :deep(.el-input__wrapper) {
  border-radius: 10px;
  box-shadow: 0 0 0 1px #cbd5e1 inset;
  transition: box-shadow 0.2s ease, background-color 0.2s ease;
}

.login-form :deep(.el-input__wrapper:hover) {
  box-shadow: 0 0 0 1px #94a3b8 inset;
}

.login-form :deep(.el-input__wrapper.is-focus) {
  box-shadow: 0 0 0 2px rgba(79, 70, 229, 0.28), 0 0 0 1px var(--th-primary) inset;
}

.input-icon {
  width: 17px;
  height: 17px;
  color: #94a3b8;
}

.form-options {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: -4px 0 22px;
}

.text-action {
  border: none;
  background: none;
  padding: 0;
  font: inherit;
  font-size: 0.875rem;
  color: var(--th-text-secondary);
  cursor: pointer;
  transition: color 0.2s ease;
}

.text-action:hover {
  color: var(--th-primary);
}

.submit-btn {
  width: 100%;
  height: 44px;
  border: none;
  border-radius: 10px;
  font-size: 0.95rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  background: linear-gradient(135deg, #4f46e5 0%, #3b82f6 100%);
  box-shadow: 0 8px 20px -6px rgba(79, 70, 229, 0.55);
  transition: transform 0.15s ease, box-shadow 0.2s ease, filter 0.2s ease;
}

.submit-btn:hover {
  filter: brightness(1.05);
  box-shadow: 0 12px 24px -6px rgba(79, 70, 229, 0.6);
}

.submit-btn:active {
  transform: translateY(1px);
}

.demo-hint {
  margin-top: 24px;
  padding: 12px 14px;
  border-radius: 12px;
  background: #f8fafc;
  border: 1px dashed #cbd5e1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.demo-hint__info {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.84rem;
}

.demo-hint__label {
  color: var(--th-text-secondary);
}

.demo-hint code {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.82rem;
  padding: 2px 7px;
  border-radius: 6px;
  color: #3730a3;
  background: var(--th-primary-soft);
}

.demo-fill-btn {
  background: #ffffff;
  color: var(--th-primary);
  font: inherit;
  font-size: 0.8rem;
  font-weight: 600;
  padding: 5px 10px;
  border-radius: 7px;
  border: 1px solid #c7d2fe;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.demo-fill-btn:hover {
  background: var(--th-primary-soft);
}

@media (max-width: 960px) {
  .login-page {
    grid-template-columns: 1fr;
  }

  .brand-panel {
    display: none;
  }

  .form-panel {
    padding: 24px 16px;
    background:
      radial-gradient(circle at top right, rgba(99, 102, 241, 0.1), transparent 45%),
      var(--th-bg);
  }

  .mobile-brand {
    display: flex;
  }

  .login-card {
    padding: 32px 24px 28px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .submit-btn,
  .text-action,
  .demo-fill-btn {
    transition: none;
  }
}
</style>
