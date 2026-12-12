const inquirySelect = document.getElementById('inquiry-select');
const allergies = document.getElementById('allergies');
const allergen = document.getElementById('allergy-check');
const dateSelector = document.getElementById('date-selector');
const date = document.getElementById('date');

inquirySelect.addEventListener('change', function() {
    if (inquirySelect.value === "allergy") {
        allergies.classList.remove('hidden');
        allergen.required = true;
    } else {
        allergies.classList.add('hidden');
        allergen.required = false;
        allergen.value = "";
        clearError(allergen.id);
    }
    if (inquirySelect.value === "pre-order") {
        dateSelector.classList.remove('hidden');
        date.required = true;
    } else {
        dateSelector.classList.add('hidden');
        date.required = false;
        date.value = "";
        clearError(date.id);
    }
});
const form = document.querySelector('#form');
const email = document.getElementById('email');
const firstName = document.getElementById('first-name');
const lastName = document.getElementById('last-name');
const details = document.getElementById('item-details');

form.addEventListener('submit', function(event) {
    event.preventDefault();
    clearError(email.id);
    clearError(firstName.id);
    clearError(lastName.id);
    clearError(details.id);
    clearError(inquirySelect.id);
    clearError(allergen.id);
    clearError(date.id);

    let isValid = true;


    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (email.value.trim() === "") {
        showError(email.id, 'Email is required');
        isValid = false;
    } else if (!emailPattern.test(email.value.trim())) {
        showError(email.id, 'Please enter a valid email address');
        isValid = false;
    }
    if (firstName.value.trim() === "") {
        showError(firstName.id, 'First name is required');
        isValid = false;
    }
    if (lastName.value.trim() === "") {
        showError(lastName.id, 'Last name is required');
        isValid = false;
    }
    if (details.value.trim() === "") {
        showError(details.id, 'Please provide inquiry');
        isValid = false;
    }
    if (inquirySelect.value === "") {
        showError(inquirySelect.id, 'Please select an inquiry type');
        isValid = false
    }
    if (inquirySelect.value === "allergy") {
        if (allergen.value.trim() === "") {
            showError(allergen.id, 'Please list allergy concerns with a comma (,) between items');
            isValid = false;
        }
    }
    if (inquirySelect.value === "pre-order") {
        if (date.value === "") {
            showError(date.id, 'please select a valid date');
            isValid = false;
        }
    }
    if (isValid) {
        form.submit();
    }
})