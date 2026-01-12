import * as monaco from 'monaco-editor';
import { ref, nextTick, onBeforeUnmount } from 'vue';

export function useMonacoEditor(initialLanguage: string = 'javascript') {
    // 编辑器实例
    let monacoEditor: monaco.editor.IStandaloneCodeEditor | null = null;
    // 编辑器模型
    let editorModel: monaco.editor.ITextModel | null = null;
    // 目标元素Ref
    const monacoEditorRef = ref<HTMLElement | null>(null);

    // 创建编辑器模型
    const createModel = (value: string = '', language: string) => {
        // 销毁旧模型
        if (editorModel) {
            editorModel.dispose();
        }
        // 创建新模型
        editorModel = monaco.editor.createModel(value, language);
        return editorModel;
    };

    // 创建编辑器实例
    function createEditor(
        editorOption: monaco.editor.IStandaloneEditorConstructionOptions = {}
    ) {
        if (!monacoEditorRef.value) return null;

        // 初始化模型
        if (!editorModel) {
            createModel(editorOption.value || '', initialLanguage);
        }

        // 创建编辑器
        monacoEditor = monaco.editor.create(monacoEditorRef.value, {
            model: editorModel,
            minimap: { enabled: true },
            roundedSelection: true,
            theme: 'vs-dark',
            multiCursorModifier: 'ctrlCmd',
            scrollbar: {
                verticalScrollbarSize: 8,
                horizontalScrollbarSize: 8,
            },
            lineNumbers: 'on',
            tabSize: 2,
            fontSize: 14,
            autoIndent: 'advanced',
            automaticLayout: true,
            ...editorOption,
        });

        return monacoEditor;
    }

    // 格式化文档
    async function formatDoc() {
        if (!monacoEditor) return false;
        try {
            await monacoEditor.getAction('editor.action.formatDocument')?.run();
            return true;
        } catch (error) {
            return false;
        }
    }

    // 更新内容（支持语言切换）
    function updateVal(val: string, language?: string) {
        nextTick(async () => {
            if (!monacoEditor || !editorModel) return;

            // 临时取消只读
            const isReadOnly = getOption(monaco.editor.EditorOption.readOnly);
            if (isReadOnly) {
                updateOptions({ readOnly: false });
            }

            // 切换语言时重建模型
            if (language && language !== editorModel.getLanguageId()) {
                createModel(val, language);
                monacoEditor.setModel(editorModel);
            } else {
                editorModel.setValue(val);
            }

            // 兼容格式化（部分语言不支持）
            const supportFormat = ['javascript', 'json', 'jsonc', 'html', 'xml', 'plaintext', 'properties', 'yaml'].includes(
                editorModel.getLanguageId()
            );
            if (supportFormat) {
                await formatDoc();
            }

            // 恢复只读
            if (isReadOnly) {
                updateOptions({ readOnly: true });
            }
        });
    }

    function updateReadOnly(readOnly: boolean) {
        nextTick(async () => {
            if (!monacoEditor || !editorModel) return;
            updateOptions({ readOnly: readOnly });
        });
    }

    // 更新模型语言
    function updateModelLanguage(language: string) {
        if (!editorModel) return;
        // 更新模型语言
        editorModel.setLanguage(language);
        // 触发重新解析
        monacoEditor?.trigger('language-change', 'editor.action.triggerSuggest', {});
    }

    // 更新编辑器配置
    function updateOptions(opt: monaco.editor.IStandaloneEditorConstructionOptions) {
        monacoEditor?.updateOptions(opt);
        // 主题切换
        if (opt.theme) {
            monaco.editor.setTheme(opt.theme as string);
        }
    }

    // 获取配置项
    function getOption<T extends monaco.editor.EditorOption>(name: T) {
        return monacoEditor?.getOption(name) as monaco.editor.EditorOptionValues[T];
    }

    // 获取编辑器实例
    function getEditor() {
        return monacoEditor;
    }

    // 销毁资源
    function dispose() {
        if (monacoEditor) {
            monacoEditor.dispose();
            monacoEditor = null;
        }
        if (editorModel) {
            editorModel.dispose();
            editorModel = null;
        }
    }

    // 组件卸载时销毁
    onBeforeUnmount(() => {
        dispose();
    });

    return {
        monacoEditorRef,
        createEditor,
        getEditor,
        updateVal,
        updateOptions,
        getOption,
        formatDoc,
        updateModelLanguage,
        updateReadOnly,
        dispose,
    };
}