const Validation = {

    validateLoginForm() {
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value.trim();
        let valid = true;

        if (!username) {
            document.getElementById('usernameError').style.display = 'block';
            valid = false;
        } else {
            document.getElementById('usernameError').style.display = 'none';
        }

        if (!password) {
            document.getElementById('passwordError').style.display = 'block';
            valid = false;
        } else {
            document.getElementById('passwordError').style.display = 'none';
        }
        
        return valid;
    },

    validateSurveyForm() {
        let valid = true;
        const form = document.getElementById('surveyForm');
        const requiredFields = form.querySelectorAll('[required]');
        
        requiredFields.forEach(field => {
            const errorElement = document.getElementById(`${field.name}Error`);
            
            if (!field.value) {
                errorElement.style.display = 'block';
                valid = false;
            } else {
                errorElement.style.display = 'none';
            }

            if (field.type === 'radio') {
                const radioGroup = document.querySelectorAll(`input[name="${field.name}"]`);
                const checked = Array.from(radioGroup).some(radio => radio.checked);
                
                if (!checked) {
                    document.getElementById(`${field.name}Error`).style.display = 'block';
                    valid = false;
                } else {
                    document.getElementById(`${field.name}Error`).style.display = 'none';
                }
            }
        });
        
        return valid;
    }
};