const source = document.querySelector('#source');
const status = document.querySelector('#status');
const transformer = new markmap.Transformer([]);
transformer.md.set({ html: false, linkify: false });
const view = markmap.Markmap.create('#mindmap', { duration: 0, maxWidth: 260 });

async function render() {
  delete status.dataset.error;
  try {
    const markdown = source.value.trim() || '# 思维导图';
    const { root } = transformer.transform(markdown);
    await view.setData(root);
    await view.fit();
    status.textContent = source.value.trim() ? '拖动平移，使用滚轮缩放。' : '输入 Markdown 后更新导图。';
  } catch (error) {
    status.dataset.error = '';
    status.textContent = '无法生成导图，请检查 Markdown。';
    console.error(error);
  }
}

document.querySelector('#render').addEventListener('click', render);
document.querySelector('#fit').addEventListener('click', () => view.fit());
source.addEventListener('keydown', (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
    event.preventDefault();
    render();
  }
});
render();
