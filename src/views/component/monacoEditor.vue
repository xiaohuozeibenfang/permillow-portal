<template>
  <div ref="monacoEditorRef" :style="monacoEditorStyle"></div>
</template>

<script setup lang="ts">
import { useMonacoEditor } from '@/hooks/useMonacoEditor';
import { onMounted, computed, watch, defineProps, withDefaults, defineEmits } from 'vue';

// 定义Props
const props = withDefaults(
    defineProps<{
      width?: string | number;
      height?: string | number;
      language?: string;
      readOnly: boolean,
      editorOption?: monaco.editor.IStandaloneEditorConstructionOptions;
      modelValue: string;
    }>(),
    {
      width: '100%',
      height: '100%',
      language: 'javascript',
      readOnly: false,
      editorOption: () => ({}),
      modelValue: '',
    }
);

// 定义Emits
const emits = defineEmits<{
  (e: 'blur'): void;
  (e: 'update:modelValue', val: string): void;
}>();

// 计算编辑器样式
const monacoEditorStyle = computed(() => ({
  width: typeof props.width === 'string' ? props.width : `${props.width}px`,
  height: typeof props.height === 'string' ? props.height : `${props.height}px`,
}));

// 初始化Monaco Hook
const { monacoEditorRef, createEditor, updateVal, updateOptions, getEditor, updateModelLanguage, updateReadOnly } = useMonacoEditor(props.language);

// 编辑器实例
let editorInstance: monaco.editor.IStandaloneCodeEditor | null = null;

// 初始化编辑器
onMounted(() => {
  editorInstance = createEditor({
    ...props.editorOption,
    value: props.modelValue,
    language: props.language,
    readOnly: props.readOnly,
  });

  // 监听内容变化
  editorInstance?.onDidChangeModelContent(() => {
    const value = editorInstance!.getValue();
    emits('update:modelValue', value);
  });

  // 监听失焦事件
  editorInstance?.onDidBlurEditorText(() => {
    emits('blur');
  });
});

// 监听modelValue变化
watch(
    () => props.modelValue,
    (newVal) => {
      if (newVal !== getEditor()?.getValue()) {
        updateVal(newVal);
      }
    },
    { immediate: true }
);

// 监听language变化
watch(
    () => props.language,
    (newLang) => {
      if (newLang && editorInstance) {
        updateModelLanguage(newLang);
        updateVal(props.modelValue, newLang); // 同步内容确保语法解析
      }
    },
    { immediate: true }
);

watch(
    () => props.readOnly,
    (readOnly) => {
      updateReadOnly(readOnly)
    },
    { immediate: true }
);

// 暴露方法给父组件
defineExpose({
  updateOptions,
  getEditor,
  updateModelLanguage,
});
</script>