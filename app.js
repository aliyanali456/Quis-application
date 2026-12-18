
var quizQuestions = [
    {
        id: 1,
        question: "HTML stands for?",
        options: [
            "Hyper Text Markup Language",
            "Hyper Text Programming Language",
            "Hyper Text Styling Language",
            "Hyper Text Scripting Language"
        ],
        answer: "Hyper Text Markup Language"
    },
    {
        id: 2,
        question: "Which HTML tag is used to create a hyperlink?",
        options: ["a", "link", "href", "hyperlink"],
        answer: "a"
    },
    {
        id: 3,
        question: "Which CSS property is used to change the text color?",
        options: ["font-color", "text-color", "color", "background-color"],
        answer: "color"
    },
    {
        id: 4,
        question: "Which CSS property controls the size of text?",
        options: ["text-style", "font-size", "text-size", "font-style"],
        answer: "font-size"
    },
    {
        id: 5,
        question: "Inside which HTML element do we put JavaScript?",
        options: ["javascript", "js", "script", "code"],
        answer: "script"
    },
    {
        id: 6,
        question: "Which symbol is used for single-line comments in JavaScript?",
        options: ["//", "/* */", "#"],
        answer: "//"
    },
    {
        id: 7,
        question: "Which JavaScript keyword is used to declare a variable?",
        options: ["var", "int", "string", "declare"],
        answer: "var"
    },
    {
        id: 8,
        question: "Which CSS property is used to make a website responsive?",
        options: ["flex", "media-query", "@media", "responsive"],
        answer: "@media"
    },
    {
        id: 9,
        question: "Which method is used to select an element by its ID in JavaScript?",
        options: [
            "getElementByClass()",
            "getElementById()",
            "querySelectorAll()",
            "selectById()"
        ],
        answer: "getElementById()"
    },
    {
        id: 10,
        question: "Which HTML attribute is used to define inline styles?",
        options: ["class", "styles", "style", "font"],
        answer: "style"
    },
    {
        id: 11,
        question: "Which HTML tag is used to create an unordered list?",
        options: ["ul", "ol", "li", "list"],
        answer: "ul"
    },
    {
        id: 12,
        question: "Which HTML tag is used to insert an image?",
        options: ["picture", "image", "img", "src"],
        answer: "img"
    },
    {
        id: 13,
        question: "Which attribute is used to provide an image URL?",
        options: ["href", "src", "link", "url"],
        answer: "src"
    },
    {
        id: 14,
        question: "Which HTML tag is used to create a table row?",
        options: ["td", "th", "tr", "table-row"],
        answer: "tr"
    },
    {
        id: 15,
        question: "Which input type is used to create a checkbox?",
        options: ["text", "checkbox", "radio", "button"],
        answer: "checkbox"
    },
    {
        id: 16,
        question: "Which HTML tag is used to create an ordered list?",
        options: ["ul", "li", "ol", "dl"],
        answer: "ol"
    },
    {
        id: 17,
        question: "Which HTML tag is used to create a horizontal line?",
        options: ["br", "hr", "line", "horizontal"],
        answer: "hr"
    },
    {
        id: 18,
        question: "Which HTML tag is used to define a footer?",
        options: ["bottom", "footer", "end", "section"],
        answer: "footer"
    },
    {
        id: 19,
        question: "Which attribute is used to give an element a unique identifier?",
        options: ["class", "name", "id", "type"],
        answer: "id"
    },
    {
        id: 20,
        question: "Which HTML tag is used to create a button?",
        options: ["click", "btn", "button", "input"],
        answer: "button"
    },
    {
        id: 21,
        question: "Which HTML tag is used to add audio?",
        options: ["sound", "music", "audio", "media"],
        answer: "audio"
    },
    {
        id: 22,
        question: "Which attribute is used to open a link in a new tab?",
        options: ["target", "href", "rel", "open"],
        answer: "target"
    },
    {
        id: 23,
        question: "Which HTML tag is used to define a navigation area?",
        options: ["menu", "nav", "navigate", "header"],
        answer: "nav"
    },
    {
        id: 24,
        question: "Which HTML tag is used to define emphasized text?",
        options: ["strong", "em", "mark", "bold"],
        answer: "em"
    },
    {
        id: 25,
        question: "Which attribute makes an input field compulsory?",
        options: ["placeholder", "required", "disabled", "readonly"],
        answer: "required"
    },
    {
        id: 26,
        question: "Which HTML tag is used to create a dropdown menu?",
        options: ["option", "select", "dropdown", "menu"],
        answer: "select"
    },
    {
        id: 27,
        question: "Which HTML tag is used to define a table data cell?",
        options: ["tr", "th", "td", "table"],
        answer: "td"
    },
    {
        id: 28,
        question: "Which attribute specifies alternative text for an image?",
        options: ["title", "alt", "src", "name"],
        answer: "alt"
    },
    {
        id: 29,
        question: "Which HTML tag is used to define a form?",
        options: ["input", "fieldset", "form", "label"],
        answer: "form"
    },
    {
        id: 30,
        question: "Which HTML tag is used to define a description list?",
        options: ["ul", "ol", "dl", "li"],
        answer: "dl"
    },
    {
        id: 31,
        question: "Which CSS property adds space inside an element?",
        options: ["margin", "padding", "border", "spacing"],
        answer: "padding"
    },
    {
        id: 32,
        question: "Which CSS property makes text bold?",
        options: ["font-style", "font-weight", "text-bold", "font-size"],
        answer: "font-weight"
    },
    {
        id: 33,
        question: "Which CSS selector is used to select an element by its class?",
        options: ["#", ".", "*", "&"],
        answer: "."
    },
    {
        id: 34,
        question: "Which JavaScript method converts a string into a number?",
        options: ["String()", "Number()", "Boolean()", "Array()"],
        answer: "Number()"
    },
    {
        id: 35,
        question: "Which JavaScript method removes the last element from an array?",
        options: ["shift()", "push()", "pop()", "unshift()"],
        answer: "pop()"
    },
    {
        id: 36,
        question: "Which JavaScript operator checks both value and data type?",
        options: ["=", "==", "===", "!="],
        answer: "==="
    },
    {
        id: 37,
        question: "Which JavaScript method converts a string to lowercase?",
        options: ["toUpperCase()", "toLowerCase()", "lower()", "convertLower()"],
        answer: "toLowerCase()"
    },
    {
        id: 38,
        question: "Which JavaScript loop executes at least once?",
        options: ["for", "while", "do...while", "for...in"],
        answer: "do...while"
    },
    {
        id: 39,
        question: "Which DOM property changes the text inside an element?",
        options: ["innerHTML", "className", "style", "id"],
        answer: "innerHTML"
    },
    {
        id: 40,
        question: "Which JavaScript method adds a new element to the end of an array?",
        options: ["pop()", "shift()", "push()", "slice()"],
        answer: "push()"
    },
    {
        id: 41,
        question: "Which CSS property is used to set the background color?",
        options: ["color", "background-color", "bg-color", "background"],
        answer: "background-color"
    },
    {
        id: 42,
        question: "Which CSS property controls the space outside an element?",
        options: ["padding", "margin", "border", "gap"],
        answer: "margin"
    },
    {
        id: 43,
        question: "Which CSS property is used to round the corners of an element?",
        options: ["border-style", "border-radius", "border-width", "corner"],
        answer: "border-radius"
    },
    {
        id: 44,
        question: "Which CSS property controls the transparency of an element?",
        options: ["visibility", "display", "opacity", "transparent"],
        answer: "opacity"
    },
    {
        id: 45,
        question: "Which CSS property changes the font family?",
        options: ["font-family", "font-style", "font-weight", "text-family"],
        answer: "font-family"
    },
    {
        id: 46,
        question: "Which CSS property is used to align text?",
        options: ["text-align", "align-items", "justify-content", "text-position"],
        answer: "text-align"
    },
    {
        id: 47,
        question: "Which CSS value hides an element but keeps its space?",
        options: ["display: none", "visibility: hidden", "opacity: 1", "position: hidden"],
        answer: "visibility: hidden"
    },
    {
        id: 48,
        question: "Which CSS property changes the mouse cursor?",
        options: ["mouse", "pointer", "cursor", "hover"],
        answer: "cursor"
    },
    {
        id: 49,
        question: "Which CSS property adds a shadow around an element?",
        options: ["text-shadow", "box-shadow", "element-shadow", "border-shadow"],
        answer: "box-shadow"
    },
    {
        id: 50,
        question: "Which CSS property controls the stacking order of positioned elements?",
        options: ["position", "display", "z-index", "order"],
        answer: "z-index"
    },
    {
        id: 51,
        question: "Which CSS property is used to create space between flex items?",
        options: ["padding", "gap", "margin", "spacing"],
        answer: "gap"
    },
    {
        id: 52,
        question: "Which CSS property defines how an element is positioned?",
        options: ["position", "float", "display", "align"],
        answer: "position"
    },
    {
        id: 53,
        question: "Which CSS value makes an element a flex container?",
        options: ["display: block", "display: grid", "display: flex", "display: inline"],
        answer: "display: flex"
    },
    {
        id: 54,
        question: "Which CSS property is used to control the width of an element?",
        options: ["height", "width", "size", "max-height"],
        answer: "width"
    },
    {
        id: 55,
        question: "Which CSS pseudo-class applies styles when the mouse moves over an element?",
        options: [":active", ":focus", ":hover", ":visited"],
        answer: ":hover"
    },
    {
        id: 56,
        question: "Which CSS property controls the space between lines of text?",
        options: ["letter-spacing", "word-spacing", "line-height", "text-indent"],
        answer: "line-height"
    },
    {
        id: 57,
        question: "Which CSS property is used to change the order of flex items?",
        options: ["flex-wrap", "order", "flex-direction", "align-self"],
        answer: "order"
    },
    {
        id: 58,
        question: "Which CSS property controls whether content overflows an element?",
        options: ["overflow", "display", "visibility", "position"],
        answer: "overflow"
    },
    {
        id: 59,
        question: "Which CSS unit is relative to the root element's font size?",
        options: ["px", "em", "rem", "vh"],
        answer: "rem"
    },
    {
        id: 60,
        question: "Which CSS property is used to animate changes smoothly?",
        options: ["transform", "transition", "animation-name", "duration"],
        answer: "transition"
    }

];

