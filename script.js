// const options = document.querySelector(".option-container");
const containerOpt = document.querySelector(".option-container");
const containerResult = document.querySelector(".result-container");
const inputs = document.querySelectorAll(
  ".option-container input[type='radio']"
);
const result = document.getElementById("result");
const btn = document.querySelector(".btn");

let selectedValue;

inputs.forEach((input) => {
  input.addEventListener("change", () => {
    selectedValue = input.value;
    console.log(selectedValue);
  });
});

btn.addEventListener("click", (e) => {
  e.preventDefault();

  if (!selectedValue) {
    alert("Please select a rating before submitting!");
    return;
  }

  containerOpt.classList.add("visually-hidden");
  containerResult.classList.remove("visually-hidden");
  result.textContent = `You selected ${selectedValue} out of 5`;
});
