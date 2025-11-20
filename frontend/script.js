async function getMessage() {
  try {
    const response = await fetch('/api/message');
    const data = await response.json();
    document.getElementById('message').textContent = data.message;
  } catch (error) {
    console.error('Error:', error);
  }
}

async function sendMessage() {
  const input = document.getElementById('input');
  const text = input.value;
  if (!text) return;
  
  try {
    const response = await fetch('/api/message', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text })
    });
    const data = await response.json();
    document.getElementById('message').textContent = 'Sent: ' + data.received;
    input.value = '';
  } catch (error) {
    console.error('Error:', error);
  }
}

// Load message on page load
getMessage();