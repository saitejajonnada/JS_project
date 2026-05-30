let count = 0;

const display = document.getElementById('count-display');
const clearBtn = document.getElementById('clear-btn');
const errorMsg = document.getElementById('error-msg');

function updateUI() {
  display.innerHTML = count;
  clearBtn.style.display = count > 0 ? 'block' : 'none';
  errorMsg.style.visibility = 'hidden';
}

function increment() {
  count++;
  updateUI();
}

function decrement() {
  if (count === 0) {
    errorMsg.style.visibility = 'visible';
    return;
  }
  count--;
  updateUI();
}

function clearCount() {
  count = 0;
  updateUI();
}