const text = document.querySelector(".clamp-text");
const button = document.querySelector(".toggle-button");

let expanded = false;

button.addEventListener("click", () => {
  expanded = !expanded;
  text.style.webkitLineClamp = expanded ? "unset" : "3";
  button.textContent = expanded ? "접기" : "더 보기";
});
