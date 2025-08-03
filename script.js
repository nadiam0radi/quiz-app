const question = [
    {
        question : 'which is the largest animal in the world?',
        answer : [
            {text:'Shark' , correct:false},
            {text:'Blue whale' , correct:true},
            {text:'Elephant' , correct:false},
            {text:'Giraffe' , correct:false}
            
        ]
    },
    {
        question : 'which is the largest desert in the world?',
        answer : [
            {text:'kalahari' , correct:false},
            {text:'Gobi' , correct:false},
            {text:'Sahara' , correct:false},
            {text:'Antractica' , correct:true}
            
        ]
    },
    {
        question : 'which is the smallest continent in the world?',
        answer : [
            {text:'Asia' , correct:false},
            {text:'Australia' , correct:true},
            {text:'Arctic' , correct:false},
            {text:'Africa' , correct:false}
            
        ]
    }

]
const questionElement = document.getElementById('question')
const answerButton = document.getElementById('answer-buttons')
const nextbutton = document.getElementById('next-btn')

let currentQustionIndex = 0
let score = 0

function startquiz(){
    currentQustionIndex = 0
    score = 0
    nextbutton.innerHTML = "Next"
    showQuestion()
}
function showQuestion(){
    resetstate()
    let currentQustion = question[currentQustionIndex]
    let questionNo = currentQustionIndex +1
    questionElement.innerHTML = questionNo+". "+currentQustion.question

    currentQustion.answer.forEach(answer=>{
        const button = document.createElement('button')
        button.innerHTML = answer.text
        button.classList.add('btn')
        answerButton.appendChild(button)
        if(answer.correct){
            button.dataset.correct = answer.correct
        }
        button.addEventListener('click', selectAnswe)
    })
}
function resetstate(){
    nextbutton.style.display='none'
    while(answerButton.firstChild){
        answerButton.removeChild(answerButton.firstChild)
    }
}
function selectAnswe(e){
    const selectBtn = e.target
    const iscorrect = selectBtn.dataset.correct === 'true'
    if(iscorrect){
        selectBtn.classList.add('correct')
        score++

    }else{
        selectBtn.classList.add('incorrect')
    }
    Array.from(answerButton.children).forEach(button=>{
        if(button.dataset.correct === 'true'){
            button.classList.add('correct')
        }
        button.disabled = true
    }) 
    nextbutton.style.display = "block"
}
function showscore(){
    resetstate()
    questionElement.innerHTML = `You scored ${score} out of ${question.length}! `
    nextbutton.innerHTML = 'Play again'
    nextbutton.style.display = 'block'
}
function handlenextbutton(){
    currentQustionIndex++
    if(currentQustionIndex<question.length){
        showQuestion()
    }else{
        showscore()
    }
}

nextbutton.addEventListener('click', ()=>{
    if(currentQustionIndex<question.length){
        handlenextbutton()
    }else{
        startquiz()
    }
})
startquiz()
