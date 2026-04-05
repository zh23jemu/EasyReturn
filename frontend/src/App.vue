<template>
  <div class="layout-container">
    <!-- Sidebar -->
    <div class="sidebar">
      <div class="logo">
        <el-icon :size="24" color="#6366f1" style="margin-right: 8px;"><Connection /></el-icon>
        <span class="logo-text">Easy Return</span>
      </div>
      
      <el-menu
        :default-active="activeMenu"
        class="custom-menu"
        router
      >
        <el-menu-item index="/account-list">
          <el-icon><User /></el-icon>
          <template #title>账号列表</template>
        </el-menu-item>
        <el-menu-item index="/order-list">
          <el-icon><ShoppingCart /></el-icon>
          <template #title>订单列表</template>
        </el-menu-item>
        <el-menu-item index="/return-result">
          <el-icon><DocumentChecked /></el-icon>
          <template #title>退货结果</template>
        </el-menu-item>
        <el-menu-item index="/return-history">
          <el-icon><Clock /></el-icon>
          <template #title>退货历史</template>
        </el-menu-item>
        <el-menu-item index="/my-templates">
          <el-icon><Tickets /></el-icon>
          <template #title>我的模板</template>
        </el-menu-item>
      </el-menu>

      <div class="sidebar-footer">
        <div class="footer-label">当前卡密</div>
        <div class="footer-key">BJRXFNWX2SS48YFS</div>
        <el-button link type="primary" class="switch-key">切换卡密</el-button>
      </div>
    </div>

    <!-- Main Content -->
    <div class="main-container">
      <!-- Header -->
      <div class="app-header">
        <div class="header-left">
          <span class="view-title">{{ currentTitle }}</span>
          <el-tag size="small" type="info" plain class="version-tag">{{ currentVersion }}</el-tag>
        </div>
        <div class="header-right">
          <span class="status-dot"></span>
          <span class="status-text">已激活 <span class="expiry-date">到期：2026/4/13</span></span>
          <el-button circle size="small" class="icon-btn">
            <el-icon><Bell /></el-icon>
          </el-button>
          <el-button circle size="small" class="icon-btn">
            <el-icon><Moon /></el-icon>
          </el-button>
        </div>
      </div>

      <!-- Router View -->
      <div class="content-wrapper">
        <router-view />
      </div>

      <!-- Log Console -->
      <div class="log-console">
        <div class="log-toolbar">
          <span class="log-title"><span class="log-dot"></span> 运行日志</span>
          
          <div class="log-tabs">
            <div class="log-tab active">全部 <span class="badge">41</span></div>
            <div class="log-tab">INFO <span class="badge gray">27</span></div>
            <div class="log-tab">SUCCESS <span class="badge gray">13</span></div>
            <div class="log-tab">WARN</div>
            <div class="log-tab">ERROR <span class="badge gray">1</span></div>
          </div>

          <div class="toolbar-right">
            <el-input
              v-model="searchQuery"
              placeholder="搜索日志..."
              size="small"
              prefix-icon="Search"
              class="log-search"
            />
            <div class="log-actions">
              <el-icon><RefreshRight /></el-icon>
              <el-icon><DocumentCopy /></el-icon>
              <el-icon><Bottom /></el-icon>
              <el-icon style="color: #f56c6c;"><Delete /></el-icon>
            </div>
          </div>
        </div>
        <div class="log-content">
          <div v-for="(log, idx) in logs" :key="idx" class="log-item">
            <span class="log-time">{{ log.time }}</span>
            <span class="log-level" :class="log.level.toLowerCase()">[{{ log.level }}]</span>
            <span class="log-msg" :class="log.level.toLowerCase()">{{ log.message }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const activeMenu = computed(() => route.path)
const currentTitle = computed(() => route.meta.title || '')
const currentVersion = computed(() => route.meta.version || 'v1.4.7')

const searchQuery = ref('')
const logs = ref([
  { time: '23:23:40', level: 'INFO', message: '正在获取账号列表...' },
  { time: '23:23:41', level: 'SUCCESS', message: '账号列表已刷新，共 2 条' },
  { time: '23:36:46', level: 'INFO', message: '正在获取账号列表...' },
  { time: '23:36:46', level: 'SUCCESS', message: '账号列表已刷新，共 2 条' }
])
</script>

<style scoped>
.layout-container {
  display: flex;
  height: 100vh;
  width: 100vw;
  background-color: #f5f7fa;
  overflow: hidden;
}

.sidebar {
  width: 220px;
  background-color: #fff;
  border-right: 1px solid #e4e7ed;
  display: flex;
  flex-direction: column;
}

.logo {
  height: 60px;
  display: flex;
  align-items: center;
  padding: 0 20px;
  font-size: 18px;
  font-weight: bold;
  color: #1a1a2e;
  border-bottom: 1px solid #ebeef5;
}

.custom-menu {
  border-right: none;
  flex: 1;
  padding-top: 10px;
}

.custom-menu .el-menu-item {
  margin: 4px 12px;
  height: 44px;
  line-height: 44px;
  border-radius: 8px;
  color: #606266;
}

.custom-menu .el-menu-item.is-active {
  background-color: #f0f2ff;
  color: #6366f1;
  font-weight: 500;
}

.sidebar-footer {
  padding: 20px;
  border-top: 1px solid #ebeef5;
  font-size: 12px;
  color: #909399;
}

.footer-key {
  color: #606266;
  font-family: monospace;
  margin: 6px 0;
  font-size: 13px;
}

.main-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.app-header {
  height: 60px;
  background-color: #fff;
  border-bottom: 1px solid #e4e7ed;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.view-title {
  font-size: 16px;
  font-weight: bold;
  color: #303133;
}

.version-tag {
  border-radius: 4px;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 13px;
  color: #606266;
}

.status-dot {
  width: 8px;
  height: 8px;
  background-color: #67c23a;
  border-radius: 50%;
  margin-right: 4px;
}

.expiry-date {
  color: #909399;
  margin-left: 8px;
}

.icon-btn {
  border: 1px solid #dcdfe6;
}

.content-wrapper {
  flex: 1;
  padding: 16px;
  overflow: auto;
}

.log-console {
  height: 220px;
  background-color: #fff;
  border-top: 1px solid #e4e7ed;
  display: flex;
  flex-direction: column;
}

.log-toolbar {
  height: 40px;
  display: flex;
  align-items: center;
  padding: 0 16px;
  border-bottom: 1px solid #ebeef5;
}

.log-title {
  font-size: 13px;
  font-weight: bold;
  color: #303133;
  display: flex;
  align-items: center;
  width: 120px;
}

.log-dot {
  width: 6px;
  height: 6px;
  background-color: #6366f1;
  border-radius: 50%;
  margin-right: 6px;
}

.log-tabs {
  display: flex;
  gap: 8px;
  flex: 1;
}

.log-tab {
  padding: 4px 10px;
  font-size: 12px;
  color: #606266;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 4px;
}

.log-tab.active {
  background-color: #6366f1;
  color: #fff;
  border-color: #6366f1;
}

.badge {
  background-color: rgba(255,255,255,0.2);
  padding: 0 4px;
  border-radius: 10px;
  font-size: 11px;
}
.badge.gray {
  background-color: #f4f4f5;
  color: #909399;
}

.toolbar-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.log-search {
  width: 150px;
}

.log-actions {
  display: flex;
  gap: 12px;
  color: #909399;
  font-size: 16px;
  cursor: pointer;
}

.log-content {
  flex: 1;
  padding: 12px 16px;
  overflow-y: auto;
  font-family: monospace;
  font-size: 12px;
  line-height: 1.6;
}

.log-item {
  display: flex;
  gap: 12px;
  margin-bottom: 4px;
}

.log-time {
  color: #c0c4cc;
}

.log-level {
  width: 60px;
}

.log-msg {
  flex: 1;
}

.log-level.info, .log-msg.info { color: #409eff; }
.log-level.success, .log-msg.success { color: #67c23a; }
</style>
