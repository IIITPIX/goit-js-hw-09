const formData = { email: '', message: '' };

const form = document.querySelector('.feedback-form');
const inputEmail = form.querySelector('input[name="email"]');
const inputTextArea = form.querySelector('textarea[name="message"]');

const localStorageData = JSON.parse(
  localStorage.getItem('feedback-form-state')
);

const emailField = form.getElementsByTagName('input');
const textareaField = form.getElementsByTagName('textarea');

if (localStorageData) {
  inputEmail.value = localStorageData.email;
  inputTextArea.value = localStorageData.message;
  formData.email = localStorageData.email;
  formData.message = localStorageData.message;
}

form.addEventListener('input', handleInput);

function handleInput() {
  formData.email = inputEmail.value.trim();
  formData.message = inputTextArea.value.trim();
  localStorage.setItem('feedback-form-state', JSON.stringify(formData));
}

form.addEventListener('submit', e => handleSubmit(e));

function handleSubmit(e) {
  e.preventDefault();
  if (formData.email.trim() === '' || formData.message.trim() === '') {
    alert('Fill please all fields');
    return;
  }
  console.log(formData);
  formData.email = '';
  formData.message = '';
  inputEmail.value = '';
  inputTextArea.value = '';
  localStorage.clear();
}
