// قاعدة بيانات الأسئلة
const questions = [
    {
        id: 1,
        question: "ما هي لغة HTML؟",
        answers: [
            "HyperText Markup Language",
            "High Tech Modern Language",
            "Hyper Transfer Markup Language",
            "Home Tool Markup Language"
        ],
        correctAnswer: 0,
        category: "Web Development"
    },
    {
        id: 2,
        question: "أي Hook يستخدم لإدارة الحالة في React؟",
        answers: [
            "useState",
            "useEffect",
            "useContext",
            "useReducer"
        ],
        correctAnswer: 0,
        category: "React"
    },
    {
        id: 3,
        question: "ما هي عاصمة فرنسا؟",
        answers: [
            "لندن",
            "برلين",
            "باريس",
            "روما"
        ],
        correctAnswer: 2,
        category: "General Knowledge"
    },
    {
        id: 4,
        question: "كم عدد القارات في العالم؟",
        answers: ["5", "6", "7", "8"],
        correctAnswer: 2,
        category: "Geography"
    },
    {
        id: 5,
        question: "في أي سنة تم إنشاء لغة JavaScript؟",
        answers: ["1990", "1995", "2000", "2005"],
        correctAnswer: 1,
        category: "Programming"
    }
];

// متغيرات عالمية لتتبع حالة الاختبار
let currentQuestionIndex = 0;
let userAnswers = Array(questions.length).fill(null);
let score = 0;
let timer;
let timeLeft = 20;
let totalTime = 0;
let quizStarted = false;

// دالة لبدء الاختبار
function startQuiz() {
    document.getElementById('startScreen').style.display = 'none';
    document.getElementById('quizScreen').style.display = 'block';
    
    currentQuestionIndex = 0;
    userAnswers = Array(questions.length).fill(null);
    score = 0;
    quizStarted = true;
    
    updateScore();
    loadQuestion();
    startTimer();
}

// دالة تحميل السؤال الحالي
function loadQuestion() {
    const question = questions[currentQuestionIndex];
    
    // تحديث نص السؤال
    document.getElementById('questionText').textContent = question.question;
    
    // تحديث رقم السؤال
    document.getElementById('currentQuestion').textContent = 
        `${currentQuestionIndex + 1}/${questions.length}`;
    
    // تحديث شريط التقدم
    const progressPercentage = ((currentQuestionIndex + 1) / questions.length) * 100;
    document.getElementById('progressBar').style.width = `${progressPercentage}%`;
    
    // إنشاء الإجابات
    const answersContainer = document.getElementById('answersContainer');
    answersContainer.innerHTML = '';
    
    question.answers.forEach((answer, index) => {
        const answerElement = document.createElement('div');
        answerElement.className = 'answer';
        if (userAnswers[currentQuestionIndex] === index) {
            answerElement.classList.add('selected');
        }
        
        answerElement.innerHTML = `
            <span class="answer-text">${answer}</span>
            <span class="answer-number">${String.fromCharCode(65 + index)}</span>
        `;
        
        answerElement.addEventListener('click', () => selectAnswer(index));
        answersContainer.appendChild(answerElement);
    });
    
    // تحديث حالة الأزرار
    updateNavigationButtons();
    document.getElementById('submitBtn').disabled = userAnswers[currentQuestionIndex] === null;
}

// دالة اختيار الإجابة
function selectAnswer(answerIndex) {
    userAnswers[currentQuestionIndex] = answerIndex;
    loadQuestion(); // إعادة تحميل لعرض التحديد
}

// دالة بدء المؤقت
function startTimer() {
    clearInterval(timer);
    timeLeft = 20;
    updateTimerDisplay();
    
    timer = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        
        if (timeLeft <= 0) {
            clearInterval(timer);
            if (userAnswers[currentQuestionIndex] === null) {
                userAnswers[currentQuestionIndex] = -1; // إجابة فارغة
            }
            if (currentQuestionIndex < questions.length - 1) {
                nextQuestion();
            } else {
                submitQuiz();
            }
        }
    }, 1000);
}

// دالة تحديث عرض المؤقت
function updateTimerDisplay() {
    document.getElementById('timer').textContent = `${timeLeft}s`;
    
    // تغيير اللون حسب الوقت المتبقي
    const timerElement = document.getElementById('timer');
    if (timeLeft <= 5) {
        timerElement.style.color = '#ff4757';
    } else if (timeLeft <= 10) {
        timerElement.style.color = '#ffa502';
    } else {
        timerElement.style.color = '#2ed573';
    }
}

// دالة تحديث الأزرار
function updateNavigationButtons() {
    document.getElementById('prevBtn').disabled = currentQuestionIndex === 0;
    document.getElementById('nextBtn').disabled = currentQuestionIndex === questions.length - 1;
}

// دالة السؤال التالي
function nextQuestion() {
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        loadQuestion();
        startTimer();
    }
}

// دالة السؤال السابق
function prevQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuestion();
        startTimer();
    }
}

