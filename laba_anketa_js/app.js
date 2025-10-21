const App = {

    init() {
        FormBuilder.createSurveyForm();
        this.bindEvents();
    },

    bindEvents() {

        document.getElementById('loginBtn').addEventListener('click', () => {
            if (Validation.validateLoginForm()) {
                this.showBlock('block2');
            }
        });
 
        document.getElementById('surveyForm').addEventListener('submit', (e) => {
            e.preventDefault();
            
            if (Validation.validateSurveyForm()) {
                const results = Results.processForm();
                Results.displayResults(results);
                this.showBlock('block3');
            }
        });
    },

    showBlock(blockId) {

        document.querySelectorAll('.block').forEach(block => {
            block.classList.remove('active');
        });

        document.getElementById(blockId).classList.add('active');
    }
};

document.addEventListener('DOMContentLoaded', () => {
    App.init();
});