function saveAndDisplaySystemInfo() {
    const systemInfo = navigator.userAgent;
    
    localStorage.setItem('userSystemInfo', systemInfo);
    
    const savedInfo = localStorage.getItem('userSystemInfo');
    document.getElementById('footer-system-info').innerText = `Ваша система: ${savedInfo}`;
}

function fetchComments() {
    const variantNumber = 1; 
    const apiUrl = `https://jsonplaceholder.typicode.com/posts/${variantNumber}/comments`;

    fetch(apiUrl)
        .then(response => response.json())
        .then(comments => {
            const commentsContainer = document.getElementById('comments-section');
            commentsContainer.innerHTML = ''; 

            comments.forEach(comment => {
                const commentDiv = document.createElement('div');
                commentDiv.className = 'comment-box';
                commentDiv.innerHTML = `
                    <div class="comment-email">Від: ${comment.email}</div>
                    <p class="comment-body">"${comment.body}"</p>
                `;
                commentsContainer.appendChild(commentDiv);
            });
        })
        .catch(error => {
            document.getElementById('comments-section').innerHTML = '<p>Помилка завантаження коментарів.</p>';
        });
}

function setupModal() {
    const modal = document.getElementById('feedback-modal');
    const closeBtn = document.querySelector('.close-btn');

    setTimeout(() => {
        modal.style.display = 'block';
    }, 2000); 


    closeBtn.onclick = () => { modal.style.display = 'none'; }

    window.onclick = (event) => {
        if (event.target == modal) { modal.style.display = 'none'; }
    }
}

function setupTheme() {
    const themeBtn = document.getElementById('theme-toggle');
    const body = document.body;
    
    const currentHour = new Date().getHours();
    let isDayTime = currentHour >= 7 && currentHour < 21;

    if (!isDayTime) {
        body.classList.add('dark-mode');
        themeBtn.innerText = 'Змінити тему ☀️';
    }

    themeBtn.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        if (body.classList.contains('dark-mode')) {
            themeBtn.innerText = 'Змінити тему ☀️';
        } else {
            themeBtn.innerText = 'Змінити тему 🌙';
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    saveAndDisplaySystemInfo();
    fetchComments();
    setupModal();
    setupTheme();
});