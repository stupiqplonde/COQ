let quotes = []

function loadQuotes(){
    const saved = localStorage.getItem("quotes");
    if(saved){
        quotes = JSON.parse(saved);
    }
}

function addQuote(){
    const textInput = document.getElementById("quoteText");
    const authorInput = document.getElementById("quoteAuthor");

    const text = textInput.value.trim();
    const author = authorInput.value.trim();

    if(text && author){
        quotes.push({text, author});
        saveQuotes();
        renderQuotes();
        textInput.value = '';
        authorInput.value = '';
        showAllQuotes();  // обновляем счетчик после добавления
    }
    else{
        alert("Введите цитату и автора");
    }
}

function saveQuotes(){
    localStorage.setItem('quotes', JSON.stringify(quotes));
}

function renderQuotes(){
    const quoteList = document.getElementById("quote-list");
    if(!quoteList) return;
    quoteList.innerHTML = '';

    quotes.forEach((quote, index) => {
        const quoteCard = document.createElement('div');
        quoteCard.className = 'quote-card';
        quoteCard.innerHTML = `
            <div>${quote.text}</div>
            <div>— ${quote.author}</div>
            <button class="delete-btn" data-index="${index}">Удалить</button>        
        `;
        quoteList.appendChild(quoteCard);
    });

    // Добавляем обработчики для кнопок удаления
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const index = parseInt(btn.dataset.index);
            deleteQuote(index);
        });
    });
}

function deleteQuote(index) {
    if(confirm('Удалить цитату?')) {
        quotes.splice(index, 1);
        saveQuotes();
        renderQuotes();
        showAllQuotes();
    }
}

function showAllQuotes(){
    loadQuotes();  // сначала загружаем актуальные данные
    const container = document.getElementById("all-quotes");
    const all = `Всего ${quotes.length} цитат`;
    container.innerText = all;
}

// Инициализация
document.getElementById('addBtn').addEventListener('click', addQuote);
loadQuotes();
renderQuotes();
showAllQuotes();