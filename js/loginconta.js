
Inputmask({"mask": "(99) 99999-9999"}).mask(document.getElementById("telefone"));
Inputmask({"mask": "99999-999"}).mask(document.getElementById("cep"));

var form = document.getElementById("conta");

form.addEventListener("submit", function (e) 
{
  e.preventDefault();
  var isValid = true;
  var nome = document.getElementById("nome");
    if (nome.value.trim() === "" || nome.value.trim().split(/\s+/).length > 2)
   {
      nome.classList.add("is-invalid");
      isValid = false;
   }
   else
    {
    nome.classList.remove("is-invalid");
   }

   var ultimoNome = document.getElementById("ultimoNome");
    if (ultimoNome.value.trim() === "")
   {
      ultimoNome.classList.add("is-invalid");
      isValid = false;
   } 
    else 
    {
    ultimoNome.classList.remove("is-invalid");
    }

  var email = document.getElementById("email");
  var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.value.trim())) 
  {
    email.classList.add("is-invalid");
    isValid = false;
  }
   else
 {
    email.classList.remove("is-invalid");
  }

  var telefone = document.getElementById("telefone");
  if (telefone.inputmask.unmaskedvalue().length !== 11) 
    {
      telefone.classList.add("is-invalid");
      isValid = false;
      } 
      else 
      {
        telefone.classList.remove("is-invalid");
      }

    var estado = document.getElementById("estado");
    if (estado.value === "") 
    {
      estado.classList.add("is-invalid");
      isValid = false;
    }
     else
    {
      estado.classList.remove("is-invalid");
    }

  var cidade = document.getElementById("cidade");
  if (cidade.value.trim() === "")
   {
    cidade.classList.add("is-invalid");
    isValid = false;
  } 
  else {
    cidade.classList.remove("is-invalid");
  }

  var endereco = document.getElementById("endereco");
  if (endereco.value.trim() === "")
   {
    endereco.classList.add("is-invalid");
    isValid = false;
  } 
  else {
    endereco.classList.remove("is-invalid");
  }

  var numero = document.getElementById("numero");
  if (!/^\d+$/.test(numero.value.trim()) || numero.value.trim() === "")
   {
    numero.classList.add("is-invalid");
    isValid = false;
  } 
  else
 {
    numero.classList.remove("is-invalid");
  }

  var cep = document.getElementById("cep");
  if (cep.inputmask.unmaskedvalue().length !== 8)
 {
    cep.classList.add("is-invalid");
    isValid = false;
  }
   else
   {
    cep.classList.remove("is-invalid");
  }

  var password = document.getElementById("password");
  if (password.value.trim() === "")
 {
    password.classList.add("is-invalid");
    isValid = false;
  } 
  else
 {
    password.classList.remove("is-invalid");
  }

  var passwordConfirmation = document.getElementById("password-confirmation");
  if (passwordConfirmation.value.trim() === "" || passwordConfirmation.value !== password.value) 
  {
    passwordConfirmation.classList.add("is-invalid");
    isValid = false;
  } 
  else
  {
    passwordConfirmation.classList.remove("is-invalid");
  }

  if (isValid)
  {
    alert("Formulário enviado com sucesso!");
    form.submit();
  }
});
