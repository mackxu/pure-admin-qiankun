<template>
  <el-config-provider :locale="currentLocale">
    <router-view />
    <ReDialog />
  </el-config-provider>
</template>

<script setup lang="ts">
import { ElConfigProvider } from 'element-plus';
import { ReDialog } from '@/components/ReDialog';
import zhCn from 'element-plus/es/locale/lang/zh-cn';
import { onMounted } from 'vue';
import { start } from 'qiankun';

// 常量可以直接定义
const currentLocale = zhCn;

onMounted(() => {
  // start();
  // setTimeout(() => {
  //   start();
  // }, 1000);
});
</script>
