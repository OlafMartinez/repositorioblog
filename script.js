function mostrarAlerta(e) {
  e.preventDefault();

  document.getElementById("alerta").innerHTML = `
    <div class="alert alert-success alert-dismissible fade show mt-3">
      Mensaje enviado
      <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    </div>
  `;
}