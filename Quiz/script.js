const questions = [
  {
    text: "Which HTML element is used to define the largest heading?",
    options: ["<heading>", "<h1>", "<h6>", "<title>"],
    correctIndex: 1,
  },
  {
    text: "Which CSS property is used to change the text color of an element?",
    options: ["background-color", "color", "font-style", "text-decoration"],
    correctIndex: 1,
  },
  {
    text: "Inside which HTML element do we put JavaScript?",
    options: ["<javascript>", "<js>", "<script>", "<code>"],
    correctIndex: 2,
  },
  {
    text: "Which jQuery syntax is used to select an element by its ID 'demo'?",
    options: [
      "document.getElementById('demo')",
      "$('#demo')",
      "getElement('demo')",
      "query('#demo')",
    ],
    correctIndex: 1,
  },
  {
    text: "Which Bootstrap 5 class makes an element responsive grid container?",
    options: [
      ".grid-container",
      ".container-fluid",
      ".row-fluid",
      ".container-responsive",
    ],
    correctIndex: 1,
  },
];

let currentIndex = 0;
const selectedAnswers = new Array(questions.length).fill(null);
let scoreSoFar = 0;
let submitted = false;

let timerSeconds = 10 * 60;
let timerInterval = null;

function formatTime(totalSeconds) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function calculateScoreSoFar() {
  let count = 0;
  for (let i = 0; i < questions.length; i++) {
    if (
      selectedAnswers[i] !== null &&
      selectedAnswers[i] === questions[i].correctIndex
    ) {
      count++;
    }
  }
  scoreSoFar = count;
}

function calculateCompletionPercent() {
  const answered = selectedAnswers.filter((v) => v !== null).length;
  return Math.round((answered / questions.length) * 100);
}

function allAnswered() {
  return selectedAnswers.every((v) => v !== null);
}

function updateSubmitButtonState() {
  if (!submitted) {
    if (allAnswered()) {
      $("#submitBtn").prop("disabled", false);
      $("#messageArea").html("");
    } else {
      $("#submitBtn").prop("disabled", true);
      $("#messageArea").html(
        '<div class="alert alert-warning py-2">Please answer all questions before submitting.</div>'
      );
    }
  }
}

function renderReviewNav() {
  const $nav = $("#reviewNav");
  $nav.empty();
  for (let i = 0; i < questions.length; i++) {
    const answered = selectedAnswers[i] !== null;
    const btn = $(
      `<button type="button" class="btn btn-nav" data-index="${i}">Q${
        i + 1
      }</button>`
    );
    if (i === currentIndex) {
      btn.addClass("fw-semibold");
    }
    if (answered) {
      btn.addClass("border-success");
    } else {
      btn.addClass("border-secondary");
    }
    $nav.append(btn);
  }
}

function renderProgress() {
  $("#progressQuestion").text(
    `Question ${currentIndex + 1} of ${questions.length}`
  );
  $("#progressScore").text(`Score: ${scoreSoFar}`);
  $("#progressTime").text(`Time left: ${formatTime(timerSeconds)}`);
  const pct = calculateCompletionPercent();
  $("#completionBar")
    .css("width", pct + "%")
    .attr("aria-valuenow", pct);
  renderReviewNav();
  updateSubmitButtonState();
}

function renderQuestion() {
  const q = questions[currentIndex];
  $("#questionText").text(q.text);

  const $form = $("#optionsForm");
  $form.empty();

  q.options.forEach((optText, idx) => {
    const optId = `q${currentIndex}_opt${idx}`;
    const isChecked = selectedAnswers[currentIndex] === idx;
    const wrapper = $('<div class="option form-check"></div>');

    const $input = $(
      `<input class="form-check-input" type="radio" name="q${currentIndex}" id="${optId}" value="${idx}">`
    );
    if (isChecked) $input.prop("checked", true);

    const $label = $(
      `<label class="form-check-label" for="${optId}"></label>`
    ).text(optText);

    wrapper.append($input).append($label);
    $form.append(wrapper);
  });

  if (submitted) {
    $("#optionsForm input[type=radio]").prop("disabled", true);
    highlightResultsForCurrent();
  } else {
    $("#optionsForm input[type=radio]").on("change", function () {
      const selectedIdx = parseInt($(this).val(), 10);
      selectedAnswers[currentIndex] = selectedIdx;
      calculateScoreSoFar();
      renderProgress();
    });
  }
}

function highlightResultsForCurrent() {
  const q = questions[currentIndex];
  const selectedIdx = selectedAnswers[currentIndex];
  $("#optionsForm .option").each(function (i) {
    $(this).removeClass("correct wrong");
    if (i === q.correctIndex) {
      $(this).addClass("correct");
    }
    if (
      selectedIdx !== null &&
      i === selectedIdx &&
      selectedIdx !== q.correctIndex
    ) {
      $(this).addClass("wrong");
    }
  });
}

function goToQuestion(index) {
  currentIndex = Math.max(0, Math.min(index, questions.length - 1));
  renderQuestion();
  renderProgress();
}

function submitQuiz(auto = false) {
  if (submitted) return;

  if (!auto && !allAnswered()) {
    $("#messageArea").html(
      '<div class="alert alert-warning">Please answer all questions before submitting the quiz.</div>'
    );
    return;
  }

  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }

  calculateScoreSoFar();
  submitted = true;
  renderQuestion();
  renderProgress();

  const total = questions.length;
  const resultHtml = `
        <div class="alert alert-success">
          <div class="fw-semibold mb-1">Quiz Submitted!</div>
          <div>Your final score is <strong>${scoreSoFar} / ${total}</strong>.</div>
        </div>
      `;
  $("#messageArea").html(resultHtml);

  $("#submitBtn").prop("disabled", true).addClass("disabled");
}

function startTimer() {
  timerInterval = setInterval(() => {
    timerSeconds--;
    if (timerSeconds <= 0) {
      timerSeconds = 0;
      renderProgress();
      clearInterval(timerInterval);
      timerInterval = null;
      submitQuiz(true);
    } else {
      renderProgress();
    }
  }, 1000);
}

$(document).ready(function () {
  renderQuestion();
  renderProgress();
  startTimer();

  $("#nextBtn").on("click", function () {
    if (currentIndex < questions.length - 1) {
      goToQuestion(currentIndex + 1);
    }
  });
  $("#prevBtn").on("click", function () {
    if (currentIndex > 0) {
      goToQuestion(currentIndex - 1);
    }
  });

  $("#reviewNav").on("click", "button", function () {
    const idx = parseInt($(this).attr("data-index"), 10);
    goToQuestion(idx);
  });

  $("#submitBtn").on("click", function () {
    submitQuiz(false);
  });
});
