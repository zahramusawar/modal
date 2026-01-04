// element access
const modal = document.getElementById('modal');

//  open modal button
const openModalBtn = document.getElementById('openModal');

// Get close button
const closeBtn = document.querySelector('.close');

// Open modal
openModalBtn.addEventListener('click', () => {
    modal.style.display = 'flex';
});

// Close modal = X
closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

// Close
window.addEventListener('click', (e) => {
    if(e.target === modal) {
        modal.style.display = 'none';
    }
});
// submit button
const submitBtn = document.querySelector('.modal .btn');
// give alert
submitBtn.addEventListener('click', () => {
    alert("Thank you, your free ride is booked! Check your email.");
    modal.style.display = 'none'; 
});
