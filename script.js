emailjs.init("uP3mFeSnDrczenbll");
 
const btn = document.getElementById("button");
const form = document.getElementById('contact-form');
 
form.addEventListener('submit', function(event) {
  event.preventDefault();
 
  // Cambiamos el texto para indicar progreso
  btn.innerText = 'Enviando...'; 
 
  const serviceID = 'service_yf0dwu4';
  const templateID = 'template_cbse7ta';
 
  emailjs.sendForm(serviceID, templateID, this)
    .then(() => {
      btn.innerText = 'Enviar cotizacion';
      alert('¡Mensaje enviado!, nos contactaremos contigo lo antes posible');
      this.reset(); 
    }, (err) => {
      btn.innerText = 'Enviar cotizacion';
      alert("Error: " + JSON.stringify(err));
    });
});
 