const form = document.getElementById("calculatorForm");
const startInput = document.getElementById("startDate");
const endInput = document.getElementById("endDate");
const errorMessage = document.getElementById("errorMessage");
const resultCard = document.getElementById("resultCard");
const totalDaysElement = document.getElementById("totalDays");
const monthsElement = document.getElementById("months");
const remainingDaysElement = document.getElementById("remainingDays");

// Máscara DD/MM/AAAA: aceita somente números e insere as barras automaticamente.
function applyDateMask(input) {
  input.addEventListener("input", () => {
    const digits = input.value.replace(/\D/g, "").slice(0, 8);
    let formatted = "";
    for (let i = 0; i < digits.length; i++) {
      if (i === 2 || i === 4) formatted += "/";
      formatted += digits[i];
    }
    input.value = formatted;
    hideError();
    resultCard.hidden = true;
  });
}

applyDateMask(startInput);
applyDateMask(endInput);

// Converte uma data gregoriana válida em número de dias desde uma origem.
// O uso de UTC evita diferenças por fuso horário e horário de verão.
function parseDate(value) {
  if (!/^\d{2}\/\d{2}\/\d{4}$/.test(value)) return null;

  const day = Number(value.slice(0, 2));
  const month = Number(value.slice(3, 5));
  const year = Number(value.slice(6, 10));
  if (year < 1 || year > 9999) return null;

  const date = new Date(0);
  date.setUTCHours(0, 0, 0, 0);
  date.setUTCFullYear(year, month - 1, day);

  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) return null;

  return Math.floor(date.getTime() / 86400000);
}

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.hidden = false;
  resultCard.hidden = true;
}

function hideError() {
  errorMessage.textContent = "";
  errorMessage.hidden = true;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const start = parseDate(startInput.value);
  const end = parseDate(endInput.value);

  if (start === null) {
    showError("Informe uma data inicial válida no formato DD/MM/AAAA.");
    startInput.focus();
    return;
  }

  if (end === null) {
    showError("Informe uma data final válida no formato DD/MM/AAAA.");
    endInput.focus();
    return;
  }

  if (end < start) {
    showError("A data final não pode ser anterior à inicial.");
    endInput.focus();
    return;
  }

  // Contagem inclusiva: inclui o primeiro e o último dia.
  const totalDays = end - start + 1;
  const months = Math.floor(totalDays / 30);
  const remainingDays = totalDays % 30;

  totalDaysElement.textContent = `${totalDays} ${totalDays === 1 ? "dia" : "dias"}`;
  monthsElement.textContent = String(months);
  remainingDaysElement.textContent = String(remainingDays);

  hideError();
  resultCard.hidden = false;
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch((error) => {
      console.error("Não foi possível registrar o modo offline:", error);
    });
  });
}
