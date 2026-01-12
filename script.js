document.querySelectorAll(".like").forEach((btn) => {
  btn.addEventListener("click", () => {
    const likesText = btn.closest(".post").querySelector(".likes");
    let likes = parseInt(likesText.innerText);

    if (btn.classList.contains("fa-regular")) {
      btn.classList.remove("fa-regular");
      btn.classList.add("fa-solid");
      btn.style.color = "red";
      likes++;
    } else {
      btn.classList.remove("fa-solid");
      btn.classList.add("fa-regular");
      btn.style.color = "black";
      likes--;
    }
    likesText.innerText = likes + " likes";
  });
});

document.querySelectorAll(".save").forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("fa-solid");
    btn.classList.toggle("fa-regular");
  });
});
