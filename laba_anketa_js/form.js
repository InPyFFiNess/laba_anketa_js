const FormBuilder = {
    createSurveyForm() {
        const form = document.getElementById('surveyForm');
        
        this.createTextInput(form, 'q1', '1. Ваше полное имя:', true);
        
        this.createNumberInput(form, 'q2', '2. Ваш возраст:', 1, 120, true);
        
        this.createRadioGroup(form, 'q3', '3. Ваш пол:', [
            { value: 'Мужской', label: 'Мужской' },
            { value: 'Женский', label: 'Женский' }
        ], true);
        
        this.createSelect(form, 'q4', '4. Ваш уровень образования:', [
            { value: '', label: 'Выберите вариант', disabled: true },
            { value: 'Среднее', label: 'Среднее' },
            { value: 'Среднее специальное', label: 'Среднее специальное' },
            { value: 'Неоконченное высшее', label: 'Неоконченное высшее' },
            { value: 'Высшее', label: 'Высшее' },
            { value: 'Ученая степень', label: 'Ученая степень' }
        ], true);

        this.createTextInput(form, 'q5', '5. Ваша профессия:', true);

        this.createCheckboxGroup(form, 'q6', '6. Какие языки программирования вы знаете?', [
            { value: 'JavaScript', label: 'JavaScript' },
            { value: 'Python', label: 'Python' },
            { value: 'Java', label: 'Java' },
            { value: 'C++', label: 'C++' },
            { value: 'Другой', label: 'Другой' }
        ]);

        this.createSelect(form, 'q7', '7. Как часто вы занимаетесь спортом?', [
            { value: '', label: 'Выберите вариант', disabled: true },
            { value: 'Ежедневно', label: 'Ежедневно' },
            { value: 'Несколько раз в неделю', label: 'Несколько раз в неделю' },
            { value: 'Раз в неделю', label: 'Раз в неделю' },
            { value: 'Редко', label: 'Редко' },
            { value: 'Никогда', label: 'Никогда' }
        ], true);

        this.createRangeInput(form, 'q8', '8. Оцените ваше здоровье по шкале от 1 до 10:', 1, 10, 5, true);

        this.createTextarea(form, 'q9', '9. Какие у вас хобби и увлечения?', 3, true);

        this.createTextarea(form, 'q10', '10. Что для вас важно в работе?', 3, true);

        this.createSubmitButton(form);
    },

    createTextInput(container, name, label, required = false) {
        const formGroup = document.createElement('div');
        formGroup.className = 'form-group';
        
        const labelEl = document.createElement('label');
        labelEl.textContent = label;
        labelEl.htmlFor = name;
        
        const input = document.createElement('input');
        input.type = 'text';
        input.id = name;
        input.name = name;
        if (required) input.required = true;
        
        const error = document.createElement('div');
        error.className = 'error';
        error.id = `${name}Error`;
        error.textContent = 'Пожалуйста, заполните это поле';
        
        formGroup.appendChild(labelEl);
        formGroup.appendChild(input);
        formGroup.appendChild(error);
        container.appendChild(formGroup);
    },

    createNumberInput(container, name, label, min, max, required = false) {
        const formGroup = document.createElement('div');
        formGroup.className = 'form-group';
        
        const labelEl = document.createElement('label');
        labelEl.textContent = label;
        labelEl.htmlFor = name;
        
        const input = document.createElement('input');
        input.type = 'number';
        input.id = name;
        input.name = name;
        input.min = min;
        input.max = max;
        if (required) input.required = true;
        
        const error = document.createElement('div');
        error.className = 'error';
        error.id = `${name}Error`;
        error.textContent = 'Пожалуйста, введите корректное число';
        
        formGroup.appendChild(labelEl);
        formGroup.appendChild(input);
        formGroup.appendChild(error);
        container.appendChild(formGroup);
    },

    createRadioGroup(container, name, label, options, required = false) {
        const formGroup = document.createElement('div');
        formGroup.className = 'form-group';
        
        const labelEl = document.createElement('label');
        labelEl.textContent = label;
        
        const radioGroup = document.createElement('div');
        radioGroup.className = 'radio-group';
        
        options.forEach(option => {
            const radioOption = document.createElement('div');
            radioOption.className = 'radio-option';
            
            const input = document.createElement('input');
            input.type = 'radio';
            input.id = `${name}_${option.value}`;
            input.name = name;
            input.value = option.value;
            if (required) input.required = true;
            
            const optionLabel = document.createElement('label');
            optionLabel.textContent = option.label;
            optionLabel.htmlFor = `${name}_${option.value}`;
            
            radioOption.appendChild(input);
            radioOption.appendChild(optionLabel);
            radioGroup.appendChild(radioOption);
        });
        
        const error = document.createElement('div');
        error.className = 'error';
        error.id = `${name}Error`;
        error.textContent = 'Пожалуйста, выберите один из вариантов';
        
        formGroup.appendChild(labelEl);
        formGroup.appendChild(radioGroup);
        formGroup.appendChild(error);
        container.appendChild(formGroup);
    },

    createSelect(container, name, label, options, required = false) {
        const formGroup = document.createElement('div');
        formGroup.className = 'form-group';
        
        const labelEl = document.createElement('label');
        labelEl.textContent = label;
        labelEl.htmlFor = name;
        
        const select = document.createElement('select');
        select.id = name;
        select.name = name;
        if (required) select.required = true;
        
        options.forEach(option => {
            const optionEl = document.createElement('option');
            optionEl.value = option.value;
            optionEl.textContent = option.label;
            if (option.disabled) optionEl.disabled = true;
            if (option.selected) optionEl.selected = true;
            select.appendChild(optionEl);
        });
        
        const error = document.createElement('div');
        error.className = 'error';
        error.id = `${name}Error`;
        error.textContent = 'Пожалуйста, выберите вариант из списка';
        
        formGroup.appendChild(labelEl);
        formGroup.appendChild(select);
        formGroup.appendChild(error);
        container.appendChild(formGroup);
    },

    createCheckboxGroup(container, name, label, options) {
        const formGroup = document.createElement('div');
        formGroup.className = 'form-group';
        
        const labelEl = document.createElement('label');
        labelEl.textContent = label;
        
        const checkboxGroup = document.createElement('div');
        checkboxGroup.className = 'checkbox-group';
        
        options.forEach(option => {
            const checkboxOption = document.createElement('div');
            checkboxOption.className = 'checkbox-option';
            
            const input = document.createElement('input');
            input.type = 'checkbox';
            input.id = `${name}_${option.value}`;
            input.name = name;
            input.value = option.value;
            
            const optionLabel = document.createElement('label');
            optionLabel.textContent = option.label;
            optionLabel.htmlFor = `${name}_${option.value}`;
            
            checkboxOption.appendChild(input);
            checkboxOption.appendChild(optionLabel);
            checkboxGroup.appendChild(checkboxOption);
        });
        
        formGroup.appendChild(labelEl);
        formGroup.appendChild(checkboxGroup);
        container.appendChild(formGroup);
    },

    createRangeInput(container, name, label, min, max, value, required = false) {
        const formGroup = document.createElement('div');
        formGroup.className = 'form-group';
        
        const labelEl = document.createElement('label');
        labelEl.textContent = label;
        labelEl.htmlFor = name;
        
        const input = document.createElement('input');
        input.type = 'range';
        input.id = name;
        input.name = name;
        input.min = min;
        input.max = max;
        input.value = value;
        if (required) input.required = true;
        
        const valueDisplay = document.createElement('div');
        valueDisplay.id = `${name}Value`;
        valueDisplay.textContent = value;
        
        const error = document.createElement('div');
        error.className = 'error';
        error.id = `${name}Error`;
        error.textContent = 'Пожалуйста, выберите значение';
        
        formGroup.appendChild(labelEl);
        formGroup.appendChild(input);
        formGroup.appendChild(valueDisplay);
        formGroup.appendChild(error);
        container.appendChild(formGroup);

        input.addEventListener('input', function() {
            valueDisplay.textContent = this.value;
        });
    },
    
    createTextarea(container, name, label, rows, required = false) {
        const formGroup = document.createElement('div');
        formGroup.className = 'form-group';
        
        const labelEl = document.createElement('label');
        labelEl.textContent = label;
        labelEl.htmlFor = name;
        
        const textarea = document.createElement('textarea');
        textarea.id = name;
        textarea.name = name;
        textarea.rows = rows;
        if (required) textarea.required = true;
        
        const error = document.createElement('div');
        error.className = 'error';
        error.id = `${name}Error`;
        error.textContent = 'Пожалуйста, заполните это поле';
        
        formGroup.appendChild(labelEl);
        formGroup.appendChild(textarea);
        formGroup.appendChild(error);
        container.appendChild(formGroup);
    },
    
    createSubmitButton(container) {
        const button = document.createElement('button');
        button.type = 'submit';
        button.textContent = 'Отправить анкету';
        container.appendChild(button);
    }
};