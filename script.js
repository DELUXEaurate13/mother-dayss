
const SECRET_CODE = "221232026";
const SUCCESS_PAGE = "home.html";

const form = document.getElementById("passwordForm");
const inputs = [...document.querySelectorAll(".code-box")];
const message = document.getElementById("message");

function getCode() {
  return inputs.map(input => input.value).join("");
}

// Hanya menerima angka
inputs.forEach((input, index) => {
  input.addEventListener("input", () => {
    input.value = input.value.replace(/\D/g, "").slice(-1);

    if (input.value && index < inputs.length - 1) {
      inputs[index + 1].focus();
    }

    message.textContent = "";
  });

  // Backspace kembali ke kotak sebelumnya
  input.addEventListener("keydown", event => {
    if (
      event.key === "Backspace" &&
      !input.value &&
      index > 0
    ) {
      inputs[index - 1].focus();
    }

    if (event.key === "ArrowLeft" && index > 0) {
      inputs[index - 1].focus();
    }

    if (event.key === "ArrowRight" && index < inputs.length - 1) {
      inputs[index + 1].focus();
    }
  });

  // Mendukung paste kode lengkap
  input.addEventListener("paste", event => {
    event.preventDefault();

    const pasted = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, inputs.length);

    pasted.split("").forEach((digit, i) => {
      inputs[i].value = digit;
    });

    const nextEmpty = inputs.find(input => !input.value);

    if (nextEmpty) {
      nextEmpty.focus();
    } else {
      inputs[inputs.length - 1].focus();
    }
  });
});

// Validasi password
form.addEventListener("submit", event => {
  event.preventDefault();

  const code = getCode();

  if (code.length !== inputs.length) {
    message.textContent = "Please complete all the boxes.";
    return;
  }

  if (code === SECRET_CODE) {
    message.textContent = "Access granted. Welcomee ♡";

    setTimeout(() => {
      window.location.href = SUCCESS_PAGE;
    }, 700);
  } else {
    message.textContent = "Incorrect code. Try again.";

    inputs.forEach(input => {
      input.value = "";
    });

    inputs[0].focus();
  }
});
