function displayAlert(msg, type) {
  const alertBox = document.createElement('div');
  alertBox.className = `alert alert-${type} mt-3 text-center`;
  alertBox.textContent = msg;
  
  
  const form = document.getElementById('signupForm');
  if (form && form.parentNode) {
    form.parentNode.insertBefore(alertBox, form);
  } else {
   
    document.body.appendChild(alertBox);
  }
  
  setTimeout(() => alertBox.remove(), 3000);
}

document.getElementById('signupForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const fname = document.getElementById('firstName').value;
  const lname = document.getElementById('lastName').value;
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const repeatPwd = document.getElementById('repeatPassword').value;

  if (password !== repeatPwd) {
    displayAlert("Passwords don't match", "warning");
    return;
  }

  try {
    const response = await fetch('/create-account', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ fname, lname, email, pwd: password })
    });

    const result = await response.json();
    
    if (result.success) {
      displayAlert(result.message, 'success');
      e.target.reset();
    } else {
      displayAlert(result.message, 'danger');
    }
    
  } catch (error) {
    displayAlert('Server error', 'danger');
  }
});