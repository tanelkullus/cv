const images = ['1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg', '6.jpg'];
const targetImage = document.querySelector('.busdriver-image img');
let i = 1;

targetImage.addEventListener('click', () => {

    targetImage.style.opacity = '0';

    setTimeout(() => {

        if (i === images.length) {
            i = 0;
        }

        targetImage.src = 'images/' + images[i]; i++;

        targetImage.style.opacity = '1';

    }, 300);

    //ctrl + A ja shift + alt + F --- teeb korrektse formaadi!

});

// const fNameSpan = document.querySelector('#fName');
// const lNameSpan = document.querySelector('#lName');
// const ageSpan = document.querySelector('#age');
// const emailSpan = document.querySelector('#email');
// const languagesList = document.querySelector('#languages');

// fetch('person.json')
//     .then(response => response.json())
//     .then(person => {
//         fNameSpan.textContent = person.fName;
//         lNameSpan.textContent = person.lName;
//         ageSpan.textContent = person.age;
//         emailSpan.textContent = person.email;

//         person.languages.forEach(language => {
//             const li = document.createElement('li');
//             li.textContent = language;
//             languagesList.appendChild(li);
//         });
//     })
//     .catch(error => console.error('Viga JSON-faili lugemisel:', error));