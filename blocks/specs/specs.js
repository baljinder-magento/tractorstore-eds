/**
 * Specs block: turns authored "label | value" rows into a specification table.
 *
 * In the document:
 *   | Specs                              |
 *   | Engine power | 75 HP               |
 *   | Transmission | 12F/12R             |
 *
 * @param {Element} block The block element
 */
export default function decorate(block) {
  const table = document.createElement('table');
  const body = document.createElement('tbody');

  [...block.children].forEach((row) => {
    const [label, value] = row.children;
    // Authors may leave rows or cells empty, so skip anything incomplete.
    if (!label?.textContent.trim() || !value?.textContent.trim()) return;

    const tr = document.createElement('tr');
    const th = document.createElement('th');
    th.scope = 'row';
    th.textContent = label.textContent.trim();
    const td = document.createElement('td');
    td.textContent = value.textContent.trim();
    tr.append(th, td);
    body.append(tr);
  });

  table.append(body);
  block.replaceChildren(table);
}
