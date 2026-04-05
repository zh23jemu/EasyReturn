<template>
  <div class="page-container">
    <div class="page-header">
      <div class="header-title">
        退货管理
      </div>
      <div class="header-actions">
        <el-dropdown>
          <el-button type="default" plain>
            合并导出有码 (0) <el-icon class="el-icon--right"><ArrowDown /></el-icon>
          </el-button>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item>选项 1</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
        <el-button type="danger" plain icon="Delete" style="margin-left: 12px">清空全部</el-button>
      </div>
    </div>
    
    <div class="page-content empty-state">
      <el-empty description="请在订单列表页选择订单并点击「开始退货」" :image-size="120">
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
