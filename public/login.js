function showMessage(msg, type) {
  const msgDiv = document.createElement('div');
  msgDiv.className = `alert alert-${type} mt-2`;
  msgDiv.textContent = msg;
  
  const form = document.getElementById('loginForm');
  if (form && form.parentNode) {
    form.parentNode.insertBefore(msgDiv, form);
  } else {
    document.body.appendChild(msgDiv);
  }
  
  setTimeout(() => msgDiv.remove(), 3000);
}

document.getElementById('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  try {
    const response = await fetch('/check-login', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ email, pwd: password })
    });

    const result = await response.json();
    
    if (result.success) {
      showMessage(result.message, 'success');
      e.target.reset();
    } else {
      showMessage(result.message, 'danger');
    }
    
  } catch (error) {
    showMessage('Network error', 'danger');
  }
});