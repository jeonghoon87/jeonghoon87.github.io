document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('hello').addEventListener('click', () => {
  document.getElementById('message').textContent = '오늘도 즐겁고 활기찬 하루 보내세요! 방문해 주셔서 감사합니다 😊';
});