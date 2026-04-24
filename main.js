document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
      contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const elementos = document.querySelectorAll('.animar');

        function mostrarElementos() {
          const alturaPantalla = window.innerHeight;

          elementos.forEach(el => {
            const posicion = window.getBoundingClientRect().top;
            
            if (posicion < alturaPantalla - 100) {
              el.classList.add('visible');
            } 
          });
        }

        window.addEventListener('scroll', mostrarElementos);
        window.addEventListener('load', mostrarElementos);

        const respuesta = document.getElementById('respuesta');
        respuesta.innerHTML = 'Enviando...';
        respuesta.classList.add('mostrar');
        
        const formData = new FormData(contactForm);
        
        fetch('procesar.php', {
          method: 'POST',
          body: formData
        })
        .then(response => response.json())
        .then(data => {
          const respuesta = document.getElementById('respuesta');

          if (data.success) {
            respuesta.innerHTML = "✅" + data.mensaje;
            respuesta.style.color = "green";

            contactForm.reset();

            contactForm.querySelector("button").disabled = true;
            
          } else {
          respuesta.innerHTML = "❌ Error al enviar el mensaje";
          respuesta.style.color = "red";
          }
        });
      });
    }
  });

  window.addEventListener('load' , () => {
    document.body.classList.add('visible');
  });