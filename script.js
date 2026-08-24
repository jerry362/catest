document.addEventListener("DOMContentLoaded", () => {
  const answerBtn = document.getElementById("show-answer-btn");
  const quizAnswer = document.getElementById("quiz-answer");

  answerBtn.addEventListener("click", () => {
    if (quizAnswer.classList.contains("hidden")) {
      quizAnswer.classList.remove("hidden");
      answerBtn.textContent = "정답 숨기기";
    } else {
      quizAnswer.classList.add("hidden");
      answerBtn.textContent = "정답 확인하기";
    }
  });
});
