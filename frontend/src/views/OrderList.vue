<template>
  <div class="page-container">
    <div class="top-action">
      <el-button link type="primary" color="#a5b4fc" icon="Plus" class="add-account-text">+添加账号</el-button>
    </div>
    
    <div class="card-container">
      <div class="page-header">
        <div class="header-title">
          订单列表
        </div>
        <div class="header-actions" style="color: #909399; font-size: 13px;">
          请先添加账号
        </div>
      </div>
      
      <div class="page-content empty-state">
        <el-empty description="暂无账号" :image-size="120">
          <template #image>
            <el-icon :size="80" color="#e4e7ed"><Box /></el-icon>
          </template>
          <el-button type="primary" color="#6366f1" size="large" class="action-btn">+添加账号开始</el-button>
        </el-empty>
      </div>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
.page-container {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.top-action {
  margin-bottom: 12px;
  padding-left: 8px;
}

.add-account-text {
  color: #c0c4cc;
}

.card-container {
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  flex: 1;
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

.action-btn {
  margin-top: 10px;
  border-radius: 6px;
}
</style>
