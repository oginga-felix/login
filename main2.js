document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("applicationForm");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        let messages = [];
        let valid = true;

        // 1. TEXT / NUMBER / EMAIL / DATE INPUTS
        const textFields = [
            "firstname",
            "surname",
            "lastname",
            "email",
            "phonenumber",
            "dateofbirth",
            "address",
            "city",
            "country",
            "institution_name",
            "course_of_study",
            "reg_no",
            "year_of_graduation"
        ];

        textFields.forEach(name => {
            const field = form.elements[name];
            if (!field || field.value.trim() === "") {
                valid = false;
                messages.push(`${name.replaceAll("_", " ")} is required`);
            }
        });

        // 2. RADIO BUTTON GROUPS
        const radioGroups = ["sex", "maritalstatus"];
        radioGroups.forEach(name => {
            const radios = form.elements[name];
            let checked = false;

            for (let radio of radios) {
                if (radio.checked) {
                    checked = true;
                    break;
                }
            }

            if (!checked) {
                valid = false;
                messages.push(`${name} must be selected`);
            }
        });

        // 3. SELECT DROPDOWNS
        const selectFields = ["religion", "programming_skills"];
        selectFields.forEach(name => {
            const field = form.elements[name];
            if (!field || field.value === "") {
                valid = false;
                messages.push(`${name.replaceAll("_", " ")} must be selected`);
            }
        });

        // 4. TEXTAREA
        const textarea = form.elements["programming_skills_specify"];
        if (!textarea || textarea.value.trim() === "") {
            valid = false;
            messages.push("Programming skills description is required");
        }

        // 5. FILE UPLOADS
        const fileFields = [
            "document",
            "passport_photo",
            "cv",
            "cover_letter",
            "certificates"
        ];

        fileFields.forEach(name => {
            const field = form.elements[name];
            if (!field || field.files.length === 0) {
                valid = false;
                messages.push(`${name.replaceAll("_", " ")} must be uploaded`);
            }
        });

        // 6. FINAL FEEDBACK
        if (!valid) {
            alert(
                "❌ Please complete ALL required fields:\n\n" +
                messages.join("\n")
            );
            return;
        }

        // 7. SUCCESS FEEDBACK
        alert("✅ All fields are correctly filled!\nForm submitted successfully.");

        // Optional redirect
        setTimeout(() => {
            window.location.href = "https://www.codeva.live/";
        }, 2000);
    });
});
