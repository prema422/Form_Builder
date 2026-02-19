let formFields = JSON.parse(localStorage.getItem('formBuilderData')) || [];

const form = document.getElementById("dynamicForm");
const jsonOutput = document.getElementById("jsonOutput");

function renderForm(){
    form.innerHTML = "";
    formFields.forEach((field, index) => {
        const div = document.createElement("div");
        div.className = "field";

        const label = document.createElement("label");
        label.textContent = field.label;

        let input;
        if(field.type === "textarea"){
            input = document.createElement("textarea");
        } else {
            input = document.createElement("input");
            input.type = field.type;
        }

        div.appendChild(label);
        div.appendChild(input);

        form.appendChild(div);
    });

    jsonOutput.textContent = JSON.stringify(formFields, null, 2);
}

function addField(){
    const label = document.getElementById("labelInput").value.trim();
    const type = document.getElementById("typeSelect").value;

    if(label === "") return;

    formFields.push({label, type});
    document.getElementById("labelInput").value = "";

    saveForm();
    renderForm();
}

function saveForm(){
    localStorage.setItem("formBuilderData", JSON.stringify(formFields));
}

function clearForm(){
    formFields = [];
    saveForm();
    renderForm();
}

renderForm();
