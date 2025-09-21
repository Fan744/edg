// Global Studies Academy App
class GlobalStudiesApp {
    constructor() {
        this.currentCourse = null;
        this.currentQuestion = 0;
        this.userAnswers = [];
        this.progress = this.loadProgress();
        this.initializeApp();
    }

    initializeApp() {
        this.updateProgressDisplay();
        this.setupNavigation();
    }

    setupNavigation() {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const section = e.target.getAttribute('href').substring(1);
                this.showSection(section);
            });
        });
    }

    showSection(sectionId) {
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
        });
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        
        document.getElementById(sectionId).classList.add('active');
        document.querySelector(`[href="#${sectionId}"]`).classList.add('active');
    }

    loadCourse(courseId) {
        this.currentCourse = courseId;
        this.currentQuestion = 0;
        this.userAnswers = [];
        
        const courseData = this.getCourseData(courseId);
        document.getElementById('lesson-title').textContent = courseData.title;
        
        this.showSection('lesson');
        this.displayQuestion();
    }

    getCourseData(courseId) {
        const courses = {
            geography: {
                title: "World Geography",
                questions: [
                    {
                        question: "What is the capital of Australia?",
                        options: ["Sydney", "Melbourne", "Canberra", "Perth"],
                        correct: 2,
                        explanation: "Canberra is the capital city of Australia, located in the Australian Capital Territory."
                    },
                    {
                        question: "Which is the longest river in the world?",
                        options: ["Amazon River", "Nile River", "Yangtze River", "Mississippi River"],
                        correct: 1,
                        explanation: "The Nile River in Africa is traditionally considered the longest river in the world at approximately 6,650 km."
                    },
                    {
                        question: "Mount Everest is located in which mountain range?",
                        options: ["Andes", "Rocky Mountains", "Alps", "Himalayas"],
                        correct: 3,
                        explanation: "Mount Everest is part of the Himalayan mountain range, on the border between Nepal and Tibet."
                    }
                ]
            },
            cultures: {
                title: "World Cultures",
                questions: [
                    {
                        question: "Which festival is known as the 'Festival of Lights'?",
                        options: ["Christmas", "Diwali", "Hanukkah", "Chinese New Year"],
                        correct: 1,
                        explanation: "Diwali, celebrated by Hindus, Sikhs, and Jains, is known as the Festival of Lights."
                    },
                    {
                        question: "What is the traditional greeting in Japan?",
                        options: ["Handshake", "Bow", "Hug", "Wave"],
                        correct: 1,
                        explanation: "Bowing is the traditional form of greeting in Japanese culture, showing respect and politeness."
                    },
                    {
                        question: "Which language has the most native speakers worldwide?",
                        options: ["English", "Spanish", "Mandarin Chinese", "Hindi"],
                        correct: 2,
                        explanation: "Mandarin Chinese has the most native speakers, with over 900 million people speaking it as their first language."
                    }
                ]
            },
            history: {
                title: "Global History",
                questions: [
                    {
                        question: "In which year did World War II end?",
                        options: ["1944", "1945", "1946", "1947"],
                        correct: 1,
                        explanation: "World War II ended in 1945 with the surrender of Japan in September."
                    },
                    {
                        question: "Which ancient wonder of the world was located in Alexandria?",
                        options: ["Colossus of Rhodes", "Lighthouse of Alexandria", "Hanging Gardens", "Temple of Artemis"],
                        correct: 1,
                        explanation: "The Lighthouse of Alexandria (Pharos of Alexandria) was one of the Seven Wonders of the Ancient World."
                    },
                    {
                        question: "The Renaissance period began in which country?",
                        options: ["France", "Germany", "Italy", "England"],
                        correct: 2,
                        explanation: "The Renaissance began in Italy during the 14th century, starting in cities like Florence and Venice."
                    }
                ]
            },
            economics: {
                title: "Global Economics",
                questions: [
                    {
                        question: "What does GDP stand for?",
                        options: ["Global Development Product", "Gross Domestic Product", "General Development Plan", "Global Distribution Process"],
                        correct: 1,
                        explanation: "GDP stands for Gross Domestic Product, which measures the total value of goods and services produced in a country."
                    },
                    {
                        question: "Which organization regulates international trade?",
                        options: ["UN", "WTO", "IMF", "World Bank"],
                        correct: 1,
                        explanation: "The World Trade Organization (WTO) is the international organization that regulates global trade."
                    },
                    {
                        question: "What is the currency of the European Union?",
                        options: ["Pound", "Dollar", "Euro", "Franc"],
                        correct: 2,
                        explanation: "The Euro is the official currency of the European Union, used by 19 of the 27 EU member countries."
                    }
                ]
            }
        };
        
        return courses[courseId] || courses.geography;
    }

    displayQuestion() {
        const courseData = this.getCourseData(this.currentCourse);
        const question = courseData.questions[this.currentQuestion];
        
        const lessonBody = document.getElementById('lesson-body');
        lessonBody.innerHTML = `
            <div class="question">
                <h3>Question ${this.currentQuestion + 1} of ${courseData.questions.length}</h3>
                <p style="font-size: 1.1rem; margin-bottom: 1.5rem;">${question.question}</p>
                <div class="options">
                    ${question.options.map((option, index) => `
                        <div class="option" onclick="app.selectAnswer(${index})" data-index="${index}">
                            ${option}
                        </div>
                    `).join('')}
                </div>
                <div id="explanation" style="margin-top: 1rem; padding: 1rem; background: #e6fffa; border-radius: 5px; display: none;">
                    <strong>Explanation:</strong> <span id="explanation-text"></span>
                </div>
            </div>
        `;
        
        this.updateNavigationButtons();
    }

    selectAnswer(answerIndex) {
        const courseData = this.getCourseData(this.currentCourse);
        const question = courseData.questions[this.currentQuestion];
        
        // Remove previous selections
        document.querySelectorAll('.option').forEach(option => {
            option.classList.remove('selected', 'correct', 'incorrect');
        });
        
        // Mark selected answer
        const selectedOption = document.querySelector(`[data-index="${answerIndex}"]`);
        selectedOption.classList.add('selected');
        
        // Show correct answer
        const correctOption = document.querySelector(`[data-index="${question.correct}"]`);
        correctOption.classList.add('correct');
        
        if (answerIndex !== question.correct) {
            selectedOption.classList.add('incorrect');
        }
        
        // Store answer
        this.userAnswers[this.currentQuestion] = answerIndex;
        
        // Show explanation
        document.getElementById('explanation').style.display = 'block';
        document.getElementById('explanation-text').textContent = question.explanation;
        
        // Update progress
        this.updateCourseProgress();
    }

    nextQuestion() {
        const courseData = this.getCourseData(this.currentCourse);
        
        if (this.currentQuestion < courseData.questions.length - 1) {
            this.currentQuestion++;
            this.displayQuestion();
        } else {
            this.completeCourse();
        }
    }

    previousQuestion() {
        if (this.currentQuestion > 0) {
            this.currentQuestion--;
            this.displayQuestion();
        }
    }

    updateNavigationButtons() {
        const courseData = this.getCourseData(this.currentCourse);
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');
        
        prevBtn.disabled = this.currentQuestion === 0;
        
        if (this.currentQuestion === courseData.questions.length - 1) {
            nextBtn.textContent = 'Complete Course';
        } else {
            nextBtn.textContent = 'Next';
        }
    }

    completeCourse() {
        const courseData = this.getCourseData(this.currentCourse);
        const correctAnswers = this.userAnswers.filter((answer, index) => 
            answer === courseData.questions[index].correct
        ).length;
        
        const score = Math.round((correctAnswers / courseData.questions.length) * 100);
        
        // Update progress
        this.progress.completedLessons++;
        this.progress.totalScore += score;
        this.progress.courses[this.currentCourse] = score;
        this.saveProgress();
        
        // Show completion message
        document.getElementById('lesson-body').innerHTML = `
            <div style="text-align: center; padding: 3rem;">
                <h2 style="color: #48bb78; margin-bottom: 1rem;">🎉 Course Completed!</h2>
                <p style="font-size: 1.2rem; margin-bottom: 1rem;">You scored ${score}% (${correctAnswers}/${courseData.questions.length})</p>
                <button class="cta-btn" onclick="app.showSection('courses')">Back to Courses</button>
            </div>
        `;
        
        this.updateProgressDisplay();
    }

    updateCourseProgress() {
        const courseData = this.getCourseData(this.currentCourse);
        const progress = ((this.currentQuestion + 1) / courseData.questions.length) * 100;
        
        // Update progress bar in course card
        const courseCards = document.querySelectorAll('.course-card');
        const courseIndex = ['geography', 'cultures', 'history', 'economics'].indexOf(this.currentCourse);
        if (courseCards[courseIndex]) {
            const progressBar = courseCards[courseIndex].querySelector('.progress');
            progressBar.style.width = progress + '%';
        }
    }

    updateProgressDisplay() {
        document.getElementById('total-lessons').textContent = this.progress.completedLessons;
        
        const avgScore = this.progress.completedLessons > 0 
            ? Math.round(this.progress.totalScore / this.progress.completedLessons)
            : 0;
        document.getElementById('total-score').textContent = avgScore + '%';
        
        document.getElementById('streak').textContent = this.progress.streak;
    }

    loadProgress() {
        const saved = localStorage.getItem('globalStudiesProgress');
        return saved ? JSON.parse(saved) : {
            completedLessons: 0,
            totalScore: 0,
            streak: 0,
            courses: {}
        };
    }

    saveProgress() {
        localStorage.setItem('globalStudiesProgress', JSON.stringify(this.progress));
    }
}

// Initialize app
const app = new GlobalStudiesApp();

// Global functions for HTML onclick events
function showSection(sectionId) {
    app.showSection(sectionId);
}

function loadCourse(courseId) {
    app.loadCourse(courseId);
}

function nextQuestion() {
    app.nextQuestion();
}

function previousQuestion() {
    app.previousQuestion();
}