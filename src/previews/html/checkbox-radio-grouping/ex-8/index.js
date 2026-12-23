const otherInput = document.getElementById("other-contact");

document.querySelectorAll('[name="contact"]').forEach((radio) => {
  radio.addEventListener("change", () => {
    const isOther = radio.value === "other";
    otherInput.disabled = !isOther;
    otherInput.style.display = isOther ? "block" : "none";
    if (isOther) otherInput.focus();
  });
});
