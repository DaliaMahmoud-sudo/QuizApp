/**
 * ============================================
 * MAIN ENTRY POINT (index.js)
 * ============================================
 * 
 * This file is the starting point of your application.
 * It handles:
 * - Getting DOM elements
 * - Form validation
 * - Starting the quiz
 * - Loading/error states
 * 
 * DOM ELEMENTS TO GET:
 * - quizOptionsForm: #quizOptions
 * - playerNameInput: #playerName
 * - categoryInput: #categoryMenu
 * - difficultyOptions: #difficultyOptions
 * - questionsNumber: #questionsNumber
 * - startQuizBtn: #startQuiz
 * - questionsContainer: .questions-container
 **/
// Use quotes for IDs

import Quiz from "./quiz.js";
import Question from "./question.js";



const quizOptionsForm = document.getElementById("quizOptions");
const playerNameInput = document.getElementById("playerName");
const categoryInput = document.getElementById("categoryMenu");
const difficultyOptions = document.getElementById("difficultyOptions");
const questionsNumber = document.getElementById("questionsNumber");
const startQuizBtn = document.getElementById("startQuiz");
const questionsContainer = document.querySelector(".questions-container");
export let allQuestions=[];
/*
 * FUNCTIONS TO IMPLEMENT:

 * - showLoading() - Display loading spinner
 * - hideLoading() - Remove loading spinner
 * - showError(message) - Display error card
 * - validateForm() - Check if form is valid
 * - showFormError(message) - Show error on form
 * - resetToStart() - Reset to initial state
 * - startQuiz() - Main function to start quiz
 */
function showLoading(){
    document.querySelector(".loading-overlay").style.display = "flex";
}
function hideLoading(){
    document.querySelector(".loading-overlay").style.display = "none";
}

function resetToStart(){
    playerNameInput.value="";
    categoryInput.value="";
    difficultyOptions.value="easy";
    questionsNumber.value="10";
    quizOptionsForm.classList.remove("hidden")
}
 async function startQuiz(){
     showLoading();
let name=playerNameInput.value;
 let category=categoryInput.value;
 let difficulty= difficultyOptions.value;
 let number= questionsNumber.value;
let quiz = new Quiz(name, category, difficulty, number);
    await quiz.getQuestions(); // Wait for data
    
    quizOptionsForm.style.display = "none";
    
    let question = new Question(quiz, questionsContainer,number);
    question.displayQuestion();
    
    hideLoading();

//  questionsContainer.innerHTML=` <div class="game-card question-card">
      
//       <div class="xp-bar-container">
//         <div class="xp-bar-header">
//           <span class="xp-label"><i class="fa-solid fa-bolt"></i> Progress</span>
//           <span class="xp-value">Question 1/10</span>
//         </div>
//         <div class="xp-bar">
//           <div class="xp-bar-fill" style="width: 10%"></div>
//         </div>
//       </div>

//       <div class="stats-row">
//         <div class="stat-badge category">
//           <i class="fa-solid fa-bookmark"></i>
//           <span>General Knowledge</span>
//         </div>
//         <div class="stat-badge difficulty easy">
//           <i class="fa-solid fa-face-smile"></i>
//           <span>easy</span>
//         </div>
//         <div class="stat-badge timer">
//           <i class="fa-solid fa-stopwatch"></i>
//           <span class="timer-value">15</span>s
//         </div>
//         <div class="stat-badge counter">
//           <i class="fa-solid fa-gamepad"></i>
//           <span>1/10</span>
//         </div>
//       </div>

//       <h2 class="question-text">What is the capital of France?</h2>

//       <div class="answers-grid">
//         <button class="answer-btn" data-answer="London">
//           <span class="answer-key">1</span>
//           <span class="answer-text">London</span>
//         </button>
//         <button class="answer-btn" data-answer="Paris">
//           <span class="answer-key">2</span>
//           <span class="answer-text">Paris</span>
//         </button>
//         <button class="answer-btn" data-answer="Berlin">
//           <span class="answer-key">3</span>
//           <span class="answer-text">Berlin</span>
//         </button>
//         <button class="answer-btn" data-answer="Madrid">
//           <span class="answer-key">4</span>
//           <span class="answer-text">Madrid</span>
//         </button>
//       </div>

//       <p class="keyboard-hint">
//         <i class="fa-regular fa-keyboard"></i> Press 1-4 to select
//       </p>

//       <div class="score-panel">
//         <div class="score-item">
//           <div class="score-item-label">Score</div>
//           <div class="score-item-value">0</div>
//         </div>
//       </div>
//     </div>`

}

startQuizBtn.addEventListener('click',()=>{
    startQuiz();
})


// ============================================
// TODO: Create variable to store current quiz
// ============================================
// let currentQuiz = null;


// ============================================
// TODO: Create showLoading() function
// ============================================
// Set questionsContainer.innerHTML to loading HTML
// See index.html for the HTML structure





// ============================================
// TODO: Create showError(message) function
// ============================================
// Set questionsContainer.innerHTML to error HTML
// Include the message parameter in the display
// Add click listener to retry button that calls resetToStart()


// ============================================
// TODO: Create validateForm() function
// ============================================
// Return object: { isValid: boolean, error: string | null }
// Check:
// 1. questionsNumber has a value
// 2. Value is >= 1 (minimum questions)
// 3. Value is <= 50 (maximum questions)


// ============================================
// TODO: Create showFormError(message) function
// ============================================
// Create error div with class 'form-error'
// Insert before the start button
// Remove after 3 seconds with fade effect


// ============================================
// TODO: Create resetToStart() function
// ============================================
// 1. Clear questionsContainer
// 2. Reset form values
// 3. Show the form (remove 'hidden' class)
// 4. Set currentQuiz = null


// ============================================
// TODO: Create async startQuiz() function
// ============================================
// This is the main function, called when Start button is clicked
//
// Steps:
// 1. Validate the form
// 2. If not valid, show error and return
// 3. Get form values:
//    - playerName (use 'Player' if empty)
//    - category
//    - difficulty
//    - numberOfQuestions
// 4. Create new Quiz instance
// 5. Hide the form (add 'hidden' class)
// 6. Show loading spinner
// 7. Try to fetch questions:
//    - await currentQuiz.getQuestions()
//    - Hide loading
//    - Check if questions exist
//    - Create first Question and display it
// 8. Catch any errors:
//    - Hide loading
//    - Show error message


// ============================================
// TODO: Add Event Listeners
// ============================================
// 1. startQuizBtn click -> call startQuiz()
// 2. questionsNumber keydown -> if Enter, call startQuiz()

