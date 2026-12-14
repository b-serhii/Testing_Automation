import tseslint from 'typescript-eslint';
export default tseslint.config({ ignores: ['node_modules/**', 'evidence/**', 'results/**', 'playwright-report/**', 'blob-report/**', 'test-results/**', 'experiments/answers/**'] }, ...tseslint.configs.recommended);
