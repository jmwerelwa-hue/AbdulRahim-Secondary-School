function toggleMenu() {
  document.getElementById('nav-list').classList.toggle('show');
}

function handleFormSubmit(event, messageBoxId) {
  event.preventDefault();
  const box = document.getElementById(messageBoxId);
  box.style.display = 'block';
  event.target.reset();
}
