// todo DOM Exo 1
// 1. Select the h1
text = document.querySelector('h1');
// 2. Select all paragraphs
allparagraphs = document.querySelectorAll('p');
// 3. Change the h1 text to:
// "MolenGeek Students"
text.textContent = "MolenGeek Students";
// 4. Change:
// Ahmed → Ahmed Full Stack Developer
allparagraphs[0].textContent =  "Ahmed Full Stack Developer";
// Sara → Sara UI/UX Designer
allparagraphs[1].textContent =  "Sara UI/UX Designer";
// Yassine → Yassine React Developer
allparagraphs[2].textContent =  "Yassine React Developer";
// 5. Display all paragraphs in console
