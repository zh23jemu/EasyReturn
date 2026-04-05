<template>
  <div class="page-container">
    <div class="page-header">
      <div class="header-title">
        账号列表
        <el-tag size="small" type="info" class="count-tag">共 {{ tableData.length }} 条</el-tag>
      </div>
      <div class="header-actions">
        <el-button type="primary" color="#6366f1" icon="Refresh">刷新</el-button>
        <el-button type="danger" color="#ef4444" icon="Delete">清空全部</el-button>
      </div>
    </div>
    
    <div class="page-content">
      <el-table :data="tableData" style="width: 100%" :header-cell-style="{ background: '#f8f9fa', color: '#606266', fontWeight: 'normal' }">
        <el-table-column prop="id" label="序号" width="80" align="center" />
        <el-table-column prop="accountId" label="账号ID" width="150" />
        <el-table-column prop="accountData" label="账号数据" show-overflow-tooltip />
        <el-table-column prop="syncTime" label="最近同步时间" width="180" />
        <el-table-column label="操作" width="100" align="center">
          <template #default="scope">
            <el-button link type="danger" @click="handleDelete(scope.$index)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const tableData = ref([
  {
    id: 1,
    accountId: '华为绿色1691',
    accountData: 'eyJpdil6Ik84cjNOVDJPeXRyQ29JRn...',
    syncTime: '2026-04-02 22:02:32'
  },
  {
    id: 2,
    accountId: '华为白色1107',
    accountData: 'eyJpdil6ImFKQ21FaHNneHRoTm9Z...',
    syncTime: '2026-04-02 22:00:22'
  }
])

const handleDelete = (index) => {
  tableData.value.splice(index, 1)
}
</script>

<style scoped>
.page-container {
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  height: 100%;
  display: flex;
  flex-direction: column;
}

.page-header {
  padding: 16px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #f0f2f5;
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

.page-content {
  flex: 1;
  padding: 0;
}
</style>
