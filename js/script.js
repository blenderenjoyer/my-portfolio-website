document.addEventListener('DOMContentLoaded', function() {
    console.log("Привет из JavaScript!"); 

    // 5.1.4
    // Объявление переменных
    let userName = "Иван"; // Строка
    const userAge = 30; // Число (константа)
    let isStudent = true; // Булево значение
    let hobbies = ["чтение", "программирование", "спорт"]; // Массив
    let userProfile = { // Объект
         name: userName, 
         age: userAge,    
         city: "Москва"
    };

    console.log("Имя пользователя:", userName);
    console.log("Возраст пользователя:", userAge);
    console.log("Студент:", isStudent);
    console.log("Хобби:", hobbies);
    console.log("Профиль пользователя:", userProfile);

    // Изменение переменной
    userName = "Алексей";
    console.log("Новое имя пользователя:", userName);

    // Попытка изменить константу (вызовет ошибку)
    // userAge = 31;

    // 5.1.5
    let a = 10;
    let b = 5;

    console.log("Сложение:", a + b); // 15
    console.log("Вычитание:", a - b); // 5
    console.log("Умножение:", a * b); // 50
    console.log("Деление:", a / b); // 2
    console.log("Остаток от деления:", a % b); // 0

    let greeting = "Привет, " + userName + "!";
    console.log(greeting);

    console.log("Равно ли a b?", a == b); // false
    console.log("Строго равно ли a b?", a === b); // false
    console.log("a больше b?", a > b); // true

    // 5.2.6
    let temperature = 25;

    if (temperature > 30) {
         console.log("Очень жарко!");
    } else if (temperature > 20) {    
         console.log("Тепло и комфортно.");
    } else {    console.log("Прохладно.");
    }

    // Тернарный оператор
    let message = (userAge >= 18) ? "Совершеннолетний" : "Несовершеннолетний";
    console.log(message);

    // 5.2.7
    let dayOfWeek = "среда";

    switch (dayOfWeek) {    
         case "понедельник":        
             console.log("Начало рабочей недели.");
             break;    
         case "среда":        
             console.log("Середина недели.");        
             break;    
         case "пятница":        
             console.log("Конец рабочей недели!");        
             break;    
         default:        
             console.log("Обычный день.");
    }

    // 5.2.8
    // Цикл for
    for (let i = 0; i < 5; i++) {    
         console.log("Итерация for: " + i);
    }

    // Цикл while
    let count = 0;
    while (count < 3) {
          console.log("Итерация while: " + count); 
          count++;
    }

    // Цикл for...of для массивов
    for (let hobby of hobbies) {  
          console.log("Мое хобби: " + hobby);
    }

    // Цикл for...in для объектов (для перебора ключей)
    for (let key in userProfile) {    
          console.log(key + ": " + userProfile[key]);
    }

    // 5.3.9
    // Получение элемента по ID
    const mainTitle = document.getElementById("main-title");
    console.log("Элемент заголовка:", mainTitle);

    // Получение элементов по классу (возвращает HTMLCollection)
    const sections = document.getElementsByClassName("section"); // Если у вас есть классы section
    console.log("Секции:", sections);

    // Получение элементов по тегу (возвращает HTMLCollection)
    const paragraphs = document.getElementsByTagName("p");
    console.log("Параграфы:", paragraphs);

    // Современные методы: querySelector и querySelectorAll
    const firstParagraph = document.querySelector("#intro-paragraph"); // По ID
    console.log("Первый параграф (querySelector):", firstParagraph);

    const allListItems = document.querySelectorAll("ul li"); // Все элементы списка внутри ul
    console.log("Все элементы списка:", allListItems);

    // 5.3.10
    // Изменение текстового содержимого
    //mainTitle.textContent = "Изучаем DOM с JavaScript!";
    // Изменение HTML-содержимого
    //firstParagraph.innerHTML = "Это <strong>обновленный</strong> параграф с <em>HTML</em>.";

    // Изменение атрибутов (например, src для изображения)
    ///const authorImage = document.querySelector("img");
   /// if (authorImage) {    
   ///       authorImage.src = "https://via.placeholder.com/400x300?text=Новое+изображение";
   ///       authorImage.alt = "Новое описание изображения";
   /// }

    // 5.3.11
    // Изменение стиля напрямую (не рекомендуется для больших объемов)
    ///if (mainTitle) {
    ///    mainTitle.style.color = "#e74c3c";
    ///    mainTitle.style.fontSize = "3rem";

        // Добавление/удаление классов (предпочтительный способ)
   ///     mainTitle.classList.add("highlight");
        // В styles.css добавьте:
        // .highlight { border: 2px solid blue; padding: 10px; }

        // Удаление класса
   ///     mainTitle.classList.remove("highlight");

        // Переключение класса
        // mainTitle.classList.toggle("active");
    ///}

    // 5.3.12
    // Создание нового элемента
    ///const newParagraph = document.createElement("p");
   /// newParagraph.textContent = "Этот параграф был создан JavaScript.";
   /// newParagraph.style.color = "green";

    // Добавление элемента в DOM (например, в main)
    /// const mainSection = document.querySelector("main section");
    ///if (mainSection) {    
    ///      mainSection.appendChild(newParagraph);
    ///}

    // Удаление элемента
    ///if (mainSection) {
    ///    mainSection.removeChild(newParagraph);
    ///}

    // 5.4.14
    const myButton = document.getElementById("my-button");
    // Способ 1: Использование addEventListener (предпочтительный)
    if (myButton && mainTitle) {
        myButton.addEventListener("click", function() {
              alert("Кнопка была нажата!");    
              mainTitle.style.color = "purple";
        });
    }

    // Способ 2: Через свойство (не рекомендуется, так как можно назначить только один обработчик)
    // myButton.onclick = function() {
    //     console.log("Кнопка нажата через onclick!");
    // };

    // 5.4.15
    //Обработка события ввода: 
    const myInput = document.getElementById("my-input");
    const inputDisplay = document.getElementById("input-display");

    if (myInput && inputDisplay) {
        myInput.addEventListener("input", function() {    
             inputDisplay.textContent = "Вы ввели: " + myInput.value;
        });
    }

    // 5.4.16
    const contactForm = document.getElementById("contact-form");

    if (contactForm) {
        contactForm.addEventListener("submit", function(event) {
              event.preventDefault(); // Отменяем стандартное поведение отправки формы (перезагрузку страницы)    
              alert("Форма отправлена! (На самом деле нет, это только демонстрация)");    
              
              // Получение данных формы    
              const firstName = document.getElementById("firstName").value;    
              const email = document.getElementById("email").value;    
              const message = document.getElementById("bio").value;    
              
              console.log("Имя:", firstName);    
              console.log("Email:", email);   
              console.log("Сообщение:", message);   
             
              // Здесь можно было бы отправить данные на сервер (AJAX)
        });
    }
});