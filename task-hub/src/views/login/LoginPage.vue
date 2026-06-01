<template>
  <div>
    <h1>Login</h1>
    <el-form :model="form" label-width="80px" style="max-width: 600px">
      <el-form-item label="用户名">
        <el-input v-model="form.username" />
      </el-form-item>
      <el-form-item label="密码">
        <el-input v-model="form.password" type="password" autocomplete="off" />
      </el-form-item>

      <el-form-item>
        <el-button type="primary" @click="onLogin">登录</el-button>
        <el-button @click="resetForm">重置</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>
<script setup lang="ts">
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
const router = useRouter()
// do not use same name with ref
const form = reactive({
  username: '',
  password: '',
})

const resetForm = () => {
  form.username = ''
  form.password = ''
}

const onLogin = () => {
  console.log('login!')
  if (form.username === 'admin' && form.password === '123456') {
    router.push({ name: 'task-center' })
  } else {
    ElMessage.error('用户名或密码错误')
  }
}
</script>
