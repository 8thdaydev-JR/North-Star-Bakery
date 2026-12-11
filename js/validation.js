function showError(inputId, message) {
    const errorElement = document.getElementById(`${inputId}-error`);
    errorElement.textContent = message;
}
function clearError(inputId) {
    const errorElement = document.getElementById(`${inputId}-error`);
    errorElement.textContent = "";
}