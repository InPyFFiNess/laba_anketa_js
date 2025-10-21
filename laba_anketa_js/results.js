const Results = {

    processForm() {
        const form = document.getElementById('surveyForm');
        const formData = new FormData(form);
        const results = {};

        for (let [key, value] of formData.entries()) {
            if (key === 'q6') continue;
            results[key] = value;
        }
        
        const programmingLanguages = [];
        document.querySelectorAll('input[name="q6"]:checked').forEach(checkbox => {
            programmingLanguages.push(checkbox.value);
        });
        results['q6'] = programmingLanguages.length > 0 ? programmingLanguages.join(', ') : 'Ничего не выбрано';
        
        return results;
    },

    displayResults(results) {
        const container = document.getElementById('resultsContainer');
        container.innerHTML = '';
        
        const questions = [
            { id: 'q1', text: 'Ваше полное имя:' },
            { id: 'q2', text: 'Ваш возраст:' },
            { id: 'q3', text: 'Ваш пол:' },
            { id: 'q4', text: 'Ваш уровень образования:' },
            { id: 'q5', text: 'Ваша профессия:' },
            { id: 'q6', text: 'Какие языки программирования вы знаете?' },
            { id: 'q7', text: 'Как часто вы занимаетесь спортом?' },
            { id: 'q8', text: 'Оцените ваше здоровье по шкале от 1 до 10:' },
            { id: 'q9', text: 'Какие у вас хобби и увлечения?' },
            { id: 'q10', text: 'Что для вас важно в работе?' }
        ];
        
        questions.forEach(question => {
            const resultItem = document.createElement('div');
            resultItem.className = 'result-item';
            
            const questionElement = document.createElement('div');
            questionElement.className = 'result-question';
            questionElement.textContent = question.text;
            
            const answerElement = document.createElement('div');
            answerElement.className = 'result-answer';
            answerElement.textContent = results[question.id] || 'Не указано';
            
            resultItem.appendChild(questionElement);
            resultItem.appendChild(answerElement);
            container.appendChild(resultItem);
        });
    }
};