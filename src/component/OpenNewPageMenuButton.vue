<template>
  <div class="context-menu-wrapper">
    <a-button
        :type="type"
        @click="openCurrent"
        @contextmenu.prevent="showContextMenu($event)"
    >{{word}}</a-button>

    <teleport to="body">
      <div
          v-if="menuVisible"
          ref="menuEl"
          class="context-menu"
          :style="menuStyle"
          @click.stop
      >
        <div class="menu-item" @click="openCurrent">当前页面打开</div>
        <div class="menu-item" @click="openNewTab">新标签页打开</div>
      </div>
    </teleport>
  </div>
</template>

<script setup lang="ts">
import {ref, reactive, onMounted, onUnmounted, computed} from 'vue'
import { useRouter } from 'vue-router'

const props = defineProps<{
  routeInfo: {
    type: Object,
    required: true
  },
  type: {
    type: String,
    default: 'link'
  },
  word: {
    type: String,
    required: true
  }
}>()

const router = useRouter()
const menuEl = ref<HTMLElement | null>(null)
const menuVisible = ref(false)
const menuPosition = reactive({ x: 0, y: 0 })

const menuStyle = computed(() => ({
  left: `${menuPosition.x}px`,
  top: `${menuPosition.y}px`,
  display: menuVisible.value ? 'block' : 'none'
}))

const showContextMenu = (e: MouseEvent) => {
  e.preventDefault()
  menuPosition.x = e.clientX
  menuPosition.y = e.clientY
  menuVisible.value = true
  // 添加右键监听
  document.addEventListener('contextmenu', handleRightClickOutside, { capture: true })
}

const openCurrent = () => {
  router.push(props.routeInfo)
  closeMenu()
}

const openNewTab = () => {
  const url = router.resolve(props.routeInfo).href
  window.open(url, '_blank')
  closeMenu()
}

const closeMenu = () => {
  menuVisible.value = false
  // 移除右键监听
  document.removeEventListener('contextmenu', handleRightClickOutside, { capture: true })
}

const handleClickOutside = (e: MouseEvent) => {
  if (menuEl.value && !menuEl.value.contains(e.target as Node)) {
    closeMenu()
  }
}

const handleRightClickOutside = (e: MouseEvent) => {
  if (menuEl.value && !menuEl.value.contains(e.target as Node)) {
    e.preventDefault()
    closeMenu()
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
  document.addEventListener('scroll', closeMenu, true)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
  document.removeEventListener('scroll', closeMenu, true)
  // 确保卸载时移除右键监听
  document.removeEventListener('contextmenu', handleRightClickOutside, { capture: true })
})
</script>

<style scoped>
.context-menu-wrapper {
  display: inline-block;
}

.context-menu {
  position: fixed;
  z-index: 99999;
  background: #fff;
  border: 1px solid #eee;
  border-radius: 4px;
  box-shadow: 0 3px 6px -4px rgba(0,0,0,0.12),
  0 6px 16px 0 rgba(0,0,0,0.08),
  0 9px 28px 8px rgba(0,0,0,0.05);
  min-width: 120px;
}

.menu-item {
  padding: 8px 12px;
  cursor: pointer;
  transition: all 0.2s;
}

.menu-item:hover {
  background: #f5f5f5;
  color: #1890ff;
}
</style>