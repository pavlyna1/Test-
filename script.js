let quizData = [];      
let scoreResults = [];  
let currentQuiz = 0;
let totalScore = 0;
let selectedAnswerPoints = null;

const quizContainer = document.getElementById('quiz');
const questionEl = document.getElementById('question');
const answersListEl = document.getElementById('answers-list');
const submitBtn = document.getElementById('submit-btn');
const progressEl = document.getElementById('progress');

async function startQuiz() {
    try {
        const response = await fetch('questions.json');
        if (!response.ok) throw new Error('Помилка завантаження JSON');
        const data = await response.json();
        
        quizData = data.questions;
        scoreResults = data.results;
        
        loadQuiz();
    } catch (error) {
        questionEl.innerText = "Помилка завантаження тесту.";
        console.error(error);
    }
}

function loadQuiz() {
    selectedAnswerPoints = null; 
    
    progressEl.innerText = `Запитання ${currentQuiz + 1} з ${quizData.length}`;
    
    const currentQuizData = quizData[currentQuiz];
    questionEl.innerText = currentQuizData.question;
    
    answersListEl.innerHTML = '';
    
    currentQuizData.answers.forEach((answer) => {
        const li = document.createElement('li');
        li.innerText = answer.text;
        
        
        li.addEventListener('click', () => {
            selectAnswer(li, answer.points);
        });
        
        answersListEl.appendChild(li);
    });
}

function selectAnswer(selectedLi, points) {
    const allAnswers = answersListEl.querySelectorAll('li');
     
    allAnswers.forEach(li => li.classList.remove('selected'));
     
    selectedLi.classList.add('selected');
    selectedAnswerPoints = points;
}

submitBtn.addEventListener('click', () => {
    if (selectedAnswerPoints === null) {
        alert("Будь ласка, оберіть один з варіантів!");
        return;
    }
    
    totalScore += selectedAnswerPoints;
    currentQuiz++;
    
    if (currentQuiz < quizData.length) {
        loadQuiz();
    } else {
        showResults();
    }
});

function showResults() {
    const finalResult = scoreResults.find(result => totalScore >= result.min && totalScore <= result.max) 
                        || { rank: "Завершено", feedback: "Тест успішно пройдено!" };

    quizContainer.innerHTML = `
        <div class="quiz-header">
            <h2>Тест завершено!</h2>
            <p>Ви набрали: <strong>${totalScore}</strong> балів.</p>
            <div style="margin-top: 20px; padding: 15px; background: #eef2f7; border-left: 5px solid #3498db; border-radius: 4px;">
                <h3 style="margin-top: 0; color: #2c3e50;">${finalResult.rank}</h3>
                <p style="margin-bottom: 0; color: #555;">${finalResult.feedback}</p>
            </div>
        </div>
        <button onclick="location.reload()" style="margin-top: 20px; background-color: #2ecc71; color: white; border: none; width: 100%; padding: 1.2rem; cursor: pointer; font-size: 1.2rem;">Пройти знову</button>
    `;
}

startQuiz();