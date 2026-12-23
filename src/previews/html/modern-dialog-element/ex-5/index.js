function showConfirm(title, message) {
  return new Promise((resolve) => {
    const dialog = document.getElementById("confirmDialog");
    document.getElementById("confirmTitle").textContent = title;
    document.getElementById("confirmMessage").textContent = message;

    dialog.addEventListener(
      "close",
      () => {
        resolve(dialog.returnValue === "true");
      },
      { once: true },
    );

    dialog.returnValue = ""; // Esc로 닫으면 이전 값("true")이 남을 수 있어 비움
    dialog.showModal();
  });
}

// 사용
document.getElementById("deleteBtn").addEventListener("click", async () => {
  const confirmed = await showConfirm(
    "정말 삭제하시겠습니까?",
    "이 작업은 되돌릴 수 없습니다.",
  );

  if (confirmed) {
    console.log("삭제 실행");
  }
});
