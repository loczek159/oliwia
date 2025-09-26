const questions = [
  { q: "Ile jesteśmy razem?", options:["6 mies","9 mies","1 rok","2 lata"], answer:1 },
  { q: "Od kiedy jesteśmy razem?", options:["21 grudnia 24 rok","1 stycznia 24","14 lutego 24","10 marca 24"], answer:0 },
  { q: "Po jakim czasie się pocałowaliśmy?", options:["1 mies","2 mies","3 mies","4 mies"], answer:1 },
  { q: "Gdzie spędziliśmy pierwsze spotkanie?", options:["Nad jeziorem","Plac zabaw","Kawiarnia","Park"], answer:0 }
];

let current=0;
const quizDiv=document.getElementById('quiz');

function showQuestion(){
  if(current>=questions.length){ showSlideshow(); return; }
  const q=questions[current];
  quizDiv.innerHTML = `<div class='question'><h2>${q.q}</h2>`+
    q.options.map((opt,i)=>`<button onclick='checkAnswer(${i})'>${opt}</button>`).join('')+`</div>`;
}
function checkAnswer(i){
  if(i===questions[current].answer){ current++; showQuestion(); }
  else alert('Spróbuj ponownie 💕');
}

function showSlideshow(){
  quizDiv.style.display='none';
  const slideshow=document.getElementById('slideshow');
  slideshow.style.display='block';
  const images=slideshow.getElementsByTagName('img');
  let index=0;
  function nextSlide(){
    images[index].classList.remove('active');
    index=(index+1)%images.length;
    images[index].classList.add('active');
  }
  setInterval(nextSlide,3000);
}

showQuestion();
