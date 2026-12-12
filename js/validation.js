function showError(inputId, message) {
    const input = document.getElementById(inputId);
    const errorElement = document.getElementById(`${inputId}-error`);
    input.classList.add('input-error');
    errorElement.textContent = message;
}
function clearError(inputId) {
    const input = document.getElementById(inputId);
    const errorElement = document.getElementById(`${inputId}-error`);
    input.classList.remove('input-error');
    errorElement.textContent = "";
}