document.addEventListener('DOMContentLoaded', function() {
    const button = document.getElementById('myButton');
    if (button) {
        button.addEventListener('click', function(event) {
            event.preventDefault(); // prevent form submit for demo
            alert('Message sent successfully!');
        });
    }
});
