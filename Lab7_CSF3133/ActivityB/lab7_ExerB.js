// Get the form and progress elements
const form = document.getElementById("signup");
const fields = form.querySelectorAll("input, select");
const bar = document.getElementById("bar");
const statusText = document.getElementById("status");
const result = document.getElementById("result");

// Each of the 4 filled fields adds 25%
function updateProgress() {
  let filled = 0;
  fields.forEach(function (field) {
    if (field.value.trim() !== "") {
      filled++;
    }
  });

  const percent = filled * 25;
  bar.style.width = percent + "%";
  statusText.textContent = percent === 100 ? "100% - Ready to submit!" : percent + "% complete";
}

// Update when the user types or chooses an option
fields.forEach(function (field) {
  field.addEventListener("input", function () {
    result.textContent = "";
    updateProgress();
  });
  field.addEventListener("change", updateProgress);
});

// Show a thank-you message without reloading the page
form.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  form.reset();
  updateProgress();
  result.textContent = "Thank you, " + name + "! Your sign-up is complete.";
});

// Keep the bar correct if the browser restores typed values
updateProgress();
