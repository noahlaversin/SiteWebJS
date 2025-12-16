
document.addEventListener('DOMContentLoaded', function() {
    

    const form = document.getElementById('contactForm');
    

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        
        const name = document.querySelector('input[name="name"]').value;
        const email = document.querySelector('input[name="email"]').value;
        const message = document.querySelector('textarea[name="message"]').value;

        const messageData = {
            name: name,
            email: email,
            message: message
        };
        
      
        let messages = JSON.parse(localStorage.getItem('messages')) || [];
        
       
        messages.push(messageData);
        
        
        localStorage.setItem('messages', JSON.stringify(messages));
        
      
        form.reset();
        
     
        displayMessages();
        
     
        alert('Message enregistré avec succès !');
    });
    
   
    function displayMessages() {
        const messages = JSON.parse(localStorage.getItem('messages')) || [];
        
        
        let container = document.getElementById('messagesContainer');
        if (!container) {
            container = document.createElement('div');
            container.id = 'messagesContainer';
            document.querySelector('main').appendChild(container);
        }
        

        container.innerHTML = '<h2>Messages enregistrés</h2>';
        

        if (messages.length === 0) {
            container.innerHTML += '<p class="no-messages">Aucun message pour le moment.</p>';
            return;
        }
        
        messages.forEach(function(msg, index) {
            const messageDiv = document.createElement('div');
            messageDiv.className = 'message-card';
            
            messageDiv.innerHTML = `
                <div class="message-header">
                    <strong>${msg.name}</strong>
                    <span class="message-email">${msg.email}</span>
                </div>
                <div class="message-body">${msg.message}</div>
            `;
            
            container.appendChild(messageDiv);
        });
    }


    displayMessages();
});
