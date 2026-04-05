<template>
  <div class="page-container">
    <div class="page-header">
      <div class="header-title">
        我的模板
        <el-tag size="small" type="info" class="count-tag">共 9 个</el-tag>
      </div>
      <div class="header-actions">
        <el-input
          v-model="searchQuery"
          placeholder="搜索模板..."
          prefix-icon="Search"
          style="width: 200px; margin-right: 12px"
        />
        <el-button type="primary" color="#6366f1" icon="Plus">新建模板</el-button>
      </div>
    </div>
    
    <div class="page-content template-split">
      <!-- Left Column -->
      <div class="template-column">
        <div class="column-header">
          <span class="dot blue"></span> 上门取件
          <el-tag size="small" type="primary" class="round-tag">9</el-tag>
        </div>
        <div class="column-list">
          <div v-for="item in templates" :key="item.id" class="template-item">
            <div class="item-icon">
              <el-icon :size="24" color="#e6a23c"><Box /></el-icon>
            </div>
            <div class="item-content">
              <div class="item-title">{{ item.title }}</div>
              <div class="item-subtitle">{{ item.subtitle }}</div>
            </div>
            <div class="item-arrow">
              <el-icon><ArrowRight /></el-icon>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Right Column -->
      <div class="template-column">
        <div class="column-header">
          <span class="dot green"></span> 驿站寄件
          <el-tag size="small" type="success" class="round-tag">0</el-tag>
        </div>
        <div class="column-empty">
          暂无模板
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const searchQuery = ref('')
const templates = ref([
  { id: 1, title: '四川-青山城', subtitle: '京东·四川省成都市' },
  { id: 2, title: '晴天-上海', subtitle: '京东·上海市上海市' },
  { id: 3, title: '晴天-山东德州', subtitle: '京东·山东省德州市' },
  { id: 4, title: '晴天-河南焦作', subtitle: '京东·河南省焦作市' },
  { id: 5, title: '晴天-浙江绍兴', subtitle: '京东·浙江省绍兴市' },
  { id: 6, title: '晴天-江苏宿迁', subtitle: '京东·江苏省宿迁市' },
  { id: 7, title: '云起-福建福州', subtitle: '京东·福建省福州市' }
])
</script>

<style scoped>
.page-container {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.page-header {
  padding: 0 0 16px 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header-title {
  font-size: 16px;
  font-weight: 500;
  color: #303133;
  display: flex;
  align-items: center;
  gap: 12px;
}

.count-tag {
  background-color: #f4f4f5;
  color: #909399;
  border: none;
}

.header-actions {
  display: flex;
  align-items: center;
}

.template-split {
  flex: 1;
  display: flex;
  gap: 16px;
}

.template-column {
  flex: 1;
  background-color: #fff;
  border-radius: 8px;
  border: 1px solid #ebeef5;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.column-header {
  padding: 16px;
  font-size: 15px;
  font-weight: 500;
  color: #303133;
  display: flex;
  align-items: center;
  border-bottom: 1px solid #ebeef5;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  margin-right: 8px;
}
.dot.blue { background-color: #409eff; }
.dot.green { background-color: #67c23a; }

.round-tag {
  border-radius: 12px;
  margin-left: 8px;
  padding: 0 8px;
}

.column-list {
  flex: 1;
  overflow-y: auto;
  padding: 8px;
}

.template-item {
  display: flex;
  align-items: center;
  padding: 16px;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.template-item:hover {
  background-color: #f5f7fa;
}

.item-icon {
  width: 40px;
  height: 40px;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-right: 12px;
  background-color: #fdf6ec;
  border-radius: 8px;
}

.item-content {
  flex: 1;
}

.item-title {
  font-size: 14px;
  color: #303133;
  margin-bottom: 4px;
}

.item-subtitle {
  font-size: 12px;
  color: #909399;
}

.item-arrow {
  color: #c0c4cc;
}

.column-empty {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  color: #909399;
}
</style>
