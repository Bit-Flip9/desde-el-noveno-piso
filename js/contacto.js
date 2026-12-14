

const form = document.querySelector('#contact-form');
const birthDate = document.querySelector('#birth-date');
const ageField = document.querySelector('#age');
const feedback = document.querySelector('#form-feedback');

const FORMSPREE_URL = 'https://formspree.io/f/mbgyyopk'; 

function calculateAge(value) {
  const birth = new Date(`${value}T00:00:00`);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const month = today.getMonth() - birth.getMonth();
  if (month < 0 || (month === 0 && today.getDate() < birth.getDate())) age--;
  return age;
}

birthDate.addEventListener('change', () => {
  ageField.value = birthDate.value ? calculateAge(birthDate.value) : '';
});

form.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!form.checkValidity() || Number(ageField.value) < 0) {
    form.classList.add('was-validated');
    feedback.textContent = 'Revise los campos marcados antes de enviar.';
    return;
  }

  const degrees = [...form.querySelectorAll('[name="grado"]:checked')].map((item) => item.value);
  if (degrees.length === 0) {
    feedback.textContent = 'Seleccione al menos un grado académico.';
    return;
  }

  // Asegura que la edad calculada vaya incluida en el envío aunque no hayan disparado 'change'
  ageField.value = birthDate.value ? calculateAge(birthDate.value) : '';

  const formData = new FormData(form);
  // Si marcaron varios grados académicos, los junta en un solo texto legible para el correo
  formData.set('grado', degrees.join(', '));

  feedback.textContent = 'Enviando formulario...';

  fetch(FORMSPREE_URL, {
    method: 'POST',
    body: formData,
    headers: {
      'Accept': 'application/json'
    }
  })
    .then((response) => {
      if (!response.ok) throw new Error('Error en el envío');
      feedback.textContent = 'Formulario enviado correctamente por correo.';
      form.reset();
      ageField.value = '';
      showIncome();
      form.classList.remove('was-validated');
    })
    .catch(() => {
      feedback.textContent = 'No se pudo enviar el correo. Intente nuevamente.';
    });
});

const income = document.querySelector('#income');
const output = document.querySelector('#income-output');
function showIncome() {
  output.value = '₡' + Number(income.value).toLocaleString('es-CR');
}
income.addEventListener('input', showIncome);
showIncome();
birthDate.max = new Date().toLocaleDateString('en-CA');