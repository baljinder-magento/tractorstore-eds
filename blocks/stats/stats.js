/**
 * Stats block: each authored row is "big value | short label".
 * @param {Element} block The stats block element
 */
export default function decorate(block) {
  const list = document.createElement('ul');
  [...block.children].forEach((row) => {
    const [value, label] = row.children;
    if (!value?.textContent.trim()) return;
    const item = document.createElement('li');
    const strong = document.createElement('strong');
    strong.textContent = value.textContent.trim();
    const span = document.createElement('span');
    span.textContent = label?.textContent.trim() || '';
    item.append(strong, span);
    list.append(item);
  });
  block.replaceChildren(list);
}
