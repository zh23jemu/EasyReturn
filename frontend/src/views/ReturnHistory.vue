<template>
  <div class="page-container">
    <div class="page-header">
      <div class="header-title">
        退货历史
      </div>
      <div class="header-actions">
        <el-button type="primary" color="#6366f1" icon="Download">加载历史</el-button>
        <el-button plain icon="Download">导出 CSV</el-button>
        <el-button type="danger" plain icon="Delete">清空历史</el-button>
      </div>
    </div>
    
    <div class="page-content empty-state">
      <el-empty description="点击「加载历史」查看退货记录" :image-size="120">
        <template #image>
          <el-icon :size="80" color="#e4e7ed"><Box /></el-icon>
        </template>
      </el-empty>
    </div>
  </div>
</template>

<script setup>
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
}

.page-content {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