// دالة تأكيد الإجابة
function submitAnswer() {
    clearInterval(timer);
    
    const question = questions[currentQuestionIndex];
    const selectedAnswer = userAnswers[currentQuestionIndex];
    
    // تلوين الإجابات
    const answers = document.querySelectorAll('.answer');
    answers.forEach((answer, index) => {
        if (index === question.correctAnswer) {
            answer.classList.add('correct');
        } else if (index === selectedAnswer && index !== question.correctAnswer) {
            answer.classList.add('incorrect');
        }
        answer.style.cursor = 'default';
        answer.onclick = null;
    });
    
    document.getElementById('submitBtn').disabled = true;
    
    // الانتقال التلقائي بعد 2 ثانية
    setTimeout(() => {
        if (currentQuestionIndex < questions.length - 1) {
            nextQuestion();
        } else {
            submitQuiz();
        }
    }, 2000);
}

// دالة إرسال الاختبار
function submitQuiz() {
    clearInterval(timer);
    quizStarted = false;
    
    // حساب النتيجة
    score = 0;
    questions.forEach((question, index) => {
        if (userAnswers[index] === question.correctAnswer) {
            score++;
        }
    });
    
    // الانتقال لشاشة النتائج
    document.getElementById('quizScreen').style.display = 'none';
    document.getElementById('resultScreen').style.display = 'block';
    
    // عرض النتائج
    const percentage = Math.round((score / questions.length) * 100);
    document.getElementById('finalScore').textContent = `${percentage}%`;
    document.getElementById('correctAnswers').textContent = `${score}/${questions.length}`;
    document.getElementById('timeTaken').textContent = `${totalTime} ثانية`;
    
    // تحديد التقييم
    let rating;
    if (percentage >= 90) rating = "ممتاز ";
    else if (percentage >= 70) rating = "جيد جدا ";
    else if (percentage >= 50) rating = "مقبول ";
    else rating = "تحتاج للمزيد";
    
    document.getElementById('rating').textContent = rating;
    
    // تلوين دائرة النتيجة حسب النسبة
    const circle = document.querySelector('.circle');
    let gradient;
    if (percentage >= 90) gradient = "conic-gradient(#2ed573 0%, #7bed9f 100%)";
    else if (percentage >= 70) gradient = "conic-gradient(#1e90ff 0%, #70a1ff 100%)";
    else if (percentage >= 50) gradient = "conic-gradient(#ffa502 0%, #ffbe76 100%)";
    else gradient = "conic-gradient(#ff4757 0%, #ff6b81 100%)";
    
    circle.style.background = gradient;
}

// دالة تحديث النقاط
function updateScore() {
    document.getElementById('score').textContent = score;
}

// دالة إعادة الاختبار
function restartQuiz() {
    document.getElementById('resultScreen').style.display = 'none';
    document.getElementById('startScreen').style.display = 'block';
    
    currentQuestionIndex = 0;
    userAnswers = Array(questions.length).fill(null);
    score = 0;
    totalTime = 0;
}

// دالة مشاركة النتيجة
function shareResult() {
    const scoreText = `🎯 حصلت على ${Math.round((score / questions.length) * 100)}% في اختبار البرمجة!`;
    
    if (navigator.share) {
        navigator.share({
            title: 'نتيجة اختبار البرمجة',
            text: scoreText,
            url: window.location.href
        });
    } else {
        // نسخ النتيجة للحافظة
        navigator.clipboard.writeText(scoreText + '\n' + window.location.href);
        alert('تم نسخ النتيجة! يمكنك مشاركتها الآن.');
    }
}

// تهيئة الأحداث عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    // زر البداية
    document.getElementById('startBtn').addEventListener('click', startQuiz);
    
    // أزرار التنقل
    document.getElementById('nextBtn').addEventListener('click', nextQuestion);
    document.getElementById('prevBtn').addEventListener('click', prevQuestion);
    
    // زر التأكيد
    document.getElementById('submitBtn').addEventListener('click', submitAnswer);
    
    // أزرار النتائج
    document.getElementById('restartBtn').addEventListener('click', restartQuiz);
    document.getElementById('shareBtn').addEventListener('click', shareResult);
    
    // اختصار لوحة المفاتيح
    document.addEventListener('keydown', (e) => {
        if (!quizStarted) return;
        
        switch(e.key) {
            case 'ArrowRight':
            case 'd':
                if (currentQuestionIndex < questions.length - 1) nextQuestion();
                break;
            case 'ArrowLeft':
            case 'a':
                if (currentQuestionIndex > 0) prevQuestion();
                break;
            case 'Enter':
                if (userAnswers[currentQuestionIndex] !== null) {
                    submitAnswer();
                }
                break;
            case '1':
            case '2':
            case '3':
            case '4':
                const index = parseInt(e.key) - 1;
                if (index < questions[currentQuestionIndex].answers.length) {
                    selectAnswer(index);
                }
                break;
        }
    });
});