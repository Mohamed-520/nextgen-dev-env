document.addEventListener('DOMContentLoaded', () => {
  const table = document.getElementById('ai-table');
  const headers = table.querySelectorAll('th');
  const tbody = table.querySelector('tbody');
  const directions = Array.from(headers).map(() => 'asc');

  headers.forEach((header, index) => {
    header.addEventListener('click', () => {
      const rows = Array.from(tbody.querySelectorAll('tr'));
      const dir = directions[index] === 'asc' ? 1 : -1;

      rows.sort((a, b) => {
        const aText = a.children[index].textContent.trim();
        const bText = b.children[index].textContent.trim();
        return aText.localeCompare(bText, undefined, { numeric: true }) * dir;
      });

      directions[index] = directions[index] === 'asc' ? 'desc' : 'asc';
      rows.forEach(row => tbody.appendChild(row));
    });
  });

  const toggle = document.getElementById('theme-toggle');
  toggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    toggle.textContent = document.body.classList.contains('dark') ? 'Light Mode' : 'Dark Mode';
  });
});