var questionUi = document.getElementById("questionUi");
var optionUi = document.getElementById("optionUi");
var callpara = document.getElementById("callpara");
var btnShow = document.getElementById("btnShow");
var reportCard = document.getElementById("reportCard");
var container = document.getElementById("container");

var indexNum = 0;
var correctScore = 0;
var wrongScore = 0;

function createUi() {

    var objQuestion = quizQuestions[indexNum].question;

    questionUi.innerHTML = objQuestion;

    var objArr = quizQuestions[indexNum].options;

    optionUi.innerHTML = "";

    for (var i = 0; i < objArr.length; i++) {

        var createLi = `<li onclick="liValue(this)">${objArr[i]}</li>`;

        optionUi.innerHTML += createLi;

    }

    callpara.innerHTML = `${indexNum + 1}/${quizQuestions.length}`;

}

createUi();

function btnEle() {

    indexNum++;

    if (indexNum < quizQuestions.length) {

        createUi();

        btnShow.disabled = true;

    } else {

        container.style.display = "none";

        console.log("Sawal Khatam");

        var reportUi = `<div class="cardparent">
        <h1 class="h2Ele">Total Question : ${quizQuestions.length}</h1>
        <h2 class="h2Ele">Correct Answer : ${correctScore}</h2>
        <h2 class="h2Ele">Wrong Answer : ${wrongScore}</h2>
        <h2 class="h2Ele">Percentage : ${Math.round((correctScore / quizQuestions.length) * 100)}%</h2>
        <button class="restart-btn" onclick="location.reload()">Restart Quiz</button>`;

        container.innerHTML = reportUi;

        container.style.display = "block";

    }

}

function liValue(liEle) {

    console.log(liEle);

    var correctAns = quizQuestions[indexNum].answer;

    var userAns = liEle.innerHTML;

    if (userAns === correctAns) {

        console.log("Correct Ans :", correctAns);

        liEle.style.backgroundColor = "green";

        correctScore++;

    } else {

        console.log("Wrong Ans :", userAns);

        liEle.style.backgroundColor = "red";

        wrongScore++;

    }

    btnShow.disabled = false;

    var getLi = optionUi.children;

    for (var i = 0; i < getLi.length; i++) {

        getLi[i].style.pointerEvents = "none";

    }

}
