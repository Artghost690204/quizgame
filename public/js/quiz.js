const question =
    JSON.parse(
        localStorage.getItem("currentQuestion")
    );

const questionText =
    document.getElementById("questionText");

questionText.innerText =
    question.question;

const buttons =
    document.querySelectorAll(".answerBtn");

buttons.forEach((button, index) => {

    button.innerText =
        question.answers[index];

});